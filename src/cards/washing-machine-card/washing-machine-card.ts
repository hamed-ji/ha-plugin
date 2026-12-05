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

  /** Inline SVG of the machine (160 × 180). The drum group rotates around the door centre. */
  private _renderMachine(loaded: boolean, rotating: boolean): TemplateResult {
    return html`
      <svg viewBox="0 0 160 180" aria-hidden="true" focusable="false">
        <rect class="wm-shadow" x="14" y="168" width="132" height="8" rx="4"></rect>
        <rect class="wm-body" x="6" y="4" width="148" height="166" rx="12"></rect>
        <rect class="wm-panel" x="6" y="4" width="148" height="40" rx="12"></rect>
        <rect class="wm-body" x="6" y="30" width="148" height="14"></rect>
        <line class="wm-seam" x1="6" y1="44" x2="154" y2="44"></line>
        <line class="wm-seam" x1="62" y1="4" x2="62" y2="44"></line>
        <line class="wm-seam" x1="6" y1="156" x2="154" y2="156"></line>

        <rect class="wm-drawer" x="16" y="14" width="38" height="18" rx="4"></rect>
        <rect class="wm-drawer-handle" x="21" y="18" width="28" height="5" rx="2.5"></rect>
        <rect class="wm-display" x="70" y="14" width="42" height="18" rx="3"></rect>
        <circle class="wm-display-dot" cx="106" cy="19" r="1.5"></circle>
        <circle class="wm-knob-ring" cx="134" cy="24" r="11"></circle>
        <circle class="wm-knob" cx="134" cy="24" r="8"></circle>
        <line class="wm-knob-mark" x1="134" y1="18" x2="134" y2="22"></line>
        <circle class="wm-led" cx="148" cy="11" r="2"></circle>

        <circle class="wm-door-ring" cx="80" cy="102" r="48"></circle>
        <circle class="wm-door-inner" cx="80" cy="102" r="40"></circle>
        <g class="drum ${rotating ? 'rotating' : ''}">
          <circle class="wm-glass" cx="80" cy="102" r="35"></circle>
          <path class="wm-baffle" d="M80 69 l-5 9 h10 z"></path>
          <path class="wm-baffle" d="M80 69 l-5 9 h10 z" transform="rotate(120 80 102)"></path>
          <path class="wm-baffle" d="M80 69 l-5 9 h10 z" transform="rotate(240 80 102)"></path>
          <circle class="wm-hub" cx="80" cy="102" r="7"></circle>
          ${loaded ? this._renderLaundry() : nothing}
        </g>
        <path class="wm-gloss" d="M56 86 a30 30 0 0 1 30 -18 l-2 6 a24 24 0 0 0 -22 14 z"></path>
        <rect class="wm-door-handle" x="124" y="90" width="6" height="24" rx="3"></rect>
      </svg>
    `;
  }

  private _renderLaundry(): TemplateResult {
    return svg`
      <path class="wm-water" d="M45.5 106 q8 -5 17 0 t17 0 t17 0 t18 0 a35 35 0 0 1 -69 0 z"></path>
      <path class="wm-laundry-1" d="M50 116 q6 -16 22 -12 q8 4 4 14 q-8 12 -20 8 q-8 -3 -6 -10 z"></path>
      <path class="wm-laundry-2" d="M78 106 q10 -10 22 -2 q6 6 0 14 q-10 8 -20 2 q-6 -6 -2 -14 z"></path>
      <path class="wm-laundry-3" d="M66 122 q10 -6 22 0 q4 6 -4 10 q-10 4 -18 -2 q-4 -4 0 -8 z"></path>
      <circle class="wm-bubble" cx="58" cy="98" r="2"></circle>
      <circle class="wm-bubble" cx="96" cy="96" r="1.6"></circle>
      <circle class="wm-bubble" cx="88" cy="128" r="1.8"></circle>
      <circle class="wm-bubble" cx="104" cy="112" r="1.4"></circle>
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
