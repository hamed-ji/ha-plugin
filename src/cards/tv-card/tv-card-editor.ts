import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { TV_CARD_EDITOR_NAME } from '../../const';
import type { TvCardConfig } from '../../types';
import { fireEvent } from '../../utils/helpers';
import { CONFIG_DEFAULTS, editorConfigFromForm } from './logic';

/** Form schema rendered by HA's built-in <ha-form>. */
const SCHEMA = [
  { name: 'entity', required: true, selector: { entity: { filter: { domain: 'media_player' } } } },
  { name: 'name', selector: { text: {} } },
  { name: 'show_media', selector: { boolean: {} } },
  { name: 'show_volume', selector: { boolean: {} } },
  { name: 'tap_action', selector: { ui_action: { default_action: 'more-info' } } },
];

const LABELS: Record<string, string> = {
  entity: 'TV (media player)',
  name: 'Name (optional)',
  show_media: 'Show media on the screen',
  show_volume: 'Show volume controls',
  tap_action: 'Tap action',
};

@customElement(TV_CARD_EDITOR_NAME)
export class TvCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: TvCardConfig;

  public setConfig(config: TvCardConfig): void {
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
    ) as TvCardConfig;
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tv-card-editor': TvCardEditor;
  }
}
