import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { WASHING_MACHINE_CARD_EDITOR_NAME } from '../../const';
import type { WashingMachineCardConfig } from '../../types';
import { fireEvent } from '../../utils/helpers';
import { CONFIG_DEFAULTS, editorConfigFromForm } from './logic';

/** Form schema rendered by HA's built-in <ha-form>. */
const SCHEMA = [
  {
    name: 'entity',
    required: true,
    selector: { entity: { filter: { domain: ['sensor', 'binary_sensor', 'switch'] } } },
  },
  { name: 'remaining_time_entity', selector: { entity: { filter: { domain: 'sensor' } } } },
  { name: 'name', selector: { text: {} } },
  { name: 'tap_action', selector: { ui_action: { default_action: 'more-info' } } },
];

const LABELS: Record<string, string> = {
  entity: 'Status entity',
  remaining_time_entity: 'Remaining time entity (optional)',
  name: 'Name (optional)',
  tap_action: 'Tap action',
};

@customElement(WASHING_MACHINE_CARD_EDITOR_NAME)
export class WashingMachineCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: WashingMachineCardConfig;

  public setConfig(config: WashingMachineCardConfig): void {
    this._config = config;
  }

  protected render() {
    if (!this.hass || !this._config) {
      return nothing;
    }
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${{ ...CONFIG_DEFAULTS, ...this._config }}
        .schema=${SCHEMA}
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
    ) as WashingMachineCardConfig;
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'washing-machine-card-editor': WashingMachineCardEditor;
  }
}
