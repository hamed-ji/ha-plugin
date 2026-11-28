import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { EXAMPLE_CARD_EDITOR_NAME } from '../../const';
import type { ExampleCardConfig } from '../../types';
import { fireEvent } from '../../utils/helpers';

/** Form schema rendered by HA's built-in <ha-form> using native selectors. */
const SCHEMA = [
  { name: 'entity', required: true, selector: { entity: {} } },
  { name: 'name', selector: { text: {} } },
  { name: 'icon', selector: { icon: {} }, context: { icon_entity: 'entity' } },
  { name: 'show_state', selector: { boolean: {} } },
] as const;

const LABELS: Record<string, string> = {
  entity: 'Entity',
  name: 'Name (optional)',
  icon: 'Icon (optional)',
  show_state: 'Show state',
};

@customElement(EXAMPLE_CARD_EDITOR_NAME)
export class ExampleCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: ExampleCardConfig;

  public setConfig(config: ExampleCardConfig): void {
    this._config = config;
  }

  protected render() {
    if (!this.hass || !this._config) {
      return nothing;
    }

    return html`
      <ha-form
        .hass=${this.hass}
        .data=${{ show_state: true, ...this._config }}
        .schema=${SCHEMA}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _computeLabel = (schema: { name: string }): string =>
    LABELS[schema.name] ?? schema.name;

  private _valueChanged(ev: CustomEvent<{ value: ExampleCardConfig }>): void {
    ev.stopPropagation();
    fireEvent(this, 'config-changed', { config: ev.detail.value });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'example-card-editor': ExampleCardEditor;
  }
}
