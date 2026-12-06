/**
 * Pure logic for the boolean status card: config validation, state mapping,
 * icon list and accessible labels. No Lit, DOM or `hass` dependency.
 */
import { ICONS } from './icons/index.generated';

export { ICONS };

export interface ActionConfigLike {
  action: string;
  [key: string]: unknown;
}

export const ANIMATIONS = ['solid', 'blink', 'vibrate'] as const;
export type Animation = (typeof ANIMATIONS)[number];

export interface BooleanStatusConfigInput {
  type?: string;
  entity?: unknown;
  icon?: unknown;
  animation?: unknown;
  tap_action?: unknown;
  [key: string]: unknown;
}

export interface NormalizedBooleanStatusConfig {
  type: string;
  entity: string;
  icon: string;
  animation: Animation;
  tap_action: ActionConfigLike;
  [key: string]: unknown;
}

export const CONFIG_DEFAULTS = {
  animation: 'solid' as Animation,
  tap_action: { action: 'more-info' } as ActionConfigLike,
} as const;

/** Icon names, in file-name order (generated from `icons/*.svg`). */
export const ICON_NAMES: string[] = Object.keys(ICONS);

/** Whether `name` is an icon (own key only, so `toString` etc. are rejected). */
export const hasIcon = (name: string): boolean => Object.prototype.hasOwnProperty.call(ICONS, name);

const isSet = (v: unknown): boolean => v !== undefined && v !== null && v !== '';

/** Validate a card config and apply defaults. Throws with the messages from the requirements. */
export function validateConfig(
  config: BooleanStatusConfigInput | undefined,
): NormalizedBooleanStatusConfig {
  if (!config || !isSet(config.entity)) {
    throw new Error('You need to define an entity');
  }
  if (typeof config.icon !== 'string' || !hasIcon(config.icon)) {
    throw new Error(`icon must be one of: ${ICON_NAMES.join(', ')}`);
  }
  const animation = isSet(config.animation) ? config.animation : CONFIG_DEFAULTS.animation;
  if (!ANIMATIONS.includes(animation as Animation)) {
    throw new Error(`animation must be one of: ${ANIMATIONS.join(', ')}`);
  }
  return {
    ...config,
    type: config.type ?? '',
    entity: String(config.entity),
    icon: config.icon,
    animation: animation as Animation,
    tap_action: (config.tap_action as ActionConfigLike | undefined) ?? CONFIG_DEFAULTS.tap_action,
  };
}

export type CardState = 'active' | 'disabled' | 'unavailable';

/**
 * Map an entity state to the card state (case-insensitive). `undefined`
 * means the entity is missing from `hass.states`.
 */
export function cardState(entityState: string | undefined | null): CardState {
  if (entityState === undefined || entityState === null) {
    return 'unavailable';
  }
  const s = String(entityState).trim().toLowerCase();
  if (s === 'on') return 'active';
  if (s === 'unavailable' || s === 'unknown') return 'unavailable';
  return 'disabled';
}

/** Default accessible label of an icon (e.g. "Person detected"). */
export function iconLabel(icon: string): string {
  return hasIcon(icon) ? ICONS[icon].label : icon;
}

const STATE_WORD: Record<CardState, string> = {
  active: 'active',
  disabled: 'inactive',
  unavailable: 'unavailable',
};

/** `aria-label` of the card: "<icon label>: <state>", e.g. "Person detected: active". */
export function ariaLabel(icon: string, state: CardState): string {
  return `${iconLabel(icon)}: ${STATE_WORD[state]}`;
}

/** Whether a tap does anything: not with `tap_action: none`, nor when the entity is missing. */
export function isInteractive(
  tapAction: ActionConfigLike | undefined,
  entityExists: boolean,
): boolean {
  return entityExists && (!tapAction || tapAction.action !== 'none');
}

/** First `binary_sensor`, else first `input_boolean`, else `''`. */
export function stubEntity(entityIds: string[]): string {
  return (
    entityIds.find((id) => id.startsWith('binary_sensor.')) ??
    entityIds.find((id) => id.startsWith('input_boolean.')) ??
    ''
  );
}

function deepEqual(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/**
 * Config to save from an editor change: keeps every key the user set, and
 * drops default values that were not in the config before.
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
