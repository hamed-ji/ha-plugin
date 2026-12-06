import { describe, expect, it } from 'vitest';

import {
  NO_REMAINING_TIME,
  OFFLINE_BADGE_TEXT,
  badgeText,
  ROTATING_STATES,
  editorConfigFromForm,
  formatRemaining,
  isInteractive,
  isRotatingState,
  machineState,
  parseRemaining,
  remainingSeconds,
  unitToSeconds,
  validateConfig,
} from './logic';

describe('validateConfig', () => {
  const base = { type: 'custom:washing-machine-card', entity: 'sensor.washer' };

  it('applies the default tap_action for a minimal config', () => {
    expect(validateConfig(base)).toEqual({
      type: 'custom:washing-machine-card',
      entity: 'sensor.washer',
      tap_action: { action: 'more-info' },
    });
  });

  it('keeps optional keys and a custom tap_action', () => {
    const c = validateConfig({
      ...base,
      remaining_time_entity: 'sensor.washer_time',
      name: 'Washer',
      tap_action: { action: 'none' },
    });
    expect(c).toMatchObject({
      remaining_time_entity: 'sensor.washer_time',
      name: 'Washer',
      tap_action: { action: 'none' },
    });
  });

  it('drops empty optional strings', () => {
    const c = validateConfig({ ...base, remaining_time_entity: '', name: '' });
    expect(c).not.toHaveProperty('remaining_time_entity');
    expect(c).not.toHaveProperty('name');
  });

  it.each([undefined, null, '', '   '])('throws for a missing entity (%j)', (entity) => {
    expect(() => validateConfig({ type: 'x', entity })).toThrow('You need to define an entity');
  });

  it.each([
    ['entity', 42],
    ['entity', ['sensor.a']],
    ['remaining_time_entity', 5],
    ['remaining_time_entity', { id: 'x' }],
    ['name', 1],
    ['name', true],
  ])('throws a clear error for a non-string %s', (key, value) => {
    expect(() => validateConfig({ ...base, [key]: value })).toThrow(`${key} must be a string`);
  });

  it('throws for a missing config', () => {
    expect(() => validateConfig(undefined)).toThrow('Invalid configuration');
  });
});

describe('isInteractive', () => {
  it('is false only for action none', () => {
    expect(isInteractive({ action: 'more-info' })).toBe(true);
    expect(isInteractive({ action: 'toggle' })).toBe(true);
    expect(isInteractive({ action: 'none' })).toBe(false);
    expect(isInteractive(undefined)).toBe(true);
  });
});

describe('machineState', () => {
  it.each([
    ['off', 'off'],
    ['OFF', 'off'],
    ['Off', 'off'],
    ['unavailable', 'offline'],
    ['Unavailable', 'offline'],
    ['unknown', 'offline'],
    ['UNKNOWN', 'offline'],
    ['on', 'on'],
    ['running', 'on'],
    ['idle', 'on'],
    ['finished', 'on'],
    ['42', 'on'],
  ])('%s → %s', (state, expected) => {
    expect(machineState(state)).toBe(expected);
  });
});

describe('machineState with integration-specific off values', () => {
  it.each(['power_off', 'POWER_OFF', 'poweroff', 'Power Off'])('maps raw %s to off', (state) => {
    expect(machineState(state)).toBe('off');
  });

  it('maps any raw state that HA displays as "Off" to off', () => {
    expect(machineState('stopped_state', 'Off')).toBe('off');
    expect(machineState('standby', ' off ')).toBe('off');
  });

  it('keeps on when the displayed state is not Off', () => {
    expect(machineState('running', 'Running')).toBe('on');
  });

  it('prefers offline over a displayed "Off"', () => {
    expect(machineState('unavailable', 'Off')).toBe('offline');
  });
});

describe('badgeText', () => {
  it('shows the formatted entity state when on or off', () => {
    expect(badgeText('on', 'Spinning')).toBe('Spinning');
    expect(badgeText('on', 'Rinse')).toBe('Rinse');
    expect(badgeText('off', 'Off')).toBe('Off');
  });

  it.each(['unavailable', 'Unavailable', 'unknown', 'UNKNOWN'])(
    'shows "⚠️ offline" for %s',
    (state) => {
      expect(badgeText(machineState(state), state)).toBe(OFFLINE_BADGE_TEXT);
      expect(OFFLINE_BADGE_TEXT).toBe('⚠️ offline');
    },
  );
});

describe('isRotatingState', () => {
  it.each([...ROTATING_STATES])('rotates for %s', (state) => {
    expect(isRotatingState(state)).toBe(true);
    expect(isRotatingState(state.toUpperCase())).toBe(true);
  });

  it('matches case-insensitively', () => {
    expect(isRotatingState('Spinning')).toBe(true);
    expect(isRotatingState('RiNsE')).toBe(true);
  });

  it.each(['off', 'idle', 'paused', 'finished', 'unavailable', 'unknown', '', 'spin_dry'])(
    'does not rotate for %j',
    (state) => {
      expect(isRotatingState(state)).toBe(false);
    },
  );

  it('does not rotate for a missing state', () => {
    expect(isRotatingState(undefined)).toBe(false);
  });
});

