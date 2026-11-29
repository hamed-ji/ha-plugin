import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { BATTERY_CARD_EDITOR_NAME, BATTERY_CARD_NAME } from '../../const';
import type { BatteryCardConfig, EntityState } from '../../types';
import { fireEvent, getEntityName } from '../../utils/helpers';
import { sharedStyles } from '../../styles/shared-styles';
import { batteryCardStyles } from './styles';
import {
  POWER_UNAVAILABLE_LABEL,
  computeLayout,
  formatPercent,
  formatPower,
  isInteractive,
  levelBand,
  parseLevel,
  powerAriaText,
  powerAriaValueNow,
  powerFillFraction,
  powerLabel,
  powerWarnings,
  resolveNumberLocale,
  resolvePower,
  validateConfig,
  type LayoutResult,
  type LevelReading,
  type NormalizedBatteryConfig,
  type NumberLocale,
  type PowerResult,
  type PowerSensorReading,
} from './logic';
import './battery-card-editor';

/** Padding on `.content` (px, each side) that keeps glows from being clipped. */
const CONTENT_INSET = 6;

const CHIP_TEXT = { charging: 'Charging', discharging: 'Discharging', idle: 'Idle' } as const;

/** Everything the template needs, derived from config + hass. */
interface View {
  name: string;
  reading: LevelReading;
  levelText: string;
  showPercentLabel: boolean;
  showBar: boolean;
  power: PowerResult;
  warnings: string[];
  interactive: boolean;
  nl: NumberLocale;
  /** Strings that define the reserved label column width. */
  measurePercent: string[];
  measurePower: string[];
}

/**
 * Battery card: battery level with a colour band, plus an optional
 * bidirectional charging / discharging power indicator.
 *
 *   type: custom:battery-card
 *   entity: sensor.home_battery_level
 *   charging_entity: sensor.home_battery_charge_power      # optional
 *   discharging_entity: sensor.home_battery_discharge_power # optional
 *   max_power: 5000                                        # W, required with a power entity
 */
@customElement(BATTERY_CARD_NAME)
export class BatteryCard extends LitElement {
  static styles = [sharedStyles, batteryCardStyles];

  @property({ attribute: false }) public hass!: HomeAssistant;

  /** Set by HA to `grid` in the sections view. */
  @property({ attribute: false }) public layout?: string;

  @state() private _config?: NormalizedBatteryConfig;

  @state() private _width = 0;

  @state() private _height = Infinity;

  @state() private _labelWidth = 0;

  @state() private _warningsHeight = 0;

  private _resizeObserver?: ResizeObserver;

  private _measureKey?: string;

  public static getConfigElement(): LovelaceCardEditor {
    return document.createElement(BATTERY_CARD_EDITOR_NAME) as LovelaceCardEditor;
  }

  public static getStubConfig(hass: HomeAssistant): Partial<BatteryCardConfig> {
    const sensors = Object.keys(hass.states).filter((id) => id.startsWith('sensor.'));
    const battery = sensors.find((id) => hass.states[id].attributes.device_class === 'battery');
    return { entity: battery ?? sensors[0] ?? '' };
  }

  public setConfig(config: BatteryCardConfig): void {
    this._config = validateConfig(config);
  }

  private get _hasPowerEntity(): boolean {
    return !!(this._config?.charging_entity || this._config?.discharging_entity);
  }

  /** Height in masonry view (1 unit ≈ 50px). */
  public getCardSize(): number {
    return this._hasPowerEntity ? 3 : 2;
  }

  /** Size in sections view. */
  public getGridOptions() {
    return { columns: 6, rows: 2, min_columns: 3, min_rows: this._hasPowerEntity ? 2 : 1 };
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this._resizeObserver ??= new ResizeObserver(() => this._measureSize());
    this._resizeObserver.observe(this);
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resizeObserver?.disconnect();
  }

  protected firstUpdated(): void {
    // Re-measure the label column once web fonts have loaded.
    document.fonts?.ready.then(() => {
      this._measureKey = undefined;
      this.requestUpdate();
    });
  }

