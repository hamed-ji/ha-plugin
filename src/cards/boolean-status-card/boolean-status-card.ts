import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { BOOLEAN_STATUS_CARD_EDITOR_NAME, BOOLEAN_STATUS_CARD_NAME } from '../../const';
import type { BooleanStatusCardConfig } from '../../types';
import { fireEvent } from '../../utils/helpers';
import { sharedStyles } from '../../styles/shared-styles';
import { booleanStatusCardStyles } from './styles';
import {
  ICONS,
  ariaLabel,
  cardState,
  isInteractive,
  stubEntity,
  validateConfig,
  type CardState,
  type NormalizedBooleanStatusConfig,
} from './logic';
import './boolean-status-card-editor';

/**
 * Boolean status card: one icon, in full colour (optionally blinking or
 * vibrating) while the entity is on, greyscale and faded otherwise.
 *
 *   type: custom:boolean-status-card
 *   entity: binary_sensor.front_door_person
 *   icon: person            # person | pet | ringing | vehicle
 *   animation: vibrate      # solid (default) | blink | vibrate
 */
@customElement(BOOLEAN_STATUS_CARD_NAME)
export class BooleanStatusCard extends LitElement {
  static styles = [sharedStyles, booleanStatusCardStyles];

  @property({ attribute: false }) public hass?: HomeAssistant;

  /** Set by HA to `grid` in the sections view. */
  @property({ attribute: false }) public layout?: string;

  @state() private _config?: NormalizedBooleanStatusConfig;

  /** False until after the first render, so the first state shows without a fade. */
  @state() private _ready = false;

  public static getConfigElement(): LovelaceCardEditor {
    return document.createElement(BOOLEAN_STATUS_CARD_EDITOR_NAME) as LovelaceCardEditor;
  }

  public static getStubConfig(hass: HomeAssistant): Partial<BooleanStatusCardConfig> {
    return { entity: stubEntity(Object.keys(hass.states)), icon: 'person' };
  }

  public setConfig(config: BooleanStatusCardConfig): void {
    this._config = validateConfig(config);
  }

  /** Height in masonry view (1 unit ≈ 50px). */
  public getCardSize(): number {
    return 2;
  }

  /** Size in sections view. */
  public getGridOptions() {
    return { columns: 3, rows: 2, min_columns: 2, min_rows: 1 };
  }

  /** Re-render on config / internal state, or when the entity or theme changes. */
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
    const id = this._config.entity;
    return oldHass.states[id] !== this.hass.states[id] || oldHass.themes !== this.hass.themes;
  }

  protected firstUpdated(): void {
    // Enable transitions after the first frame is painted.
    requestAnimationFrame(() => {
      this._ready = true;
    });
  }

  protected render() {
    if (!this._config) {
      return nothing;
    }
    const config = this._config;
    const stateObj = this.hass?.states[config.entity];
    // Before hass arrives: Disabled look, no badge, not interactive.
    const cardSt: CardState = this.hass ? cardState(stateObj?.state) : 'disabled';
    const interactive = isInteractive(config.tap_action, !!stateObj);
    const classes = [
      interactive ? 'interactive' : '',
      this._ready ? 'ready' : '',
      this.layout === 'grid' ? '' : 'masonry',
    ].join(' ');

    return html`
      <ha-card
        class=${classes}
        role=${interactive ? 'button' : 'img'}
        tabindex=${ifDefined(interactive ? '0' : undefined)}
        aria-label=${ariaLabel(config.icon, cardSt)}
        @click=${this._handleTap}
        @keydown=${this._handleKeyDown}
      >
        <div class="content">
          <div class="icon ${cardSt} ${config.animation}">${unsafeSVG(ICONS[config.icon].svg)}</div>
          ${
            this.hass && cardSt === 'unavailable'
              ? html`<ha-icon class="badge" icon="mdi:alert-circle" aria-hidden="true"></ha-icon>`
              : nothing
          }
        </div>
      </ha-card>
    `;
  }

  private _handleTap(): void {
    if (
      !this._config ||
      !isInteractive(this._config.tap_action, !!this.hass?.states[this._config.entity])
    ) {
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
    'boolean-status-card': BooleanStatusCard;
  }
}
