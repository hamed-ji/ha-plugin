import { describe, expect, it } from 'vitest';
import type { FrontendLocaleData } from 'custom-card-helpers';

import {
  computeLayout,
  editorConfigFromForm,
  fillPercent,
  formatPercent,
  formatPower,
  isInteractive,
  levelBand,
  parseLevel,
  powerAriaText,
  powerAriaValueNow,
  powerFillFraction,
  powerLabel,
  powerWarnings,
  resolveNumberLocale,
  resolvePower,
  roundNetWatts,
  unitToWattsFactor,
  validateConfig,
  type NumberLocale,
} from './logic';

const EN: NumberLocale = { locale: 'en', useGrouping: true };
const DE: NumberLocale = { locale: 'de', useGrouping: true };
const NBSP = new RegExp('[\u00a0\u202f]', 'g');
const plain = (s: string) => s.replace(NBSP, ' ');

const locale = (number_format: string, language = 'de') =>
  ({ language, number_format, time_format: 'language' }) as unknown as FrontendLocaleData;

describe('validateConfig', () => {
  const base = { type: 'custom:battery-card', entity: 'sensor.battery' };

  it('applies defaults for a minimal config', () => {
    const c = validateConfig(base);
    expect(c).toMatchObject({
      entity: 'sensor.battery',
      show_name: true,
      show_percentage: true,
      low_threshold: 20,
      high_threshold: 50,
      tap_action: { action: 'more-info' },
    });
    expect(c.max_power).toBeUndefined();
    expect(c.name).toBeUndefined();
  });

  it('requires an entity', () => {
    expect(() => validateConfig({ type: 'x' })).toThrow('You need to define an entity');
    expect(() => validateConfig({ type: 'x', entity: '' })).toThrow('You need to define an entity');
    expect(() => validateConfig(undefined)).toThrow('Invalid configuration');
  });

  it.each([-1, 51, 20.5, '20'])('rejects low_threshold %s', (v) => {
    expect(() => validateConfig({ ...base, low_threshold: v })).toThrow(
      'low_threshold must be an integer between 0 and 50',
    );
  });

  it.each([49, 101, 60.5])('rejects high_threshold %s', (v) => {
    expect(() => validateConfig({ ...base, high_threshold: v })).toThrow(
      'high_threshold must be an integer between 50 and 100',
    );
  });

  it('accepts threshold boundaries', () => {
    expect(validateConfig({ ...base, low_threshold: 0, high_threshold: 100 })).toMatchObject({
      low_threshold: 0,
      high_threshold: 100,
    });
    expect(validateConfig({ ...base, low_threshold: 49, high_threshold: 50 }).low_threshold).toBe(
      49,
    );
  });

  it('rejects low_threshold >= high_threshold', () => {
    expect(() => validateConfig({ ...base, low_threshold: 50, high_threshold: 50 })).toThrow(
      'low_threshold must be less than high_threshold',
    );
  });

  it('requires max_power with a power entity', () => {
    expect(() => validateConfig({ ...base, charging_entity: 'sensor.c' })).toThrow(
      'max_power is required when a power entity is set',
    );
    expect(() => validateConfig({ ...base, discharging_entity: 'sensor.d' })).toThrow(
      'max_power is required when a power entity is set',
    );
  });

  it.each([0, -5, '5000', Infinity, NaN])('rejects max_power %s', (v) => {
    expect(() => validateConfig({ ...base, charging_entity: 'sensor.c', max_power: v })).toThrow(
      'max_power must be a positive number',
    );
  });

  it('accepts decimal max_power', () => {
    expect(
      validateConfig({ ...base, discharging_entity: 'sensor.d', max_power: 2500.5 }).max_power,
    ).toBe(2500.5);
  });

  it('ignores max_power without a power entity', () => {
    expect(validateConfig({ ...base, max_power: 5000 }).max_power).toBeUndefined();
    expect(validateConfig({ ...base, max_power: -1 }).max_power).toBeUndefined();
  });

  it('treats an empty name as unset', () => {
    expect(validateConfig({ ...base, name: '' }).name).toBeUndefined();
    expect(validateConfig({ ...base, name: 'Home' }).name).toBe('Home');
  });
});

