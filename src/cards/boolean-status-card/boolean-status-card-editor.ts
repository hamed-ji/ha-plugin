import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { BOOLEAN_STATUS_CARD_EDITOR_NAME } from '../../const';
import type { BooleanStatusCardConfig } from '../../types';
import { fireEvent } from '../../utils/helpers';
import { sharedStyles } from '../../styles/shared-styles';
import { CONFIG_DEFAULTS, ICONS, ICON_NAMES, editorConfigFromForm } from './logic';

/** Rendered by HA's <ha-form>, above the icon picker. */
const ENTITY_SCHEMA = [
  {
    name: 'entity',
    required: true,
    selector: { entity: { filter: { domain: ['binary_sensor', 'input_boolean'] } } },
  },
];

/** Rendered by HA's <ha-form>, below the icon picker. */
const OPTIONS_SCHEMA = [
  {
    name: 'animation',
    selector: {
      select: {
        mode: 'dropdown',
        options: [
          { value: 'solid', label: 'Solid' },
          { value: 'blink', label: 'Blink' },
          { value: 'vibrate', label: 'Vibrate' },
        ],
      },
    },
  },
  { name: 'tap_action', selector: { ui_action: { default_action: 'more-info' } } },
];

const LABELS: Record<string, string> = {
  entity: 'Entity',
  animation: 'Animation',
  tap_action: 'Tap action',
};

/**
 * Editor: <ha-form> for entity, animation and tap action; the icon picker is a
 * separate <ha-select>, because <ha-form>'s select cannot show thumbnails.
 */
@customElement(BOOLEAN_STATUS_CARD_EDITOR_NAME)
export class BooleanStatusCardEditor extends LitElement implements LovelaceCardEditor {
  // sharedStyles brings the --hap-* tokens the icon thumbnails use.
  static styles = [
    sharedStyles,
    css`
      .editor {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      ha-select {
        width: 100%;
      }

      .thumb svg {
        display: block;
        width: 24px;
        height: 24px;
      }
    `,
  ];

  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: BooleanStatusCardConfig;

  public setConfig(config: BooleanStatusCardConfig): void {
    this._config = config;
  }

  protected render() {
    if (!this.hass || !this._config) {
      return nothing;
    }
    const data = { ...CONFIG_DEFAULTS, ...this._config };

    return html`
      <div class="editor">
        <ha-form
          .hass=${this.hass}
          .data=${data}
          .schema=${ENTITY_SCHEMA}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._formChanged}
        ></ha-form>
        <ha-select
          label="Icon"
          .value=${this._config.icon ?? ''}
          fixedMenuPosition
          naturalMenuWidth
          @selected=${this._iconSelected}
          @closed=${(ev: Event) => ev.stopPropagation()}
        >
          ${ICON_NAMES.map(
            (name) => html`
              <mwc-list-item graphic="icon" .value=${name}>
                <span slot="graphic" class="thumb">${unsafeSVG(ICONS[name].svg)}</span>
                ${name}
              </mwc-list-item>
            `,
          )}
        </ha-select>
        <ha-form
          .hass=${this.hass}
          .data=${data}
          .schema=${OPTIONS_SCHEMA}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._formChanged}
        ></ha-form>
      </div>
    `;
  }

  private _computeLabel = (schema: { name: string }): string => LABELS[schema.name] ?? schema.name;

  private _formChanged(ev: CustomEvent<{ value: Record<string, unknown> }>): void {
    ev.stopPropagation();
    this._save(ev.detail.value);
  }

  private _iconSelected(ev: Event): void {
    ev.stopPropagation();
    const icon = (ev.target as HTMLElement & { value?: string }).value;
    if (!icon || icon === this._config?.icon) {
      return;
    }
    this._save({ ...CONFIG_DEFAULTS, ...this._config, icon });
  }

  /** Save only keys the user changed: defaults not already in the config are dropped. */
  private _save(value: Record<string, unknown>): void {
    const config = editorConfigFromForm(
      (this._config ?? {}) as Record<string, unknown>,
      value,
    ) as BooleanStatusCardConfig;
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'boolean-status-card-editor': BooleanStatusCardEditor;
  }
}
