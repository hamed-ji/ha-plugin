import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { EXAMPLE_CARD_EDITOR_NAME, EXAMPLE_CARD_NAME } from '../../const';
import type { ExampleCardConfig } from '../../types';
import { fireEvent, formatState, getEntityName } from '../../utils/helpers';
import { sharedStyles } from '../../styles/shared-styles';
import { exampleCardStyles } from './styles';
import './example-card-editor';

/**
 * Example card: shows an entity's icon, name and state.
 * Clicking it opens the entity's more-info dialog.
 *
 *   type: custom:example-card
 *   entity: sensor.living_room_temperature
 *   name: Living room      # optional
 *   icon: mdi:thermometer  # optional
 *   show_state: true       # optional, default true
 */
@customElement(EXAMPLE_CARD_NAME)
export class ExampleCard extends LitElement {
  static styles = [sharedStyles, exampleCardStyles];

  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config?: ExampleCardConfig;

  /** Visual editor shown in the dashboard UI. */
  public static getConfigElement(): LovelaceCardEditor {
    return document.createElement(EXAMPLE_CARD_EDITOR_NAME) as LovelaceCardEditor;
  }

  /** Default config used when the card is added from the card picker. */
  public static getStubConfig(hass: HomeAssistant): Partial<ExampleCardConfig> {
    const entities = Object.keys(hass.states);
    return { entity: entities.find((e) => e.startsWith('sensor.')) ?? entities[0] ?? '' };
  }

  public setConfig(config: ExampleCardConfig): void {
    if (!config) {
      throw new Error('Invalid configuration');
    }
    if (!config.entity) {
      throw new Error('You need to define an entity');
    }
    this._config = { show_state: true, ...config };
  }

  /** Height in masonry view (1 unit ≈ 50px). */
  public getCardSize(): number {
    return 2;
  }

  /** Size in sections view. */
  public getGridOptions() {
    return { columns: 6, rows: 2, min_columns: 3, min_rows: 2 };
  }

  /** Only re-render when our entity (or the theme) changes, not on every hass update. */
  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) {
      return false;
    }
    if (changed.has('_config')) {
      return true;
    }
    const oldHass = changed.get('hass') as HomeAssistant | undefined;
    if (!oldHass) {
      return true;
    }
    return (
      oldHass.states[this._config.entity] !== this.hass.states[this._config.entity] ||
      oldHass.themes !== this.hass.themes
    );
  }

  protected render() {
    if (!this._config || !this.hass) {
      return nothing;
    }

    const stateObj = this.hass.states[this._config.entity];
    if (!stateObj) {
      return html`
        <ha-card>
          <div class="warning">Entity not found: ${this._config.entity}</div>
        </ha-card>
      `;
    }

    const name = this._config.name || getEntityName(stateObj);

    return html`
      <ha-card tabindex="0" @click=${this._handleClick} @keydown=${this._handleKeyDown}>
        <div class="content">
          <ha-state-icon
            .hass=${this.hass}
            .stateObj=${stateObj}
            .icon=${this._config.icon}
          ></ha-state-icon>
          <div class="info">
            <span class="name">${name}</span>
            ${this._config.show_state
              ? html`<span class="state">${formatState(this.hass, stateObj)}</span>`
              : nothing}
          </div>
        </div>
      </ha-card>
    `;
  }

  private _handleClick(): void {
    if (this._config) {
      fireEvent(this, 'hass-more-info', { entityId: this._config.entity });
    }
  }

  private _handleKeyDown(ev: KeyboardEvent): void {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      this._handleClick();
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'example-card': ExampleCard;
  }
}
