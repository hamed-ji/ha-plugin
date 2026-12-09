/**
 * Pure logic for the TV card: config validation, state mapping, feature
 * checks, title / subtitle choice, volume formatting and media position.
 *
 * No Lit, DOM or `hass` object dependency: plain values in, plain values out.
 */

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export interface ActionConfigLike {
  action: string;
  [key: string]: unknown;
}

export interface TvConfigInput {
  type?: string;
  entity?: unknown;
  name?: unknown;
  show_media?: unknown;
  show_volume?: unknown;
  tap_action?: unknown;
  [key: string]: unknown;
}

export interface NormalizedTvConfig {
  type: string;
  entity: string;
  /** Undefined when unset or empty. */
  name?: string;
  show_media: boolean;
  show_volume: boolean;
  tap_action: ActionConfigLike;
  [key: string]: unknown;
}

/** Defaults shown by the editor and applied by `setConfig`. */
export const CONFIG_DEFAULTS = {
  show_media: true,
  show_volume: true,
  tap_action: { action: 'more-info' } as ActionConfigLike,
} as const;

const isUnset = (v: unknown): boolean => v === undefined || v === null;

/**
 * Validate a card config and apply defaults. Throws `Error` with the
 * user-facing message on invalid input. Only checks config values (no `hass`).
 */
export function validateConfig(config: TvConfigInput | undefined): NormalizedTvConfig {
  if (!config || typeof config !== 'object') {
    throw new Error('Invalid configuration');
  }
  if (isUnset(config.entity) || config.entity === '') {
    throw new Error('You need to define an entity');
  }
  for (const key of ['entity', 'name']) {
    if (!isUnset(config[key]) && typeof config[key] !== 'string') {
      throw new Error(`${key} must be a string`);
    }
  }
  for (const key of ['show_media', 'show_volume']) {
    if (!isUnset(config[key]) && typeof config[key] !== 'boolean') {
      throw new Error(`${key} must be a boolean`);
    }
  }
  const entity = (config.entity as string).trim();
  if (entity === '') {
    throw new Error('You need to define an entity');
  }
  if (!entity.startsWith('media_player.')) {
    throw new Error('Entity must be a media_player');
  }
  const name = (config.name as string | undefined) || undefined;
  const tapAction =
    config.tap_action && typeof config.tap_action === 'object'
      ? (config.tap_action as ActionConfigLike)
      : CONFIG_DEFAULTS.tap_action;

  const rest: Record<string, unknown> = { ...config };
  delete rest.name;
  return {
    ...rest,
    type: config.type ?? '',
    entity,
    ...(name ? { name } : {}),
    show_media: (config.show_media as boolean | undefined) ?? CONFIG_DEFAULTS.show_media,
    show_volume: (config.show_volume as boolean | undefined) ?? CONFIG_DEFAULTS.show_volume,
    tap_action: tapAction,
  };
}

/** True when the card body should be a button (`tap_action` is not `none`). */
export function isInteractive(tapAction: ActionConfigLike | undefined): boolean {
  return !tapAction || tapAction.action !== 'none';
}

function deepEqual(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/**
 * Config to save from the editor form: drops empty values and defaults the
 * user didn't already have in the config, so minimal configs stay minimal.
 */
export function editorConfigFromForm(
  previous: Record<string, unknown>,
  formValue: Record<string, unknown>,
  defaults: Record<string, unknown> = CONFIG_DEFAULTS,
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(formValue)) {
    if (value === undefined || value === null || value === '') continue;
    if (!(key in previous) && key in defaults && deepEqual(value, defaults[key])) continue;
    out[key] = value;
  }
  return out;
}

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

export type TvState = 'on' | 'off' | 'offline';

/** Map the state of `entity` to on / off / offline (case-insensitive). */
export function tvState(state: string | undefined | null): TvState {
  const s = (state ?? '').trim().toLowerCase();
  if (s === 'off' || s === 'standby') return 'off';
  if (s === 'unavailable' || s === 'unknown') return 'offline';
  return 'on';
}

/** Badge text: the formatted state, with ⚠️ in front when offline. */
export function badgeText(state: TvState, formattedState: string): string {
  return state === 'offline' ? `⚠️ ${formattedState}` : formattedState;
}

/** True while play / pause should show as playing (used for the live progress). */
export function isPlaying(state: string | undefined | null): boolean {
  return (state ?? '').trim().toLowerCase() === 'playing';
}

// ---------------------------------------------------------------------------
// Supported features (MediaPlayerEntityFeature)
// ---------------------------------------------------------------------------