describe('isInteractive', () => {
  it('is false only for action none', () => {
    expect(isInteractive({ action: 'none' })).toBe(false);
    expect(isInteractive({ action: 'more-info' })).toBe(true);
    expect(isInteractive({ action: 'perform-action' })).toBe(true);
    expect(isInteractive(undefined)).toBe(true);
  });
});

describe('parseLevel', () => {
  it('rounds half-up and clamps', () => {
    expect(parseLevel('50')).toEqual({ status: 'ok', level: 50 });
    expect(parseLevel('19.6')).toEqual({ status: 'ok', level: 20 });
    expect(parseLevel('19.5')).toEqual({ status: 'ok', level: 20 });
    expect(parseLevel('0.4')).toEqual({ status: 'ok', level: 0 });
    expect(parseLevel('-12')).toEqual({ status: 'ok', level: 0 });
    expect(parseLevel('-0.4')).toEqual({ status: 'ok', level: 0 });
    expect(parseLevel('140')).toEqual({ status: 'ok', level: 100 });
  });

  it('handles unavailable / unknown / non-numeric', () => {
    expect(parseLevel('unavailable')).toEqual({ status: 'unavailable' });
    expect(parseLevel('unknown')).toEqual({ status: 'unknown' });
    expect(parseLevel('abc')).toEqual({ status: 'unknown' });
    expect(parseLevel('')).toEqual({ status: 'unknown' });
    expect(parseLevel('12abc')).toEqual({ status: 'unknown' });
    expect(parseLevel(undefined)).toEqual({ status: 'unknown' });
  });
});

describe('levelBand', () => {
  it.each([
    [19, 'low'],
    [20, 'medium'],
    [49, 'medium'],
    [50, 'high'],
    [0, 'low'],
    [100, 'high'],
  ])('level %i with defaults is %s', (level, band) => {
    expect(levelBand(level, 20, 50)).toBe(band);
  });

  it('uses the rounded level (19.6 → medium)', () => {
    const r = parseLevel('19.6');
    expect(r.status === 'ok' && levelBand(r.level, 20, 50)).toBe('medium');
  });
});

describe('fillPercent', () => {
  it('uses the rounded level', () => {
    expect(fillPercent(parseLevel('0'))).toBe(0);
    expect(fillPercent(parseLevel('0.4'))).toBe(0);
    expect(fillPercent(parseLevel('1'))).toBe(1);
    expect(fillPercent(parseLevel('50'))).toBe(50);
    expect(fillPercent(parseLevel('100'))).toBe(100);
    expect(fillPercent(parseLevel('unavailable'))).toBe(0);
  });
});

describe('unitToWattsFactor', () => {
  it('accepts W, kW and no unit case-insensitively', () => {
    for (const u of ['W', 'w', ' W ']) expect(unitToWattsFactor(u)).toBe(1);
    for (const u of ['kW', 'KW', 'kw', 'Kw ']) expect(unitToWattsFactor(u)).toBe(1000);
    expect(unitToWattsFactor(undefined)).toBe(1);
    expect(unitToWattsFactor('')).toBe(1);
  });

  it('rejects other units', () => {
    for (const u of ['MW', 'A', 'Wh', 'kWh']) expect(unitToWattsFactor(u)).toBeNull();
  });
});

describe('roundNetWatts', () => {
  it('rounds half away from zero', () => {
    expect(roundNetWatts(0.5)).toBe(1);
    expect(roundNetWatts(-0.5)).toBe(-1);
    expect(roundNetWatts(0.49)).toBe(0);
    expect(Object.is(roundNetWatts(-0.4), 0)).toBe(true);
    expect(roundNetWatts(-2.5)).toBe(-3);
  });
});

