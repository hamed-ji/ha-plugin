/**
 * Pure logic for the battery card: config validation, level / power parsing,
 * unit conversion, rounding, formatting, colour bands and layout maths.
 *
 * No Lit, DOM or `hass` object dependency: plain values in, plain values out.
 */
import { numberFormatToLocale, type FrontendLocaleData } from 'custom-card-helpers';

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

export interface ActionConfigLike {
  action: string;
  [key: string]: unknown;
}

export interface BatteryConfigInput {
  type?: string;
  entity?: unknown;
  charging_entity?: unknown;
  discharging_entity?: unknown;
  max_power?: unknown;
  name?: unknown;
  show_name?: unknown;
  show_percentage?: unknown;
  low_threshold?: unknown;
  high_threshold?: unknown;
  tap_action?: unknown;
  [key: string]: unknown;
}

export interface NormalizedBatteryConfig {
  type: string;
  entity: string;
  charging_entity?: string;
  discharging_entity?: string;
  /** Only set when a power entity is configured. */
  max_power?: number;
  /** Undefined when unset or empty. */
  name?: string;
  show_name: boolean;
  show_percentage: boolean;
  low_threshold: number;
  high_threshold: number;
  tap_action: ActionConfigLike;
  [key: string]: unknown;
}

/** Defaults shown by the editor and applied by `setConfig`. */
export const CONFIG_DEFAULTS = {
  show_name: true,
  show_percentage: true,
  low_threshold: 20,
  high_threshold: 50,
  tap_action: { action: 'more-info' } as ActionConfigLike,
} as const;

const isSet = (v: unknown): boolean => v !== undefined && v !== null && v !== '';

