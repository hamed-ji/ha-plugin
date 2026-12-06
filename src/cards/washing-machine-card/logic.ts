/**
 * Pure logic for the washing machine card: config validation, state mapping,
 * rotating-state detection, remaining-time parsing and formatting.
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

export interface WashingMachineConfigInput {
  type?: string;
  entity?: unknown;
  remaining_time_entity?: unknown;
  name?: unknown;
  tap_action?: unknown;
  [key: string]: unknown;
}

export interface NormalizedWashingMachineConfig {
  type: string;
  entity: string;
  remaining_time_entity?: string;
  /** Undefined when unset or empty. */
  name?: string;
  tap_action: ActionConfigLike;
  [key: string]: unknown;
}

/** Defaults shown by the editor and applied by `setConfig`. */
export const CONFIG_DEFAULTS = {
  tap_action: { action: 'more-info' } as ActionConfigLike,
} as const;

const isUnset = (v: unknown): boolean => v === undefined || v === null;

/**
 * Validate a card config and apply defaults. Throws `Error` with the
 * user-facing message on invalid input. Only checks config values (no `hass`).
 */
export function validateConfig(
  config: WashingMachineConfigInput | undefined,
): NormalizedWashingMachineConfig {
  if (!config || typeof config !== 'object') {
    throw new Error('Invalid configuration');
  }
  if (isUnset(config.entity) || config.entity === '') {
    throw new Error('You need to define an entity');
  }
  for (const key of ['entity', 'remaining_time_entity', 'name']) {
    if (!isUnset(config[key]) && typeof config[key] !== 'string') {
      throw new Error(`${key} must be a string`);
    }
  }
  const entity = config.entity as string;
  if (entity.trim() === '') {
    throw new Error('You need to define an entity');
  }
  const remaining = (config.remaining_time_entity as string | undefined) || undefined;
  const name = (config.name as string | undefined) || undefined;
  const tapAction =
    config.tap_action && typeof config.tap_action === 'object'
      ? (config.tap_action as ActionConfigLike)
      : CONFIG_DEFAULTS.tap_action;

  // Drop raw optional keys so empty values never leak through the spread.
  const rest: Record<string, unknown> = { ...config };
  delete rest.remaining_time_entity;
  delete rest.name;
  return {
    ...rest,
    type: config.type ?? '',
    entity,
    ...(remaining ? { remaining_time_entity: remaining } : {}),
    ...(name ? { name } : {}),
    tap_action: tapAction,
  };
}

/** True when the card should be a button (`tap_action` is not `none`). */
export function isInteractive(tapAction: ActionConfigLike | undefined): boolean {
  return !tapAction || tapAction.action !== 'none';
}

// ---------------------------------------------------------------------------
// Machine state
// ---------------------------------------------------------------------------

export type MachineState = 'on' | 'off' | 'offline';

/** Raw states (lower case) that mean the machine is switched off. */
export const OFF_STATES = ['off', 'power_off', 'poweroff', 'power off'] as const;

/**
 * Map the state of `entity` to on / off / offline (case-insensitive).
 * `formattedState` is the state as HA displays it: some integrations report a
 * raw value such as `power_off` that HA translates to "Off", so a displayed
 * "Off" also counts as off.
 */
export function machineState(
  state: string | undefined | null,
  formattedState?: string | null,
): MachineState {
  const s = (state ?? '').trim().toLowerCase();
  if (s === 'unavailable' || s === 'unknown') return 'offline';
  if ((OFF_STATES as readonly string[]).includes(s)) return 'off';
  if ((formattedState ?? '').trim().toLowerCase() === 'off') return 'off';
  return 'on';
}

/** Badge text shown when `entity` is `unavailable` / `unknown`. */
export const OFFLINE_BADGE_TEXT = '⚠️ offline';

/**
 * Text of the status badge: the entity's state as HA displays it, or
 * "⚠️ offline" when the machine is offline.
 */