describe('resolvePower', () => {
  const w = (state: string, unit?: string) => ({ state, unit });

  it('computes charging − discharging', () => {
    expect(resolvePower(w('800'), w('300'))).toEqual({
      status: 'ok',
      direction: 'charging',
      watts: 500,
    });
    expect(resolvePower(w('300'), w('800'))).toEqual({
      status: 'ok',
      direction: 'discharging',
      watts: -500,
    });
  });

  it('works with only one sensor', () => {
    expect(resolvePower(w('1200'), undefined)).toMatchObject({
      direction: 'charging',
      watts: 1200,
    });
    expect(resolvePower(undefined, w('1.2', 'kW'))).toMatchObject({
      direction: 'discharging',
      watts: -1200,
    });
  });

  it('is idle when the rounded net is 0 W', () => {
    expect(resolvePower(w('100.2'), w('100'))).toEqual({
      status: 'ok',
      direction: 'idle',
      watts: 0,
    });
    expect(resolvePower(w('0'), undefined)).toMatchObject({ direction: 'idle' });
  });

  it('rounds ±0.5 W to ±1 W', () => {
    expect(resolvePower(w('0.5'), undefined)).toMatchObject({ direction: 'charging', watts: 1 });
    expect(resolvePower(undefined, w('0.5'))).toMatchObject({
      direction: 'discharging',
      watts: -1,
    });
  });

  it('converts kW and treats no unit as W', () => {
    expect(resolvePower(w('1.5', 'KW'), w('200'))).toMatchObject({ watts: 1300 });
    expect(resolvePower(w('0.0005', 'kw'), undefined)).toMatchObject({ watts: 1 });
  });

  it('treats negative values as 0', () => {
    expect(resolvePower(w('-500'), w('200'))).toMatchObject({ watts: -200 });
  });

  it('treats one unavailable sensor as 0', () => {
    expect(resolvePower(w('unavailable'), w('300'))).toMatchObject({
      direction: 'discharging',
      watts: -300,
    });
    expect(resolvePower(w('400'), w('unknown'))).toMatchObject({ watts: 400 });
  });

  it('is unavailable when every configured sensor is non-numeric', () => {
    expect(resolvePower(w('unavailable'), w('unknown'))).toEqual({ status: 'unavailable' });
    expect(resolvePower(w('abc'), undefined)).toEqual({ status: 'unavailable' });
    expect(resolvePower(undefined, w(undefined as unknown as string))).toEqual({
      status: 'unavailable',
    });
  });
});

describe('powerFillFraction', () => {
  const p = (watts: number) =>
    ({ status: 'ok', direction: watts > 0 ? 'charging' : 'discharging', watts }) as const;

  it('scales with max_power and clamps at 1', () => {
    expect(powerFillFraction(p(-2500), 5000)).toBe(0.5);
    expect(powerFillFraction(p(1000), 2000)).toBe(0.5);
    expect(powerFillFraction(p(9000), 5000)).toBe(1);
    expect(powerFillFraction({ status: 'ok', direction: 'idle', watts: 0 }, 5000)).toBe(0);
    expect(powerFillFraction({ status: 'unavailable' }, 5000)).toBe(0);
  });
});

