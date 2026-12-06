import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import {
  ICONS,
  ICON_NAMES,
  ariaLabel,
  cardState,
  editorConfigFromForm,
  iconLabel,
  isInteractive,
  stubEntity,
  validateConfig,
} from './logic';

describe('cardState', () => {
  it.each([
    ['on', 'active'],
    ['ON', 'active'],
    ['On', 'active'],
    ['off', 'disabled'],
    ['OFF', 'disabled'],
    ['unavailable', 'unavailable'],
    ['Unavailable', 'unavailable'],
    ['unknown', 'unavailable'],
    ['UNKNOWN', 'unavailable'],
    ['home', 'disabled'],
    ['', 'disabled'],
  ])('%j → %s', (state, expected) => {
    expect(cardState(state)).toBe(expected);
  });

  it('a missing entity is unavailable', () => {
    expect(cardState(undefined)).toBe('unavailable');
    expect(cardState(null)).toBe('unavailable');
  });
});

describe('validateConfig', () => {
  const base = { type: 'custom:boolean-status-card', entity: 'binary_sensor.x', icon: 'person' };

  it('applies defaults', () => {
    expect(validateConfig(base)).toEqual({
      ...base,
      animation: 'solid',
      tap_action: { action: 'more-info' },
    });
  });

  it('keeps animation and tap_action', () => {
    const c = validateConfig({ ...base, animation: 'vibrate', tap_action: { action: 'none' } });
    expect(c.animation).toBe('vibrate');
    expect(c.tap_action).toEqual({ action: 'none' });
  });

  it('accepts entities from any domain', () => {
    expect(validateConfig({ ...base, entity: 'switch.x' }).entity).toBe('switch.x');
  });

  it('throws when entity is missing', () => {
    expect(() => validateConfig({ ...base, entity: undefined })).toThrow(
      'You need to define an entity',
    );
    expect(() => validateConfig({ ...base, entity: '' })).toThrow('You need to define an entity');
    expect(() => validateConfig(undefined)).toThrow('You need to define an entity');
  });

  it('throws when icon is missing or unknown', () => {
    const msg = 'icon must be one of: person, pet, ringing, vehicle';
    expect(() => validateConfig({ ...base, icon: undefined })).toThrow(msg);
    expect(() => validateConfig({ ...base, icon: 'cat' })).toThrow(msg);
    expect(() => validateConfig({ ...base, icon: 'toString' })).toThrow(msg);
  });

  it('throws on an invalid animation', () => {
    expect(() => validateConfig({ ...base, animation: 'spin' })).toThrow(
      'animation must be one of: solid, blink, vibrate',
    );
  });
});

describe('icons', () => {
  it('match the SVG files in icons/', () => {
    const dir = fileURLToPath(new URL('./icons/', import.meta.url));
    const files = readdirSync(dir)
      .filter((f) => f.endsWith('.svg'))
      .map((f) => f.slice(0, -4))
      .sort();
    expect([...ICON_NAMES].sort()).toEqual(files);
  });

  it('have their default labels', () => {
    expect(iconLabel('person')).toBe('Person detected');
    expect(iconLabel('pet')).toBe('Pet detected');
    expect(iconLabel('ringing')).toBe('Ringing');
    expect(iconLabel('vehicle')).toBe('Vehicle detected');
  });

  it('are hidden from screen readers', () => {
    for (const { svg } of Object.values(ICONS)) {
      const root = svg.match(/<svg\b[^>]*>/)![0];
      expect(root).toContain('aria-hidden="true"');
      expect(root).not.toContain('aria-label');
      expect(root).not.toContain('role=');
    }
  });
});

describe('ariaLabel', () => {
  it('names the icon and the state', () => {
    expect(ariaLabel('person', 'active')).toBe('Person detected: active');
    expect(ariaLabel('person', 'disabled')).toBe('Person detected: inactive');
    expect(ariaLabel('ringing', 'unavailable')).toBe('Ringing: unavailable');
  });
});

describe('isInteractive', () => {
  it('is interactive unless tap_action is none or the entity is missing', () => {
    expect(isInteractive({ action: 'more-info' }, true)).toBe(true);
    expect(isInteractive(undefined, true)).toBe(true);
    expect(isInteractive({ action: 'none' }, true)).toBe(false);
    expect(isInteractive({ action: 'more-info' }, false)).toBe(false);
  });
});

describe('stubEntity', () => {
  it('prefers binary_sensor, then input_boolean, then empty', () => {
    expect(stubEntity(['light.a', 'input_boolean.b', 'binary_sensor.c'])).toBe('binary_sensor.c');
    expect(stubEntity(['light.a', 'input_boolean.b'])).toBe('input_boolean.b');
    expect(stubEntity(['light.a'])).toBe('');
  });
});

describe('editorConfigFromForm', () => {
  it('drops defaults the user did not set', () => {
    const prev = { type: 't', entity: 'binary_sensor.a', icon: 'pet' };
    const out = editorConfigFromForm(prev, {
      ...prev,
      animation: 'solid',
      tap_action: { action: 'more-info' },
    });
    expect(out).toEqual(prev);
  });

  it('keeps defaults that were already in the config, and changed values', () => {
    const prev = { type: 't', entity: 'binary_sensor.a', icon: 'pet', animation: 'solid' };
    const out = editorConfigFromForm(prev, { ...prev, tap_action: { action: 'none' } });
    expect(out).toEqual({ ...prev, tap_action: { action: 'none' } });
  });
});
