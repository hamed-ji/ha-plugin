import { LitElement, html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { WASHING_MACHINE_CARD_EDITOR_NAME, WASHING_MACHINE_CARD_NAME } from '../../const';
import type { EntityState, WashingMachineCardConfig } from '../../types';
import { fireEvent, getEntityName } from '../../utils/helpers';
import { sharedStyles } from '../../styles/shared-styles';
import { washingMachineCardStyles } from './styles';
import {
  formatRemaining,
  isInteractive,
  isRotatingState,
  machineState,
  parseRemaining,
  remainingSeconds,
  validateConfig,
  type MachineState,
  type NormalizedWashingMachineConfig,
  type RemainingSource,
} from './logic';
import './washing-machine-card-editor';

const REMAINING_LABEL = 'Remaining Time';

const FALLBACK_STATE_TEXT: Record<string, string> = {
  on: 'On',
  off: 'Off',
  unavailable: 'Unavailable',
  unknown: 'Unknown',
};

/**
 * Washing machine card: name, on / off badge, an illustration of the machine
 * whose drum rotates while it runs, and the remaining time of the cycle.
 *
 *   type: custom:washing-machine-card
 *   entity: sensor.washing_machine_status
 *   remaining_time_entity: sensor.washing_machine_remaining_time # optional
 */
@customElement(WASHING_MACHINE_CARD_NAME)
export class WashingMachineCard extends LitElement {
  static styles = [sharedStyles, washingMachineCardStyles];

  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config?: NormalizedWashingMachineConfig;

  /** Bumped once a second while a timestamp remaining time counts down. */
  @state() private _tick = 0;

  private _timer?: ReturnType<typeof setInterval>;

  public static getConfigElement(): LovelaceCardEditor {
    return document.createElement(WASHING_MACHINE_CARD_EDITOR_NAME) as LovelaceCardEditor;
  }

  public static getStubConfig(hass: HomeAssistant): Partial<WashingMachineCardConfig> {
    const candidates = Object.keys(hass.states).filter((id) =>
      /^(sensor|binary_sensor|switch)\./.test(id),
    );
    const washer = candidates.find((id) => /wash/i.test(id));
    return { entity: washer ?? candidates[0] ?? '' };
  }

  public setConfig(config: WashingMachineCardConfig): void {
    this._config = validateConfig(config);
  }

  /** Height in masonry view (1 unit ≈ 50px). */
  public getCardSize(): number {
    return 6;
  }

  /** Size in sections view. */
  public getGridOptions() {
    return { columns: 6, rows: 6, min_columns: 6, min_rows: 6 };
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this._syncTimer();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopTimer();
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
    const ids = [this._config.entity, this._config.remaining_time_entity].filter(
      (id): id is string => !!id,
    );
    return (
      ids.some((id) => oldHass.states[id] !== this.hass.states[id]) ||
      oldHass.themes !== this.hass.themes ||
      oldHass.localize !== this.hass.localize
    );
  }

  protected updated(): void {
    this._syncTimer();
  }

  private _remainingSource(): RemainingSource | undefined {
    const id = this._config?.remaining_time_entity;
    const stateObj = id ? this.hass?.states[id] : undefined;
    if (!stateObj) return undefined;
    return parseRemaining({
      state: stateObj.state,
      unit: stateObj.attributes.unit_of_measurement,
      deviceClass: stateObj.attributes.device_class,
    });
  }

  /** Run the 1 s countdown only while connected and a timestamp finish time is in the future. */
  private _syncTimer(): void {
    const source = this.isConnected ? this._remainingSource() : undefined;
    const needed = source?.kind === 'timestamp' && source.finishMs > Date.now();
    if (needed && !this._timer) {
      this._timer = setInterval(() => {
        this._tick++;
        const s = this._remainingSource();
        if (s?.kind !== 'timestamp' || s.finishMs <= Date.now()) {
          this._stopTimer();
        }
      }, 1000);
    } else if (!needed) {
      this._stopTimer();
    }
  }

  private _stopTimer(): void {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = undefined;
    }
  }

  private _stateText(key: string): string {
    return this.hass.localize?.(`state.default.${key}`) || FALLBACK_STATE_TEXT[key] || key;
  }

  protected render() {
    if (!this._config || !this.hass) {
      return nothing;
    }
    const config = this._config;
    const stateObj: EntityState | undefined = this.hass.states[config.entity];
    const name = config.name ?? (stateObj ? getEntityName(stateObj) : config.entity);
    const machine: MachineState = stateObj ? machineState(stateObj.state) : 'off';
    const rotating = !!stateObj && isRotatingState(stateObj.state);
    const interactive = !!stateObj && isInteractive(config.tap_action);

    const badgeText = stateObj
      ? this._stateText(machine === 'offline' ? stateObj.state.trim().toLowerCase() : machine)
      : undefined;

    let remainingText: string | undefined;
    let remainingMissing = false;
    const remainingId = config.remaining_time_entity;
    if (stateObj && remainingId) {
      if (!this.hass.states[remainingId]) {
        remainingMissing = true;
      } else if (machine === 'offline') {
        remainingText = formatRemaining(null);
      } else {
        // Recomputed from Date.now() on every render; `_tick` re-renders once a second.
        remainingText = formatRemaining(
          remainingSeconds(this._remainingSource() ?? { kind: 'none' }, Date.now()),
        );
      }
    }

    const ariaLabel = [
      name,
      badgeText,
      remainingText !== undefined ? `${REMAINING_LABEL} ${remainingText}` : undefined,
    ]
      .filter((p): p is string => !!p)
      .join(', ');

    return html`
      <ha-card
        class="state-${machine} ${interactive ? 'interactive' : ''}"
        role=${ifDefined(interactive ? 'button' : undefined)}
        tabindex=${ifDefined(interactive ? '0' : undefined)}
        aria-label=${ariaLabel}
        @click=${this._handleTap}
        @keydown=${this._handleKeyDown}
      >
        <div class="header">
          <span class="name">${name}</span>
          ${
            badgeText
              ? html`<span class="chip badge-${machine}" aria-hidden="true">
                  <span class="dot"></span>${badgeText}
                </span>`
              : nothing
          }
        </div>
        <div class="illustration ${machine === 'on' ? '' : 'disabled'}">
          ${this._renderMachine(machine === 'on', rotating)}
        </div>
        ${
          !stateObj
            ? html`<ha-alert alert-type="warning">Entity not available: ${config.entity}</ha-alert>`
            : remainingMissing
              ? html`<ha-alert alert-type="warning">Entity not available: ${remainingId}</ha-alert>`
              : remainingText !== undefined
                ? html`<div class="remaining" aria-hidden="true">
                    <ha-icon icon="mdi:clock-outline"></ha-icon>
                    <span class="remaining-label">${REMAINING_LABEL}</span>
                    <span class="remaining-value">${remainingText}</span>
                  </div>`
                : nothing
        }
      </ha-card>
    `;
  }

  /**
   * Inline SVG of the machine (160 × 180), drawn only with tokens. The drum
   * group (glass, drum and laundry) rotates around the door centre (80, 99);
   * the water, glass reflections and door frame stay still on top of it.
   */
  private _renderMachine(loaded: boolean, rotating: boolean): TemplateResult {
    return html`
      <svg viewBox="0 0 160 180" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="wm-g-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" class="s-body-top"></stop>
            <stop offset="1" class="s-body-bottom"></stop>
          </linearGradient>
          <linearGradient id="wm-g-side" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" class="s-sheen" style="stop-opacity: 0.7"></stop>
            <stop offset="0.1" class="s-sheen" style="stop-opacity: 0"></stop>
            <stop offset="0.85" class="s-shade" style="stop-opacity: 0"></stop>
            <stop offset="1" class="s-shade" style="stop-opacity: 0.12"></stop>
          </linearGradient>
          <linearGradient id="wm-g-chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" class="s-metal-light"></stop>
            <stop offset="0.45" class="s-metal-mid"></stop>
            <stop offset="0.6" class="s-metal-dark"></stop>
            <stop offset="1" class="s-metal-light"></stop>
          </linearGradient>
          <linearGradient id="wm-g-chrome-rev" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" class="s-metal-light"></stop>
            <stop offset="0.5" class="s-metal-mid"></stop>
            <stop offset="1" class="s-metal-dark"></stop>
          </linearGradient>
          <radialGradient id="wm-g-glass" cx="0.45" cy="0.4" r="0.6">
            <stop offset="0" class="s-glass-centre"></stop>
            <stop offset="1" class="s-glass-edge"></stop>
          </radialGradient>
          <pattern id="wm-holes" width="4.5" height="4.5" patternUnits="userSpaceOnUse">
            <circle class="wm-hole" cx="2.25" cy="2.25" r="0.65"></circle>
          </pattern>
          <clipPath id="wm-clip-glass">
            <circle cx="80" cy="99" r="35"></circle>
          </clipPath>
        </defs>

        <ellipse class="wm-floor" cx="80" cy="173" rx="66" ry="4"></ellipse>
        <rect class="wm-foot" x="20" y="164" width="16" height="7" rx="2"></rect>
        <rect class="wm-foot" x="124" y="164" width="16" height="7" rx="2"></rect>

        <rect class="wm-body" x="8" y="4" width="144" height="164" rx="12"></rect>
        <path
          class="wm-panel"
          d="M8 42 V16 a12 12 0 0 1 12 -12 h120 a12 12 0 0 1 12 12 V42 z"
        ></path>
        <rect class="wm-side" x="8" y="4" width="144" height="164" rx="12"></rect>
        <rect class="wm-outline" x="8.5" y="4.5" width="143" height="163" rx="11.5"></rect>
        <line class="wm-seam" x1="8.5" y1="42" x2="151.5" y2="42"></line>
        <line class="wm-sheen-line" x1="8.5" y1="43" x2="151.5" y2="43"></line>
        <line class="wm-seam" x1="8.5" y1="154" x2="151.5" y2="154"></line>
        <line class="wm-sheen-line" x1="20" y1="5.5" x2="140" y2="5.5"></line>

        <rect class="wm-drawer" x="16" y="12" width="40" height="22" rx="4"></rect>
        <rect class="wm-drawer-grip" x="21" y="25" width="30" height="5" rx="2.5"></rect>
        <line class="wm-sheen-line" x1="20" y1="13" x2="52" y2="13"></line>

        <rect class="wm-display" x="64" y="12" width="46" height="22" rx="4"></rect>
        <rect class="wm-display-glass" x="65" y="13" width="44" height="8" rx="3"></rect>
        ${[70, 79, 88, 97].map(
          (x) => svg`<circle class="wm-display-icon" cx=${x} cy="27" r="1.8"></circle>`,
        )}
        <circle class="wm-led" cx="104" cy="17" r="1.6"></circle>

        ${Array.from(
          { length: 12 },
          (_, i) =>
            svg`<line class="wm-tick" x1="134" y1="10.5" x2="134" y2="12.5" transform="rotate(${
              i * 30
            } 134 23)"></line>`,
        )}
        <circle class="wm-knob-shadow" cx="134" cy="24" r="9"></circle>
        <circle class="wm-chrome" cx="134" cy="23" r="9"></circle>
        <circle class="wm-chrome-rev" cx="134" cy="23" r="6.5"></circle>
        <line class="wm-knob-mark" x1="134" y1="16.5" x2="134" y2="20"></line>

        <circle class="wm-door-shadow" cx="80" cy="101" r="47"></circle>
        <circle class="wm-chrome" cx="80" cy="99" r="46"></circle>
        <circle class="wm-chrome-rev" cx="80" cy="99" r="40.5"></circle>
        <circle class="wm-gasket" cx="80" cy="99" r="37.5"></circle>

        <g class="drum ${rotating ? 'rotating' : ''}">
          <circle class="wm-glass" cx="80" cy="99" r="35"></circle>
          <circle class="wm-holes" cx="80" cy="99" r="33"></circle>
          <circle class="wm-drum-back" cx="80" cy="99" r="13"></circle>
          ${[0, 120, 240].map(
            (deg) => svg`<path
              class="wm-baffle"
              d="M80 64.5 q-5 7 -4 11 q4 2 8 0 q1 -4 -4 -11 z"
              transform="rotate(${deg} 80 99)"
            ></path>`,
          )}
          ${loaded ? this._renderLaundry() : nothing}
        </g>

        ${loaded ? this._renderWater() : nothing}
        <path
          class="wm-gloss"
          d="M54 84 a31 31 0 0 1 32 -19 l-1.5 5 a26 26 0 0 0 -26 16.5 z"
        ></path>
        <ellipse
          class="wm-gloss-soft"
          cx="101"
          cy="117"
          rx="5"
          ry="2"
          transform="rotate(-45 101 117)"
        ></ellipse>
        <rect class="wm-chrome" x="121" y="86" width="7" height="26" rx="3.5"></rect>
      </svg>
    `;
  }

  /** Clothes tumbling in the drum: a towel, a T-shirt, a sock and a light cloth. */
  private _renderLaundry(): TemplateResult {
    return svg`
      <g clip-path="url(#wm-clip-glass)">
        <g class="cloth c-neutral" transform="translate(62 117) rotate(12) scale(1.35)">
          <path class="fabric" d="M-11 -3 q4 -8 12 -6 q9 1 10 7 q0 7 -9 8 q-10 1 -13 -3 q-2 -3 0 -6 z"></path>
          <path class="fold" d="M-6 -2 q5 3 11 0"></path>
          <path class="fold" d="M-3 3 q4 2 8 -1"></path>
        </g>
        <g class="cloth c-2" transform="translate(99 110) rotate(28) scale(1.3)">
          <rect class="fabric" x="-13" y="-8" width="26" height="16" rx="3"></rect>
          <path class="stripe" d="M-8 -8 v16 M-5 -8 v16"></path>
          <path class="fold" d="M3 -8 q-3 8 1 16"></path>
          <path class="sheen" d="M-11 -6.5 h8"></path>
        </g>
        <g class="cloth c-1" transform="translate(72 104) rotate(-18) scale(1.35)">
          <path
            class="fabric"
            d="M-6 -12 q6 5 12 0 l10 5 l-3.5 7.5 l-4.5 -2 v14.5 h-16 v-14.5 l-4.5 2 l-3.5 -7.5 z"
          ></path>
          <path class="fold" d="M-3 -1 q3 6 -1 12"></path>
          <path class="fold" d="M4 2 q-2 4 1 9"></path>
          <path class="sheen" d="M-5.5 -11 q5.5 4 11 0"></path>
        </g>
        <g class="cloth c-3" transform="translate(91 125) rotate(-35) scale(1.3)">
          <path
            class="fabric"
            d="M-4 -11 h8 v11 q0 7 -7 7 h-6 q-5 0 -5 -4.5 q0 -4.5 5 -4.5 h5 z"
          ></path>
          <rect class="stripe-fill" x="-4" y="-11" width="8" height="3"></rect>
          <path class="fold" d="M-4 0 q2 2 4 0"></path>
        </g>
      </g>
    `;
  }

  /** Still water and foam over the lower part of the glass. */
  private _renderWater(): TemplateResult {
    return svg`
      <g clip-path="url(#wm-clip-glass)">
        <path
          class="wm-water"
          d="M44 114 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 V140 H44 z"
        ></path>
        <path class="wm-water-line" d="M44 114 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0"></path>
        ${[
          [52, 112.5, 2.2],
          [57, 111, 1.4],
          [66, 113, 1.8],
          [84, 111.5, 2.4],
          [90, 113.5, 1.3],
          [101, 112, 2],
          [107, 113.5, 1.5],
        ].map(([cx, cy, r]) => svg`<circle class="wm-foam" cx=${cx} cy=${cy} r=${r}></circle>`)}
        ${[
          [60, 118, 1.6],
          [76, 126, 1.2],
          [98, 122, 1.8],
          [86, 116, 1],
          [68, 132, 1.3],
        ].map(([cx, cy, r]) => svg`<circle class="wm-bubble" cx=${cx} cy=${cy} r=${r}></circle>`)}
      </g>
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
    'washing-machine-card': WashingMachineCard;
  }
}