describe('formatPower', () => {
  it.each([
    [0, '0 W'],
    [850, '850 W'],
    [999, '999 W'],
    [1000, '1.0 kW'],
    [1049, '1.0 kW'],
    [1050, '1.1 kW'],
    [1150, '1.2 kW'],
    [1250, '1.3 kW'],
    [5000, '5.0 kW'],
    [-1200, '1.2 kW'],
    [50000, '50.0 kW'],
    [12345678, '12,345.7 kW'],
  ])('%d W → %s (en)', (watts, expected) => {
    expect(formatPower(watts, EN)).toBe(expected);
  });

  it('rounds to whole watts before picking the unit', () => {
    expect(formatPower(999.6, EN)).toBe('1.0 kW');
    expect(formatPower(999.4, EN)).toBe('999 W');
  });

  it('uses the locale decimal separator', () => {
    expect(formatPower(1150, DE)).toBe('1,2 kW');
    expect(formatPower(850, DE)).toBe('850 W');
    expect(formatPower(12345678, DE)).toBe('12.345,7 kW');
  });

  it('respects number_format none (no grouping, en digits)', () => {
    const none = resolveNumberLocale(locale('none'));
    expect(formatPower(1150, none)).toBe('1.2 kW');
    expect(formatPower(12345678, none)).toBe('12345.7 kW');
  });
});

describe('formatPercent', () => {
  it('uses each locale percent format', () => {
    expect(formatPercent(50, EN)).toBe('50%');
    expect(plain(formatPercent(50, DE))).toBe('50 %');
    expect(formatPercent(100, EN)).toBe('100%');
    expect(formatPercent(0, EN)).toBe('0%');
    expect(formatPercent(29, EN)).toBe('29%');
  });
});

describe('resolveNumberLocale', () => {
  it('maps HA number formats', () => {
    expect(resolveNumberLocale(undefined)).toEqual({ locale: 'en', useGrouping: true });
    expect(resolveNumberLocale(locale('none'))).toEqual({ locale: 'en', useGrouping: false });
    expect(resolveNumberLocale(locale('language', 'de')).locale).toBe('de');
    expect(resolveNumberLocale(locale('comma_decimal', 'de')).locale).toEqual(['en-US', 'en']);
    expect(resolveNumberLocale(locale('decimal_comma', 'en')).locale).toEqual(['de', 'es', 'it']);
  });

  it('formats with decimal_comma from an English UI', () => {
    const nl = resolveNumberLocale(locale('decimal_comma', 'en'));
    expect(formatPower(1150, nl)).toBe('1,2 kW');
  });
});

describe('power labels and ARIA', () => {
  const charging = resolvePower({ state: '800' }, undefined);
  const discharging = resolvePower(undefined, { state: '1.2', unit: 'kW' });
  const idle = resolvePower({ state: '0' }, undefined);
  const unavailable = resolvePower({ state: 'unavailable' }, undefined);

  it('visible label', () => {
    expect(powerLabel(charging, EN)).toBe('800 W');
    expect(powerLabel(discharging, EN)).toBe('1.2 kW');
    expect(powerLabel(idle, EN)).toBe('0 W');
    expect(powerLabel(unavailable, EN)).toBe('—');
  });

  it('aria text', () => {
    expect(powerAriaText(charging, EN)).toBe('Charging 800 W');
    expect(powerAriaText(discharging, EN)).toBe('Discharging 1.2 kW');
    expect(powerAriaText(idle, EN)).toBe('Idle');
    expect(powerAriaText(unavailable, EN)).toBe('Power unavailable');
  });

  it('aria-valuenow is clamped and omitted when unavailable', () => {
    expect(powerAriaValueNow(discharging, 5000)).toBe(-1200);
    expect(powerAriaValueNow(resolvePower({ state: '9000' }, undefined), 5000)).toBe(5000);
    expect(powerAriaValueNow(resolvePower(undefined, { state: '9000' }), 5000)).toBe(-5000);
    expect(powerAriaValueNow(unavailable, 5000)).toBeUndefined();
  });
});

describe('powerWarnings', () => {
  it('stacks in config order, not-available before unsupported unit', () => {
    expect(
      powerWarnings([
        { entityId: 'sensor.c', exists: true, unit: 'A' },
        { entityId: 'sensor.d', exists: false },
      ]),
    ).toEqual([
      "Unsupported unit 'A' for sensor.c (use W or kW)",
      'Entity not available: sensor.d',
    ]);
  });

  it('accepts W, kW and no unit', () => {
    expect(
      powerWarnings([
        { entityId: 'sensor.c', exists: true, unit: 'kW' },
        { entityId: 'sensor.d', exists: true },
      ]),
    ).toEqual([]);
  });

  it('flags MW', () => {
    expect(powerWarnings([{ entityId: 'sensor.c', exists: true, unit: 'MW' }])).toEqual([
      "Unsupported unit 'MW' for sensor.c (use W or kW)",
    ]);
  });
});