  /** Re-render on config / internal state, or when a relevant part of hass changes. */
  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) {
      return false;
    }
    if ([...changed.keys()].some((key) => key !== 'hass')) {
      return true;
    }
    const oldHass = changed.get('hass') as HomeAssistant | undefined;
    if (!oldHass || !this.hass) {
      return true;
    }
    const ids = [
      this._config.entity,
      this._config.charging_entity,
      this._config.discharging_entity,
    ].filter((id): id is string => !!id);
    return (
      ids.some((id) => oldHass.states[id] !== this.hass.states[id]) ||
      oldHass.themes !== this.hass.themes ||
      oldHass.locale !== this.hass.locale ||
      oldHass.localize !== this.hass.localize
    );
  }

  protected updated(): void {
    this._measureSize();
    this._measureLabels();
  }

  private _measureSize(): void {
    const content = this.renderRoot.querySelector<HTMLElement>('.content');
    if (!content) {
      return;
    }
    const width = Math.max(0, content.clientWidth - 2 * CONTENT_INSET);
    const height =
      this.layout === 'grid' ? Math.max(0, content.clientHeight - 2 * CONTENT_INSET) : Infinity;
    const warnings = this.renderRoot.querySelector<HTMLElement>('.warnings');
    const warningsHeight = warnings ? warnings.offsetHeight : 0;
    if (width !== this._width) this._width = width;
    if (height !== this._height) this._height = height;
    if (warningsHeight !== this._warningsHeight) this._warningsHeight = warningsHeight;
  }

  /** Measure the reserved label column width when its candidate strings change. */
  private _measureLabels(): void {
    const measure = this.renderRoot.querySelector<HTMLElement>('.measure');
    if (!measure) {
      return;
    }
    const key = `${measure.dataset.key ?? ''}|${JSON.stringify(this.hass?.themes ?? {})}`;
    if (key === this._measureKey) {
      return;
    }
    this._measureKey = key;
    let max = 0;
    measure.querySelectorAll('span').forEach((span) => {
      max = Math.max(max, Math.ceil(span.getBoundingClientRect().width));
    });
    if (max !== this._labelWidth) {
      this._labelWidth = max;
    }
  }

  private _computeView(config: NormalizedBatteryConfig, stateObj: EntityState): View {
    const hass = this.hass;
    const nl = resolveNumberLocale(hass.locale);
    const name = config.name ?? getEntityName(stateObj) ?? config.entity;
    const reading = parseLevel(stateObj.state);
    const levelText =
      reading.status === 'ok'
        ? formatPercent(reading.level, nl)
        : hass.localize?.(`state.default.${reading.status}`) ||
          (reading.status === 'unavailable' ? 'Unavailable' : 'Unknown');

    const powerIds = [config.charging_entity, config.discharging_entity];
    const warnings = powerWarnings(
      powerIds
        .filter((id): id is string => !!id)
        .map((id) => ({
          entityId: id,
          exists: !!hass.states[id],
          unit: hass.states[id]?.attributes.unit_of_measurement,
        })),
    );
    const showBar = this._hasPowerEntity && warnings.length === 0;
    const readSensor = (id?: string): PowerSensorReading | undefined =>
      id
        ? { state: hass.states[id]?.state, unit: hass.states[id]?.attributes.unit_of_measurement }
        : undefined;
    const power = resolvePower(
      readSensor(config.charging_entity),
      readSensor(config.discharging_entity),
    );

    const showPercentLabel = config.show_percentage || reading.status !== 'ok';
    const measurePercent: string[] = [];
    if (config.show_percentage) measurePercent.push(formatPercent(100, nl));
    if (reading.status !== 'ok') measurePercent.push(levelText);
    const measurePower =
      showBar && config.max_power
        ? [formatPower(10 * config.max_power, nl), POWER_UNAVAILABLE_LABEL]
        : [];

    return {
      name,
      reading,
      levelText,
      showPercentLabel,
      showBar,
      power,
      warnings,
      interactive: isInteractive(config.tap_action),
      nl,
      measurePercent,
      measurePower,
    };
  }

  protected render() {
    if (!this._config || !this.hass) {
      return nothing;
    }
    const config = this._config;
    const stateObj = this.hass.states[config.entity];
    if (!stateObj) {
      return html`
        <ha-card>
          <ha-alert alert-type="warning">Entity not available: ${config.entity}</ha-alert>
        </ha-card>
      `;
    }

    const view = this._computeView(config, stateObj);
    const needsLabelColumn = view.showPercentLabel || view.showBar;
    const layout = computeLayout({
      width: this._width,
      height: this._height,
      labelWidth: needsLabelColumn ? this._labelWidth : 0,
      showTitle: config.show_name,
      showPercentLabel: view.showPercentLabel,
      showBar: view.showBar,
      warningsHeight: view.warnings.length ? this._warningsHeight : 0,
    });

    const powerAria = powerAriaText(view.power, view.nl);
    const band =
      view.reading.status === 'ok'
        ? levelBand(view.reading.level, config.low_threshold, config.high_threshold)
        : undefined;
    const glow = band ? `--bc-glow: var(--bc-${band});` : '';
    const ariaLabel = [view.name, view.levelText, ...(view.showBar ? [powerAria] : [])].join(', ');

    return html`
      <ha-card
        class=${view.interactive ? 'interactive' : ''}
        role=${ifDefined(view.interactive ? 'button' : undefined)}
        tabindex=${ifDefined(view.interactive ? '0' : undefined)}
        aria-label=${ariaLabel}
        style=${glow}
        @click=${this._handleTap}
        @keydown=${this._handleKeyDown}
      >
        <div class="content">
          ${layout.showTitle ? this._renderTitle(view) : nothing}
          ${this._renderGroup(view, layout, powerAria)}
          ${
            view.warnings.length
              ? html`<div class="warnings">
                  ${view.warnings.map((w) => html`<ha-alert alert-type="warning">${w}</ha-alert>`)}
                </div>`
              : nothing
          }
          <div
            class="measure"
            aria-hidden="true"
            data-key=${JSON.stringify([view.measurePercent, view.measurePower, view.nl])}
          >
            ${view.measurePercent.map((t) => html`<span class="percent">${t}</span>`)}
            ${view.measurePower.map((t) => html`<span class="power">${t}</span>`)}
          </div>
        </div>
      </ha-card>
    `;
  }

  private _renderTitle(view: View): TemplateResult {
    const { power } = view;
    const chip =
      view.showBar && power.status === 'ok'
        ? html`<span class="chip flow-${power.direction}" aria-hidden="true">
            <span class="dot"></span>${CHIP_TEXT[power.direction]}
          </span>`
        : nothing;
    return html`<div class="title"><span class="name">${view.name}</span>${chip}</div>`;
  }

  private _renderGroup(view: View, layout: LayoutResult, powerAria: string): TemplateResult {
    const config = this._config!;
    const { reading, power } = view;
    const inlineLabels = !layout.narrow && layout.labelWidth > 0;
    const columns = `minmax(0, ${layout.bodyWidth}px) auto${inlineLabels ? ' auto' : ''}`;
    const labelStyle = inlineLabels
      ? `min-width: ${layout.labelWidth}px; max-width: ${layout.labelMaxWidth}px;`
      : `max-width: ${layout.labelMaxWidth}px;`;

    // Grid rows: battery, [percentage below], [bar], [power below].
    let row = 1;
    const batteryRow = row++;
    const percentRow = layout.narrow && view.showPercentLabel ? row++ : batteryRow;
    const barRow = view.showBar ? row++ : 0;
    const powerRow = view.showBar && layout.narrow ? row++ : barRow;
    const labelColumn = layout.narrow ? '1 / -1' : '3';

    const band =
      reading.status === 'ok'
        ? levelBand(reading.level, config.low_threshold, config.high_threshold)
        : undefined;
    const direction = power.status === 'ok' ? power.direction : 'unavailable';
    const fraction = powerFillFraction(power, config.max_power ?? 0);
    const valueNow = powerAriaValueNow(power, config.max_power ?? 0);
    const showPowerLabel = !layout.narrow || layout.showPowerBelow;

    return html`
      <div
        class="group ${layout.narrow ? 'narrow' : ''} ${
          reading.status !== 'ok' ? 'unavailable' : ''
        } ${band ? `level-${band}` : ''} flow-${direction}"
        style="grid-template-columns: ${columns};"
      >
        <div
          class="body"
          style="grid-row: ${batteryRow}; grid-column: 1; height: ${layout.bodyHeight}px;"
          role="meter"
          aria-label="${view.name} ${view.levelText}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${ifDefined(reading.status === 'ok' ? reading.level : undefined)}
          aria-valuetext=${ifDefined(reading.status === 'ok' ? undefined : view.levelText)}
        >
          <div class="inner">
            ${
              band
                ? html`<div
                    class="fill band-${band}"
                    style="width: ${reading.status === 'ok' ? reading.level : 0}%;"
                  ></div>`
                : nothing
            }
          </div>
        </div>
        <div class="cap-cell" style="grid-row: ${batteryRow}; grid-column: 2;">
          <div
            class="cap"
            style="width: ${layout.capWidth}px; height: ${layout.capHeight}px;"
          ></div>
        </div>
        ${
          view.showPercentLabel && (layout.narrow || inlineLabels)
            ? html`<div
                class="label percent"
                style="grid-row: ${percentRow}; grid-column: ${labelColumn}; ${labelStyle}"
              >
                ${view.levelText}
              </div>`
            : nothing
        }
        ${
          view.showBar
            ? html`
                <div
                  class="track"
                  style="grid-row: ${barRow}; grid-column: 1;"
                  role="meter"
                  aria-label=${powerAria}
                  aria-valuemin=${-(config.max_power ?? 0)}
                  aria-valuemax=${config.max_power ?? 0}
                  aria-valuenow=${ifDefined(valueNow)}
                  aria-valuetext=${powerAria}
                >
                  <div class="track-inner">
                    ${
                      direction === 'charging' || direction === 'discharging'
                        ? html`<div
                            class="bar-fill dir-${direction}"
                            style="width: ${fraction * 50}%;"
                          ></div>`
                        : nothing
                    }
                  </div>
                </div>
                ${
                  showPowerLabel && (layout.narrow || inlineLabels)
                    ? html`<div
                        class="label power dir-${direction}"
                        style="grid-row: ${powerRow}; grid-column: ${labelColumn}; ${labelStyle}"
                      >
                        ${powerLabel(power, view.nl)}
                      </div>`
                    : nothing
                }
              `
            : nothing
        }
      </div>
    `;
  }

  private _handleTap(): void {
    if (!this._config || !this.hass?.states[this._config.entity]) {
      return;
    }
    if (!isInteractive(this._config.tap_action)) {
      return;
    }
    fireEvent(this, 'hass-action', { config: this._config, action: 'tap' });
  }

  private _handleKeyDown(ev: KeyboardEvent): void {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      this._handleTap();
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'battery-card': BatteryCard;
  }
}
