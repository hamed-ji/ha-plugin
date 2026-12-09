import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { keyed } from 'lit/directives/keyed.js';
import type { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import { TV_CARD_EDITOR_NAME, TV_CARD_NAME } from '../../const';
import type { EntityState, TvCardConfig } from '../../types';
import { fireEvent, formatState } from '../../utils/helpers';
import { sharedStyles } from '../../styles/shared-styles';
import { tvCardStyles } from './styles';
import {
  REPEAT_DELAY_MS,
  REPEAT_INTERVAL_MS,
  badgeText as getBadgeText,
  formatVolume,
  isInteractive,
  isPlaying,
  mediaText,
  parseFeatures,
  powerButton,
  progressFraction,
  tvState,
  validateConfig,
  volumeControls,
  type MediaAttributes,
  type NormalizedTvConfig,
  type TvState,
} from './logic';
import './tv-card-editor';

/** English fallbacks for texts HA may not translate. */
const MUTED_FALLBACK = 'Muted';
const NOT_FOUND_FALLBACK = 'Entity not available';

type VolumeDirection = 'volume_down' | 'volume_up';

/** `hass.localize` with the object-style placeholders newer HA versions use. */
type Localize = (key: string, values?: Record<string, string>) => string;

/** `hass.hassUrl` exists in HA but is missing from custom-card-helpers' types. */
type HassWithUrl = HomeAssistant & { hassUrl: (path: string) => string };

/**
 * TV card: name, status chip and power button; a drawn TV whose screen shows
 * the media (artwork, title, subtitle, progress); volume down / up and mute.
 *
 *   type: custom:tv-card
 *   entity: media_player.living_room_tv
 */
@customElement(TV_CARD_NAME)
export class TvCard extends LitElement {
  static styles = [sharedStyles, tvCardStyles];

  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config?: NormalizedTvConfig;

  /** Bumped once a second while the progress bar advances. */
  @state() private _tick = 0;

  /** Artwork URL that failed to load (falls back to the no-artwork look). */
  @state() private _failedArtwork?: string;

  private _timer?: ReturnType<typeof setInterval>;
  private _repeatDelay?: ReturnType<typeof setTimeout>;
  private _repeatInterval?: ReturnType<typeof setInterval>;
  /** Set by a keyboard step so the click that follows the key isn't a second step. */
  private _keyStepped = false;

  public static getConfigElement(): LovelaceCardEditor {
    return document.createElement(TV_CARD_EDITOR_NAME) as LovelaceCardEditor;
  }

  public static getStubConfig(hass: HomeAssistant): Partial<TvCardConfig> {
    const players = Object.keys(hass.states).filter((id) => id.startsWith('media_player.'));
    const tv = players.find((id) => /tv|television/i.test(id));
    return { entity: tv ?? players[0] ?? '' };
  }

  public setConfig(config: TvCardConfig): void {
    this._config = validateConfig(config);
  }

  /** Height in masonry view (1 unit ≈ 50px). */
  public getCardSize(): number {
    return 5;
  }

  /** Size in sections view. */
  public getGridOptions() {
    return { columns: 6, rows: 5, min_columns: 6, min_rows: 3 };
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this._syncTimer();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopTimer();
    this._stopRepeat();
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
    const id = this._config.entity;
    return (
      oldHass.states[id] !== this.hass.states[id] ||
      oldHass.themes !== this.hass.themes ||
      oldHass.locale !== this.hass.locale ||
      oldHass.localize !== this.hass.localize
    );
  }

  protected updated(): void {
    this._syncTimer();
  }

  private get _stateObj(): EntityState | undefined {
    return this._config ? this.hass?.states[this._config.entity] : undefined;
  }

  /** Run the 1 s progress timer only while connected, playing and the bar is shown. */
  private _syncTimer(): void {
    const stateObj = this._stateObj;
    const a = stateObj?.attributes;
    const needed =
      this.isConnected &&
      !!this._config?.show_media &&
      !!stateObj &&
      isPlaying(stateObj.state) &&
      typeof a?.media_duration === 'number' &&
      typeof a?.media_position === 'number';
    if (needed && !this._timer) {
      this._timer = setInterval(() => this._tick++, 1000);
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

  private _localize(key: string, values?: Record<string, string>): string {
    try {
      return (this.hass.localize as unknown as Localize)(key, values) || '';
    } catch {
      return '';
    }
  }

  protected render() {
    if (!this._config || !this.hass) {
      return nothing;
    }
    const config = this._config;
    const stateObj = this._stateObj;
    const name =
      config.name ?? (stateObj?.attributes.friendly_name as string | undefined) ?? config.entity;

    if (!stateObj) {
      const warning =
        this._localize('ui.panel.lovelace.warning.entity_not_found', {
          entity: config.entity,
        }) || `${NOT_FOUND_FALLBACK}: ${config.entity}`;
      return html`
        <ha-card>
          <div class="header"><span class="name">${name}</span></div>
          <ha-alert alert-type="warning">${warning}</ha-alert>
        </ha-card>
      `;
    }

    const formatted = formatState(this.hass, stateObj);
    const tv = tvState(stateObj.state);
    const features = parseFeatures(stateObj.attributes.supported_features);
    const power = powerButton(tv, features);
    const volume = volumeControls(features, config.show_volume);
    const interactive = isInteractive(config.tap_action);
    const badge = getBadgeText(tv, formatted);

    return html`
      <ha-card
        class=${interactive ? 'interactive' : ''}
        role=${ifDefined(interactive ? 'button' : undefined)}
        tabindex=${ifDefined(interactive ? '0' : undefined)}
        aria-label=${ifDefined(interactive ? `${name}, ${badge}` : undefined)}
        @click=${this._handleTap}
        @keydown=${this._handleCardKeyDown}
      >
        <div class="header">
          <span class="name">${name}</span>
          <span class="chip badge-${tv}"><span class="dot"></span>${badge}</span>
          ${
            power.visible
              ? html`<button
                  class="icon-button power power-${tv === 'on' ? 'on' : 'off'}"
                  aria-label=${power.label}
                  title=${power.label}
                  ?disabled=${!power.enabled}
                  @click=${(ev: Event) => this._call(ev, power.service)}
                >
                  <ha-icon icon="mdi:power"></ha-icon>
                </button>`
              : nothing
          }
        </div>
        <div class="tv-area">
          <div class="tv">${this._renderScreen(stateObj, tv, formatted)}</div>
        </div>
        ${volume.row ? this._renderVolume(stateObj, tv, volume.step, volume.mute) : nothing}
      </ha-card>
    `;
  }

  private _renderScreen(stateObj: EntityState, tv: TvState, formatted: string): TemplateResult {
    const config = this._config!;
    const a = stateObj.attributes;
    const on = tv === 'on';
    const showMedia = on && config.show_media;
    const { title, subtitle } = mediaText(a as MediaAttributes, formatted);

    const picture = typeof a.entity_picture === 'string' ? a.entity_picture : undefined;
    const artworkUrl =
      showMedia && picture ? (this.hass as HassWithUrl).hassUrl(picture) : undefined;
    const artwork = artworkUrl && artworkUrl !== this._failedArtwork ? artworkUrl : undefined;

    // `_tick` re-renders once a second while playing; the position is computed from now.
    void this._tick;
    const progress = showMedia
      ? progressFraction({
          position: a.media_position,
          updatedAt: a.media_position_updated_at,
          duration: a.media_duration,
          playing: isPlaying(stateObj.state),
          nowMs: Date.now(),
        })
      : undefined;

    const label = showMedia ? [title, subtitle].filter(Boolean).join(', ') : formatted;

    const lines = showMedia
      ? html`<span class="title">${title}</span>${
            subtitle ? html`<span class="subtitle">${subtitle}</span>` : nothing
          }`
      : nothing;

    let content: TemplateResult | typeof nothing = nothing;
    if (artwork) {
      content = html`
        ${keyed(
          artwork,
          html`<img
            class="artwork"
            src=${artwork}
            alt=""
            @error=${() => (this._failedArtwork = artwork)}
          />`,
        )}
        <div class="scrim"></div>
        <div class="caption">${lines}</div>
      `;
    } else if (on) {
      content = html`<div class="center">
        <ha-icon icon="mdi:television-play"></ha-icon>
        <span class="lines">${lines}</span>
      </div>`;
    } else if (tv === 'offline') {
      content = html`<div class="center">
        <ha-icon class="offline-icon" icon="mdi:alert-outline"></ha-icon>
      </div>`;
    }

    return html`
      <div class="screen" role="img" aria-label=${label}>
        <div class="lit ${on ? 'show' : ''}"></div>
        ${content}
        ${
          progress !== undefined
            ? html`<div class="progress">
                <div class="progress-fill" style="width: ${(progress * 100).toFixed(2)}%"></div>
              </div>`
            : nothing
        }
        <div class="sheen"></div>
      </div>
    `;
  }

  private _renderVolume(
    stateObj: EntityState,
    tv: TvState,
    step: boolean,
    mute: boolean,
  ): TemplateResult {
    const a = stateObj.attributes;
    const disabled = tv !== 'on';
    const muted = a.is_volume_muted === true;
    const mutedText = this._localize('ui.card.media_player.volume_mute') || MUTED_FALLBACK;
    const muteLabel = muted ? 'Unmute' : 'Mute';
    return html`
      <div class="volume">
        ${step ? this._renderStepButton('volume_down', disabled) : nothing}
        <span class="volume-value">${formatVolume(a.volume_level, muted, mutedText)}</span>
        ${step ? this._renderStepButton('volume_up', disabled) : nothing}
        ${
          mute
            ? html`<button
                class="icon-button"
                aria-label=${muteLabel}
                title=${muteLabel}
                ?disabled=${disabled}
                @click=${(ev: Event) => this._call(ev, 'volume_mute', { is_volume_muted: !muted })}
              >
                <ha-icon icon=${muted ? 'mdi:volume-off' : 'mdi:volume-high'}></ha-icon>
              </button>`
            : nothing
        }
      </div>
    `;
  }

  private _renderStepButton(direction: VolumeDirection, disabled: boolean): TemplateResult {
    const label = direction === 'volume_up' ? 'Volume up' : 'Volume down';
    return html`<button
      class="icon-button"
      aria-label=${label}
      title=${label}
      ?disabled=${disabled}
      @pointerdown=${(ev: PointerEvent) => this._startRepeat(ev, direction)}
      @pointerup=${this._stopRepeat}
      @pointerleave=${this._stopRepeat}
      @pointercancel=${this._stopRepeat}
      @lostpointercapture=${this._stopRepeat}
      @keydown=${(ev: KeyboardEvent) => this._stepKey(ev, direction)}
      @keyup=${this._stepKeyUp}
      @click=${(ev: MouseEvent) => this._stepClick(ev, direction)}
    >
      <ha-icon icon=${direction === 'volume_up' ? 'mdi:volume-plus' : 'mdi:volume-minus'}></ha-icon>
    </button>`;
  }

  // -------------------------------------------------------------------------
  // Actions
  // -------------------------------------------------------------------------

  private _call(ev: Event | undefined, service: string, data: Record<string, unknown> = {}): void {
    ev?.stopPropagation();
    if (!this._config || !this.hass) return;
    Promise.resolve(
      this.hass.callService('media_player', service, {
        entity_id: this._config.entity,
        ...data,
      }),
    ).catch((err: unknown) => {
      const message =
        err instanceof Error ? err.message : String((err as { message?: unknown })?.message ?? err);
      fireEvent(this, 'hass-notification', { message });
    });
  }

  /** Pointer hold: one step now, then every 300 ms after 500 ms, until released. */
  private _startRepeat(ev: PointerEvent, direction: VolumeDirection): void {
    if (ev.button !== 0) return;
    this._stopRepeat();
    (ev.currentTarget as HTMLElement).setPointerCapture?.(ev.pointerId);
    this._call(undefined, direction);
    this._repeatDelay = setTimeout(() => {
      this._repeatInterval = setInterval(
        () => this._call(undefined, direction),
        REPEAT_INTERVAL_MS,
      );
    }, REPEAT_DELAY_MS);
  }

  private _stopRepeat = (): void => {
    if (this._repeatDelay) {
      clearTimeout(this._repeatDelay);
      this._repeatDelay = undefined;
    }
    if (this._repeatInterval) {
      clearInterval(this._repeatInterval);
      this._repeatInterval = undefined;
    }
  };

  /** Keyboard: each Enter / Space keydown (including auto-repeat) is one step. */
  private _stepKey(ev: KeyboardEvent, direction: VolumeDirection): void {
    ev.stopPropagation();
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    ev.preventDefault();
    this._keyStepped = true;
    this._call(undefined, direction);
  }

  private _stepKeyUp = (ev: KeyboardEvent): void => {
    ev.stopPropagation();
    if (ev.key === ' ') ev.preventDefault();
    // The click a key may still fire comes right after keyup.
    setTimeout(() => (this._keyStepped = false), 0);
  };

  /**
   * Pointer clicks are already handled by pointerdown. A click with no pointer
   * (detail 0, e.g. from a screen reader) is one step, unless a key just stepped.
   */
  private _stepClick(ev: MouseEvent, direction: VolumeDirection): void {
    ev.stopPropagation();
    if (ev.detail !== 0) return;
    if (this._keyStepped) {
      this._keyStepped = false;
      return;
    }
    this._call(undefined, direction);
  }

  private _handleTap(ev: Event): void {
    // Taps on buttons (even disabled ones) never run the card's tap action.
    if (ev.composedPath().some((el) => el instanceof HTMLButtonElement)) return;
    if (!this._config || !this._stateObj || !isInteractive(this._config.tap_action)) return;
    fireEvent(this, 'hass-action', { config: this._config, action: 'tap' });
  }

  private _handleCardKeyDown(ev: KeyboardEvent): void {
    if (ev.target !== ev.currentTarget) return;
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      this._handleTap(ev);
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tv-card': TvCard;
  }
}