describe('computeLayout', () => {
  const base = {
    width: 400,
    height: Infinity,
    labelWidth: 0,
    showTitle: true,
    showPercentLabel: false,
    showBar: false,
    warningsHeight: 0,
  };

  it('keeps a 3:1 body that fills the width', () => {
    const l = computeLayout({ ...base, width: 250 });
    expect(l.bodyWidth).toBe(l.bodyHeight * 3);
    expect(l.bodyWidth + 4 + l.capWidth).toBeLessThanOrEqual(250);
    expect(l.bodyHeight).toBe(80);
  });

  it('caps the body at 120px in masonry', () => {
    expect(computeLayout({ ...base, width: 1000 }).bodyHeight).toBe(120);
  });

  it('reserves the label column, capped at 40% of the width', () => {
    const l = computeLayout({ ...base, width: 300, labelWidth: 50 });
    expect(l.labelWidth).toBe(50);
    expect(l.bodyWidth + 4 + l.capWidth + 8 + 50).toBeLessThanOrEqual(300);
    expect(computeLayout({ ...base, width: 300, labelWidth: 500 }).labelWidth).toBe(120);
  });

  it('moves labels below under 200px', () => {
    const l = computeLayout({ ...base, width: 199, labelWidth: 50 });
    expect(l.narrow).toBe(true);
    expect(l.labelWidth).toBe(0);
    expect(l.bodyWidth + 4 + l.capWidth).toBeLessThanOrEqual(199);
    expect(computeLayout({ ...base, width: 200 }).narrow).toBe(false);
  });

  it('shrinks to fit the height in sections view, hiding the title first', () => {
    const l = computeLayout({ ...base, height: 100, showBar: true });
    expect(l.showTitle).toBe(true);
    expect(l.bodyHeight).toBe(100 - 32 - 28);
    const tight = computeLayout({ ...base, height: 40, showBar: true });
    expect(tight.showTitle).toBe(false);
    expect(tight.bodyHeight).toBe(16);
  });

  it('hides the power label below the bar after the title', () => {
    const l = computeLayout({ ...base, width: 180, height: 44, showBar: true });
    expect(l.showTitle).toBe(false);
    expect(l.showPowerBelow).toBe(false);
    expect(l.bodyHeight).toBe(16);
  });
});

describe('editorConfigFromForm', () => {
  it('drops defaults that were not in the config', () => {
    const prev = { type: 'custom:battery-card', entity: 'sensor.b' };
    const form = {
      ...prev,
      show_name: true,
      show_percentage: true,
      low_threshold: 20,
      high_threshold: 50,
      tap_action: { action: 'more-info' },
      name: 'Home',
    };
    expect(editorConfigFromForm(prev, form)).toEqual({ ...prev, name: 'Home' });
  });

  it('keeps changed and previously set keys', () => {
    const prev = { type: 't', entity: 'sensor.b', low_threshold: 20 };
    const form = { ...prev, show_name: false, high_threshold: 50 };
    expect(editorConfigFromForm(prev, form)).toEqual({
      type: 't',
      entity: 'sensor.b',
      low_threshold: 20,
      show_name: false,
    });
  });

  it('drops cleared values', () => {
    const prev = { type: 't', entity: 'sensor.b', name: 'x', charging_entity: 'sensor.c' };
    expect(editorConfigFromForm(prev, { ...prev, name: '', charging_entity: undefined })).toEqual({
      type: 't',
      entity: 'sensor.b',
    });
  });
});
