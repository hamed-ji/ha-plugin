import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { BATTERY_CARD_EDITOR_NAME } from '../../const';
import type { BatteryCardConfig } from '../../types';
import { fireEvent } from '../../utils/helpers';
import { CONFIG_DEFAULTS, editorConfigFromForm } from './logic';

const powerEntitySelector = { entity: { filter: { domain: 'sensor', device_class: 'power' } } };

/** Form schema rendered by HA's built-in <ha-form>; `max_power` is required with a power entity. */
const buildSchema = (powerEntitySet: boolean) => [
  {
    name: 'entity',
    required: true,
    selector: { entity: { filter: { domain: 'sensor', device_class: 'battery' } } },
  },
  { name: 'name', selector: { text: {} } },
  { name: 'charging_entity', selector: powerEntitySelector },
  { name: 'discharging_entity', selector: powerEntitySelector },
  {
    name: 'max_power',
    required: powerEntitySet,
    selector: { number: { min: 0, step: 'any', mode: 'box', unit_of_measurement: 'W' } },
  },
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'show_name', selector: { boolean: {} } },
      { name: 'show_percentage', selector: { boolean: {} } },
    ],
  },
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'low_threshold', selector: { number: { min: 0, max: 50, step: 1, mode: 'box' } } },
      { name: 'high_threshold', selector: { number: { min: 50, max: 100, step: 1, mode: 'box' } } },
    ],
  },
  { name: 'tap_action', selector: { ui_action: { default_action: 'more-info' } } },
];

const LABELS: Record<string, string> = {
  entity: 'Battery level entity',
  name: 'Name (optional)',
  charging_entity: 'Charging power entity (optional)',
  discharging_entity: 'Discharging power entity (optional)',
  max_power: 'Max power (W)',
  show_name: 'Show name',
  show_percentage: 'Show percentage',
  low_threshold: 'Low threshold (%)',
  high_threshold: 'High threshold (%)',
  tap_action: 'Tap action',
};

@customElement(BATTERY_CARD_EDITOR_NAME)
export class BatteryCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: BatteryCardConfig;

  public setConfig(config: BatteryCardConfig): void {
    this._config = config;
  }

  protected render() {
    if (!this.hass || !this._config) {
      return nothing;
    }
    const powerEntitySet = !!(this._config.charging_entity || this._config.discharging_entity);

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${{ ...CONFIG_DEFAULTS, ...this._config }}
        .schema=${buildSchema(powerEntitySet)}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _computeLabel = (schema: { name: string }): string => LABELS[schema.name] ?? schema.name;

  /** Save only keys the user changed: defaults not already in the config are dropped. */
  private _valueChanged(ev: CustomEvent<{ value: Record<string, unknown> }>): void {
    ev.stopPropagation();
    const config = editorConfigFromForm(
      (this._config ?? {}) as Record<string, unknown>,
      ev.detail.value,
    ) as BatteryCardConfig;
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'battery-card-editor': BatteryCardEditor;
  }
}