describe('remaining time parsing', () => {
  it('converts units to seconds', () => {
    expect(unitToSeconds('s')).toBe(1);
    expect(unitToSeconds('min')).toBe(60);
    expect(unitToSeconds('h')).toBe(3600);
    expect(unitToSeconds(undefined)).toBe(60);
    expect(unitToSeconds('')).toBe(60);
    expect(unitToSeconds('d')).toBeNull();
  });

  it.each([
    ['2700', 's', 2700],
    ['45', 'min', 2700],
    ['45', undefined, 2700],
    ['0.75', 'h', 2700],
    ['1.1', 'h', 3960],
    ['65', 'min', 3900],
    ['0', 'min', 0],
    ['-5', 'min', -300],
  ])('%s %s → %s s', (state, unit, seconds) => {
    expect(parseRemaining({ state, unit })).toEqual({ kind: 'duration', seconds });
  });

  it.each(['unavailable', 'unknown', 'Unavailable', 'abc', '', '1:30', '12min'])(
    '%j has no value',
    (state) => {
      expect(parseRemaining({ state, unit: 'min' })).toEqual({ kind: 'none' });
    },
  );

  it('has no value for an unsupported unit or a missing reading', () => {
    expect(parseRemaining({ state: '3', unit: 'd' })).toEqual({ kind: 'none' });
    expect(parseRemaining(undefined)).toEqual({ kind: 'none' });
  });

  it('parses a timestamp finish time', () => {
    const iso = '2026-12-05T12:45:00+00:00';
    expect(parseRemaining({ state: iso, deviceClass: 'timestamp' })).toEqual({
      kind: 'timestamp',
      finishMs: Date.parse(iso),
    });
  });

  it.each(['unavailable', 'unknown', 'not a date'])('timestamp %j has no value', (state) => {
    expect(parseRemaining({ state, deviceClass: 'timestamp' })).toEqual({ kind: 'none' });
  });

  it('counts a timestamp down from now', () => {
    const now = Date.parse('2026-12-05T12:00:00Z');
    const source = parseRemaining({ state: '2026-12-05T12:45:00Z', deviceClass: 'timestamp' });
    expect(remainingSeconds(source, now)).toBe(2700);
    expect(remainingSeconds(source, now + 1000)).toBe(2699);
    expect(formatRemaining(remainingSeconds(source, now + 1000))).toBe('0:45');
    expect(formatRemaining(remainingSeconds(source, now + 60_000))).toBe('0:44');
    expect(formatRemaining(remainingSeconds(source, now + 2700_000))).toBe('0:00');
    expect(formatRemaining(remainingSeconds(source, now + 3000_000))).toBe('0:00');
  });

  it('returns null seconds when there is no value', () => {
    expect(remainingSeconds({ kind: 'none' }, 0)).toBeNull();
  });
});

describe('formatRemaining', () => {
  it.each([
    [2700, '0:45'],
    [3900, '1:05'],
    [60, '0:01'],
    [1, '0:01'],
    [59, '0:01'],
    [61, '0:02'],
    [2640.5, '0:45'],
    [3599, '1:00'],
    [3600, '1:00'],
    [3601, '1:01'],
    [36000, '10:00'],
    [0, '0:00'],
    [-1, '0:00'],
    [-3600, '0:00'],
  ])('%s s → %s', (seconds, expected) => {
    expect(formatRemaining(seconds)).toBe(expected);
  });

  it('shows -:-- without a value', () => {
    expect(formatRemaining(null)).toBe(NO_REMAINING_TIME);
    expect(NO_REMAINING_TIME).toBe('-:--');
  });

  it('rounds unit conversions up to whole minutes', () => {
    const fmt = (state: string, unit?: string) =>
      formatRemaining(remainingSeconds(parseRemaining({ state, unit }), 0));
    expect(fmt('44.2')).toBe('0:45');
    expect(fmt('2650', 's')).toBe('0:45');
    expect(fmt('1.1', 'h')).toBe('1:06');
    expect(fmt('0', 'min')).toBe('0:00');
    expect(fmt('-2', 'min')).toBe('0:00');
  });
});

describe('editorConfigFromForm', () => {
  it('drops a default tap_action that was not in the config', () => {
    expect(
      editorConfigFromForm(
        { type: 't', entity: 'sensor.a' },
        { type: 't', entity: 'sensor.a', tap_action: { action: 'more-info' } },
      ),
    ).toEqual({ type: 't', entity: 'sensor.a' });
  });

  it('keeps a default tap_action that was already in the config', () => {
    const prev = { type: 't', entity: 'sensor.a', tap_action: { action: 'more-info' } };
    expect(editorConfigFromForm(prev, { ...prev })).toEqual(prev);
  });

  it('keeps changed values and drops emptied ones', () => {
    expect(
      editorConfigFromForm(
        { type: 't', entity: 'sensor.a', name: 'Old' },
        { type: 't', entity: 'sensor.a', name: '', tap_action: { action: 'none' } },
      ),
    ).toEqual({ type: 't', entity: 'sensor.a', tap_action: { action: 'none' } });
  });
});