function checkIntRange(value: unknown, key: string, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${key} must be an integer between ${min} and ${max}`);
  }
  return value;
}

/**
 * Validate a card config and apply defaults. Throws `Error` with the
 * user-facing message on invalid input. Only checks config values (no `hass`).
 */
export function validateConfig(config: BatteryConfigInput | undefined): NormalizedBatteryConfig {
  if (!config || typeof config !== 'object') {
    throw new Error('Invalid configuration');
  }
  if (typeof config.entity !== 'string' || config.entity.trim() === '') {
    throw new Error('You need to define an entity');
  }

  const low = isSet(config.low_threshold)
    ? checkIntRange(config.low_threshold, 'low_threshold', 0, 50)
    : CONFIG_DEFAULTS.low_threshold;
  const high = isSet(config.high_threshold)
    ? checkIntRange(config.high_threshold, 'high_threshold', 50, 100)
    : CONFIG_DEFAULTS.high_threshold;
  if (low >= high) {
    throw new Error('low_threshold must be less than high_threshold');
  }

  const charging = isSet(config.charging_entity) ? String(config.charging_entity) : undefined;
  const discharging = isSet(config.discharging_entity)
    ? String(config.discharging_entity)
    : undefined;

  let maxPower: number | undefined;
  if (charging || discharging) {
    if (!isSet(config.max_power)) {
      throw new Error('max_power is required when a power entity is set');
    }
    if (
      typeof config.max_power !== 'number' ||
      !Number.isFinite(config.max_power) ||
      config.max_power <= 0
    ) {
      throw new Error('max_power must be a positive number');
    }
    maxPower = config.max_power;
  }

  const name = isSet(config.name) ? String(config.name) : undefined;

  const tapAction =
    config.tap_action && typeof config.tap_action === 'object'
      ? (config.tap_action as ActionConfigLike)
      : CONFIG_DEFAULTS.tap_action;

  // Drop raw keys that are unset or ignored, so they never leak through the spread.
  const rest: Record<string, unknown> = { ...config };
  for (const key of ['charging_entity', 'discharging_entity', 'max_power', 'name']) {
    delete rest[key];
  }
  return {
    ...rest,
    type: config.type ?? '',
    entity: config.entity,
    ...(charging ? { charging_entity: charging } : {}),
    ...(discharging ? { discharging_entity: discharging } : {}),
    ...(maxPower !== undefined ? { max_power: maxPower } : {}),
    ...(name !== undefined ? { name } : {}),
    show_name: config.show_name !== false,
    show_percentage: config.show_percentage !== false,
    low_threshold: low,
    high_threshold: high,
    tap_action: tapAction,
  };
}

/** True when the card should be a button (`tap_action` is not `none`). */
export function isInteractive(tapAction: ActionConfigLike | undefined): boolean {
  return !tapAction || tapAction.action !== 'none';
}

// ---------------------------------------------------------------------------
// Battery level
// ---------------------------------------------------------------------------

export type LevelReading =
  { status: 'ok'; level: number } | { status: 'unavailable' } | { status: 'unknown' };

/** Parse a strictly numeric state string. Returns `null` for anything else. */
export function parseNumber(state: string | undefined | null): number | null {
  if (typeof state !== 'string') return null;
  const trimmed = state.trim();
  if (trimmed === '') return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

/**
 * Battery level: clamped to 0–100 and rounded half-up to an integer.
 * `unavailable` stays unavailable; anything else non-numeric is `unknown`.
 */
export function parseLevel(state: string | undefined | null): LevelReading {
  if (state === 'unavailable') return { status: 'unavailable' };
  const n = parseNumber(state);
  if (n === null) return { status: 'unknown' };
  const clamped = Math.min(100, Math.max(0, n));
  return { status: 'ok', level: Math.round(clamped) };
}

export type Band = 'low' | 'medium' | 'high';

/** Colour band for a (rounded) level. */
export function levelBand(level: number, low: number, high: number): Band {
  if (level < low) return 'low';
  if (level >= high) return 'high';
  return 'medium';
}

/** Fill width of the battery body in percent of the inner width. */
export function fillPercent(reading: LevelReading): number {
  return reading.status === 'ok' ? reading.level : 0;
}

// ---------------------------------------------------------------------------
// Power
// ---------------------------------------------------------------------------

/**
 * Multiplier to convert a sensor's unit to watts. `W` and no unit → 1,
 * `kW` → 1000 (trimmed, case-insensitive). Any other unit → `null`.
 */
export function unitToWattsFactor(unit: unknown): number | null {
  if (unit === undefined || unit === null) return 1;
  const u = String(unit).trim().toLowerCase();
  if (u === '' || u === 'w') return 1;
  if (u === 'kw') return 1000;
  return null;
}

/** A configured power entity's raw state and unit. */
export interface PowerSensorReading {
  state: string | undefined;
  unit?: unknown;
}

export type PowerDirection = 'charging' | 'discharging' | 'idle';

export type PowerResult =
  | { status: 'unavailable' }
  | { status: 'ok'; direction: PowerDirection; /** Signed, rounded net watts. */ watts: number };

/** Round half away from zero to whole watts; never returns `-0`. */
export function roundNetWatts(net: number): number {
  const r = Math.sign(net) * Math.round(Math.abs(net));
  return r === 0 ? 0 : r;
}

/**
 * Resolve net power from the optional charging and discharging sensors.
 * Pass `undefined` for a sensor that is not configured.
 * Negative and non-numeric values count as 0; if every configured sensor is
 * non-numeric, power is unavailable.
 */
export function resolvePower(
  charging: PowerSensorReading | undefined,
  discharging: PowerSensorReading | undefined,
): PowerResult {
  const configured = [charging, discharging].filter(
    (r): r is PowerSensorReading => r !== undefined,
  );
  const toWatts = (r: PowerSensorReading | undefined): number | null => {
    if (!r) return null;
    const n = parseNumber(r.state);
    if (n === null) return null;
    const factor = unitToWattsFactor(r.unit) ?? 1;
    return Math.max(0, n) * factor;
  };
  const c = toWatts(charging);
  const d = toWatts(discharging);
  if (configured.length > 0 && c === null && d === null) {
    return { status: 'unavailable' };
  }
  const watts = roundNetWatts((c ?? 0) - (d ?? 0));
  const direction: PowerDirection = watts > 0 ? 'charging' : watts < 0 ? 'discharging' : 'idle';
  return { status: 'ok', direction, watts };
}

/** Indicator fill length as a fraction (0–1) of half the track. */
export function powerFillFraction(power: PowerResult, maxPower: number): number {
  if (power.status !== 'ok' || !(maxPower > 0)) return 0;
  return Math.min(Math.abs(power.watts) / maxPower, 1);
}

// ---------------------------------------------------------------------------
// Number formatting
// ---------------------------------------------------------------------------

export interface NumberLocale {
  locale: string | string[] | undefined;
  useGrouping: boolean;
}

/**
 * Locale for `Intl.NumberFormat`, derived from HA's locale settings the way HA
 * does it. `number_format: none` → plain `en` digits without grouping.
 * Missing locale data → `en`.
 */
export function resolveNumberLocale(localeData: FrontendLocaleData | undefined): NumberLocale {
  if (!localeData) return { locale: 'en', useGrouping: true };
  if ((localeData.number_format as string) === 'none') {
    return { locale: 'en', useGrouping: false };
  }
  return { locale: numberFormatToLocale(localeData) ?? undefined, useGrouping: true };
}

function numberFormat(nl: NumberLocale, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const opts = { ...options, useGrouping: nl.useGrouping };
  try {
    return new Intl.NumberFormat(nl.locale, opts);
  } catch {
    return new Intl.NumberFormat('en', opts);
  }
}

/** `50%` / `50 %` etc. for a rounded integer level. */
export function formatPercent(level: number, nl: NumberLocale): string {
  return numberFormat(nl, { style: 'percent', maximumFractionDigits: 0 }).format(level / 100);
}

/**
 * Power label for an absolute number of watts: whole watts below 1000 W,
 * otherwise kW with one decimal, rounded to the nearest 100 W half-up.
 */
export function formatPower(watts: number, nl: NumberLocale): string {
  const w = Math.round(Math.abs(watts));
  if (w < 1000) {
    return `${numberFormat(nl, { maximumFractionDigits: 0 }).format(w)} W`;
  }
  const tenthsOfKw = Math.floor((w + 50) / 100);
  const kw = numberFormat(nl, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(
    tenthsOfKw / 10,
  );
  return `${kw} kW`;
}

export const POWER_UNAVAILABLE_LABEL = '—';

/** Visible power label text. */
export function powerLabel(power: PowerResult, nl: NumberLocale): string {
  if (power.status !== 'ok') return POWER_UNAVAILABLE_LABEL;
  return formatPower(power.watts, nl);
}

/** Accessible description of the power state (English only). */
export function powerAriaText(power: PowerResult, nl: NumberLocale): string {
  if (power.status !== 'ok') return 'Power unavailable';
  if (power.direction === 'idle') return 'Idle';
  const label = formatPower(power.watts, nl);
  return power.direction === 'charging' ? `Charging ${label}` : `Discharging ${label}`;
}

/** `aria-valuenow` for the indicator bar, or `undefined` when unavailable. */
export function powerAriaValueNow(power: PowerResult, maxPower: number): number | undefined {
  if (power.status !== 'ok') return undefined;
  return Math.min(maxPower, Math.max(-maxPower, power.watts));
}

// ---------------------------------------------------------------------------
// Warnings
// ---------------------------------------------------------------------------

export interface PowerEntityStatus {
  entityId: string;
  exists: boolean;
  unit?: unknown;
}

/**
 * Warnings for the power entities, in the order given (charging, then
 * discharging). "Entity not available" comes before "Unsupported unit".
 */
export function powerWarnings(entities: PowerEntityStatus[]): string[] {
  const out: string[] = [];
  for (const e of entities) {
    if (!e.exists) {
      out.push(`Entity not available: ${e.entityId}`);
      continue;
    }
    if (unitToWattsFactor(e.unit) === null) {
      out.push(`Unsupported unit '${String(e.unit)}' for ${e.entityId} (use W or kW)`);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------

export const LAYOUT = {
  /** Body width : height. */
  aspect: 3,
  /** Max body height in masonry view. */
  maxBodyHeight: 120,
  minBodyHeight: 16,
  capGap: 4,
  capMinWidth: 6,
  capWidthRatio: 0.06,
  capHeightRatio: 0.4,
  labelGap: 8,
  labelMaxRatio: 0.4,
  rowGap: 8,
  titleHeight: 24,
  percentLineHeight: 28,
  powerLineHeight: 16,
  trackHeight: 20,
  narrowBreakpoint: 200,
} as const;

export interface LayoutInput {
  /** Card content width in px. */
  width: number;
  /** Available content height in px (sections view), or `Infinity` (masonry). */
  height: number;
  /** Reserved (natural) label column width in px; 0 when no column is needed. */
  labelWidth: number;
  showTitle: boolean;
  /** Percentage / unavailable text is shown. */
  showPercentLabel: boolean;
  /** Indicator bar row is shown. */
  showBar: boolean;
  /** Height of the stacked warnings block (0 when none). */
  warningsHeight: number;
}

export interface LayoutResult {
  narrow: boolean;
  bodyWidth: number;
  bodyHeight: number;
  capWidth: number;
  capHeight: number;
  /** Width of the label column (inline layout only), excluding the 8px gap. */
  labelWidth: number;
  /** Max width of a label in px. */
  labelMaxWidth: number;
  showTitle: boolean;
  /** Narrow layout: power label row below the bar is shown. */
  showPowerBelow: boolean;
}

export const capWidthFor = (bodyHeight: number): number =>
  Math.max(LAYOUT.capMinWidth, LAYOUT.capWidthRatio * bodyHeight);

/** Largest body height whose body + gap + cap fits `available` px of width. */
export function bodyHeightForWidth(available: number): number {
  const { aspect, capGap, capMinWidth, capWidthRatio } = LAYOUT;
  const hSmallCap = (available - capGap - capMinWidth) / aspect;
  if (hSmallCap * capWidthRatio <= capMinWidth) return hSmallCap;
  return (available - capGap) / (aspect + capWidthRatio);
}

/** Size the battery body, cap and label column for the available space. */
export function computeLayout(input: LayoutInput): LayoutResult {
  const width = Math.max(0, input.width);
  const narrow = width < LAYOUT.narrowBreakpoint;
  const labelMaxWidth = narrow ? width : Math.floor(width * LAYOUT.labelMaxRatio);
  const labelColumn = !narrow && input.labelWidth > 0;
  const labelWidth = labelColumn ? Math.min(Math.ceil(input.labelWidth), labelMaxWidth) : 0;
  const labelSpace = labelColumn ? LAYOUT.labelGap + labelWidth : 0;

  let bodyHeight = bodyHeightForWidth(width - labelSpace);
  let showTitle = input.showTitle;
  let showPowerBelow = narrow && input.showBar;

  if (Number.isFinite(input.height)) {
    const { rowGap } = LAYOUT;
    const otherRows = (): number => {
      let h = 0;
      if (showTitle) h += LAYOUT.titleHeight + rowGap;
      if (narrow && input.showPercentLabel) h += rowGap + LAYOUT.percentLineHeight;
      if (input.showBar) h += rowGap + LAYOUT.trackHeight;
      if (showPowerBelow) h += rowGap + LAYOUT.powerLineHeight;
      if (input.warningsHeight > 0) h += rowGap + input.warningsHeight;
      return h;
    };
    const fit = (): number => Math.min(bodyHeight, input.height - otherRows());
    let h = fit();
    if (h < LAYOUT.minBodyHeight && showTitle) {
      showTitle = false;
      h = fit();
    }
    if (h < LAYOUT.minBodyHeight && showPowerBelow) {
      showPowerBelow = false;
      h = fit();
    }
    bodyHeight = h;
  } else {
    bodyHeight = Math.min(bodyHeight, LAYOUT.maxBodyHeight);
  }

  bodyHeight = Math.floor(Math.max(LAYOUT.minBodyHeight, bodyHeight));
  return {
    narrow,
    bodyWidth: bodyHeight * LAYOUT.aspect,
    bodyHeight,
    capWidth: Math.round(capWidthFor(bodyHeight)),
    capHeight: Math.round(bodyHeight * LAYOUT.capHeightRatio),
    labelWidth,
    labelMaxWidth,
    showTitle,
    showPowerBelow,
  };
}

// ---------------------------------------------------------------------------
// Editor
// ---------------------------------------------------------------------------

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  const ka = Object.keys(a as object);
  const kb = Object.keys(b as object);
  if (ka.length !== kb.length) return false;
  return ka.every((k) =>
    deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]),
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
