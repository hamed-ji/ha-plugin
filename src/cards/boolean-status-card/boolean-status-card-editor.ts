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
 * grid of our own buttons, because <ha-form>'s select cannot show thumbnails
 * and HA's internal list components (mwc-list-item etc.) change between
 * releases, so they cannot be relied on from a custom card.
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

      .icon-picker {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .icon-picker-label {
        color: var(--hap-text-secondary);
        font-size: var(--hap-font-size-label);
      }

      .icon-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
        gap: 8px;
      }

      .icon-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 8px;
        border: 1px solid var(--hap-divider);
        border-radius: var(--hap-radius-md);
        background: none;
        color: var(--hap-text);
        font: inherit;
        font-size: var(--hap-font-size-label);
        cursor: pointer;
        transition: border-color var(--hap-duration), background var(--hap-duration);
      }

      .icon-option:hover {
        background: color-mix(in srgb, var(--hap-primary) 6%, transparent);
      }

      .icon-option:focus-visible {
        outline: 2px solid var(--hap-focus-ring);
        outline-offset: 2px;
      }

      .icon-option[aria-checked='true'] {
        border-color: var(--hap-primary);
        box-shadow: inset 0 0 0 1px var(--hap-primary);
        background: color-mix(in srgb, var(--hap-primary) 12%, transparent);
      }

      .thumb svg {
        display: block;
        width: 40px;
        height: 40px;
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
        <div class="icon-picker">
          <span class="icon-picker-label" id="icon-label">Icon</span>
          <div class="icon-grid" role="radiogroup" aria-labelledby="icon-label">
            ${ICON_NAMES.map(
              (name) => html`
                <button
                  type="button"
                  class="icon-option"
                  role="radio"
                  aria-checked=${this._config?.icon === name ? 'true' : 'false'}
                  title=${ICONS[name].label}
                  @click=${() => this._iconSelected(name)}
                >
                  <span class="thumb" aria-hidden="true">${unsafeSVG(ICONS[name].svg)}</span>
                  ${name}
                </button>
              `,
            )}
          </div>
        </div>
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

  private _iconSelected(icon: string): void {
    if (icon === this._config?.icon) {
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