export function badgeText(machine: MachineState, formattedState: string): string {
  return machine === 'offline' ? OFFLINE_BADGE_TEXT : formattedState;
}

export const ROTATING_STATES = [
  'spinning',
  'rinsing',
  'running',
  'detecting',
  'on',
  'washing',
  'wash',
  'rinse',
  'spin',
  'drying',
] as const;

/** True when the drum should rotate for this state (case-insensitive). */
export function isRotatingState(state: string | undefined | null): boolean {
  const s = (state ?? '').trim().toLowerCase();
  return (ROTATING_STATES as readonly string[]).includes(s);
}

// ---------------------------------------------------------------------------
// Remaining time
// ---------------------------------------------------------------------------

export interface RemainingSensorReading {
  state?: string;
  unit?: unknown;
  deviceClass?: unknown;
}

export type RemainingSource =
  | { kind: 'none' }
  | { kind: 'duration'; seconds: number }
  | { kind: 'timestamp'; finishMs: number };

/** Seconds per unit of a numeric remaining-time sensor; no unit means minutes. */
export function unitToSeconds(unit: unknown): number | null {
  if (unit === undefined || unit === null || unit === '') return 60;
  if (unit === 's') return 1;
  if (unit === 'min') return 60;
  if (unit === 'h') return 3600;
  return null;
}

/** Parse a strictly numeric state string. Returns `null` for anything else. */
export function parseNumber(state: string | undefined | null): number | null {
  if (typeof state !== 'string') return null;
  const s = state.trim();
  if (s === '' || !/^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/**
 * Where the remaining time comes from: a numeric duration (converted to
 * seconds), a finish timestamp (`device_class: timestamp`), or nothing
 * (unavailable, unknown, non-numeric, unparseable timestamp, unsupported unit).
 */
export function parseRemaining(reading: RemainingSensorReading | undefined): RemainingSource {
  const state = reading?.state;
  if (typeof state !== 'string') return { kind: 'none' };
  const lower = state.trim().toLowerCase();
  if (lower === '' || lower === 'unavailable' || lower === 'unknown') return { kind: 'none' };

  if (reading?.deviceClass === 'timestamp') {
    const finishMs = Date.parse(state);
    return Number.isNaN(finishMs) ? { kind: 'none' } : { kind: 'timestamp', finishMs };
  }

  const value = parseNumber(state);
  const factor = unitToSeconds(reading?.unit);
  if (value === null || factor === null) return { kind: 'none' };
  // Round to whole milliseconds so 1.1 h is 3960 s, not 3960.0000000000005 s.
  return { kind: 'duration', seconds: Math.round(value * factor * 1000) / 1000 };
}

/** Remaining seconds at `nowMs`, or `null` when there is no value. */
export function remainingSeconds(source: RemainingSource, nowMs: number): number | null {
  if (source.kind === 'duration') return source.seconds;
  if (source.kind === 'timestamp') return (source.finishMs - nowMs) / 1000;
  return null;
}

export const NO_REMAINING_TIME = '-:--';

/**
 * `H:MM`, rounded up to the next whole minute; hours not padded, minutes
 * padded to two digits. Zero and negative values give `0:00`, `null` gives `-:--`.
 */
export function formatRemaining(seconds: number | null): string {
  if (seconds === null || Number.isNaN(seconds)) return NO_REMAINING_TIME;
  if (seconds <= 0) return '0:00';
  const totalMinutes = Math.ceil(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}:${String(minutes).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// Editor
// ---------------------------------------------------------------------------

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  const ka = Object.keys(a as object);
  const kb = Object.keys(b as object);
  return (
    ka.length === kb.length &&
    ka.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]))
  );
}

/**
 * Config to save from the editor form value: keys whose value equals the
 * default and that were not in the previous config are dropped, as are empty
 * values, so minimal configs stay minimal.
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