export const FEATURE = {
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  TURN_ON: 128,
  TURN_OFF: 256,
  VOLUME_STEP: 1024,
} as const;

const has = (features: number, flag: number): boolean => (features & flag) !== 0;

export interface PowerButton {
  visible: boolean;
  enabled: boolean;
  /** Service to call: `turn_on` when off / offline, `turn_off` when on. */
  service: 'turn_on' | 'turn_off';
  label: 'Turn on' | 'Turn off';
}

/** Power button visibility, enabled state and service for a card state. */
export function powerButton(state: TvState, features: number): PowerButton {
  const canOn = has(features, FEATURE.TURN_ON);
  const canOff = has(features, FEATURE.TURN_OFF);
  const turnOn = state !== 'on';
  return {
    visible: canOn || canOff,
    enabled: turnOn ? canOn : canOff,
    service: turnOn ? 'turn_on' : 'turn_off',
    label: turnOn ? 'Turn on' : 'Turn off',
  };
}

export interface VolumeControls {
  /** Volume down / up buttons and the volume value. */
  step: boolean;
  mute: boolean;
  /** Whether the volume row is shown at all. */
  row: boolean;
}

/** Which volume controls are shown, given `show_volume` and the features. */
export function volumeControls(features: number, showVolume: boolean): VolumeControls {
  const step = has(features, FEATURE.VOLUME_STEP) || has(features, FEATURE.VOLUME_SET);
  const mute = has(features, FEATURE.VOLUME_MUTE);
  return { step, mute, row: showVolume && (step || mute) };
}

/** Parse `supported_features`; anything that isn't a non-negative integer is 0. */
export function parseFeatures(value: unknown): number {
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isInteger(n) && n > 0 ? n : 0;
}

// ---------------------------------------------------------------------------
// Media text
// ---------------------------------------------------------------------------

export interface MediaAttributes {
  media_title?: unknown;
  media_artist?: unknown;
  media_series_title?: unknown;
  app_name?: unknown;
  source?: unknown;
}

const text = (v: unknown): string | undefined =>
  typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined;

/**
 * Title: media_title → app_name → source → formatted state.
 * Subtitle: media_artist → media_series_title → app_name (when not the title).
 */
export function mediaText(
  attrs: MediaAttributes,
  formattedState: string,
): { title: string; subtitle?: string } {
  const appName = text(attrs.app_name);
  const title = text(attrs.media_title) ?? appName ?? text(attrs.source) ?? formattedState;
  const subtitle =
    text(attrs.media_artist) ??
    text(attrs.media_series_title) ??
    (appName && appName !== title ? appName : undefined);
  return subtitle ? { title, subtitle } : { title };
}

// ---------------------------------------------------------------------------
// Volume
// ---------------------------------------------------------------------------

/** `NN%` from `volume_level` (0…1), `-` when absent, or the muted text. */
export function formatVolume(level: unknown, muted: unknown, mutedText: string): string {
  if (muted === true) return mutedText;
  if (typeof level !== 'number' || !Number.isFinite(level)) return '-';
  return `${Math.round(level * 100)}%`;
}

// ---------------------------------------------------------------------------
// Media position
// ---------------------------------------------------------------------------

export interface PositionInput {
  position: unknown;
  /** `media_position_updated_at` (ISO string or Date). */
  updatedAt: unknown;
  duration: unknown;
  playing: boolean;
  nowMs: number;
}

const finite = (v: unknown): number | undefined =>
  typeof v === 'number' && Number.isFinite(v) ? v : undefined;

/**
 * Current position as a fraction 0…1 of `media_duration`, or undefined when
 * duration or position is missing. While playing, the position advances from
 * `media_position_updated_at`. Clamped to 0…duration.
 */
export function progressFraction(input: PositionInput): number | undefined {
  const duration = finite(input.duration);
  const position = finite(input.position);
  if (duration === undefined || position === undefined || duration <= 0) return undefined;
  let seconds = position;
  if (input.playing && input.updatedAt) {
    const updated =
      input.updatedAt instanceof Date
        ? input.updatedAt.getTime()
        : Date.parse(String(input.updatedAt));
    if (Number.isFinite(updated)) {
      seconds += Math.max(0, (input.nowMs - updated) / 1000);
    }
  }
  return Math.min(Math.max(seconds, 0), duration) / duration;
}

// ---------------------------------------------------------------------------
// Volume hold-to-repeat
// ---------------------------------------------------------------------------

/** First step at once, then one every REPEAT_INTERVAL_MS after REPEAT_DELAY_MS. */
export const REPEAT_DELAY_MS = 500;
export const REPEAT_INTERVAL_MS = 300;
