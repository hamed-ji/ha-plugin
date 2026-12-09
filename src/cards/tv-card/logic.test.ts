import { describe, expect, it } from 'vitest';

import {
  FEATURE,
  badgeText,
  editorConfigFromForm,
  formatVolume,
  isInteractive,
  mediaText,
  parseFeatures,
  powerButton,
  progressFraction,
  tvState,
  validateConfig,
  volumeControls,
} from './logic';

describe('validateConfig', () => {
  it('requires an entity', () => {
    expect(() => validateConfig({ type: 'custom:tv-card' })).toThrow(
      'You need to define an entity',
    );
    expect(() => validateConfig({ entity: '' })).toThrow('You need to define an entity');
    expect(() => validateConfig({ entity: '   ' })).toThrow('You need to define an entity');
  });

  it('requires a media_player entity', () => {
    expect(() => validateConfig({ entity: 'light.tv' })).toThrow('Entity must be a media_player');
  });

  it('rejects wrong key types, naming the key', () => {
    expect(() => validateConfig({ entity: 42 })).toThrow('entity must be a string');
    expect(() => validateConfig({ entity: 'media_player.tv', name: 5 })).toThrow(
      'name must be a string',
    );
    expect(() => validateConfig({ entity: 'media_player.tv', show_media: 'yes' })).toThrow(
      'show_media must be a boolean',
    );
    expect(() => validateConfig({ entity: 'media_player.tv', show_volume: 1 })).toThrow(
      'show_volume must be a boolean',
    );
  });

  it('applies defaults', () => {
    const c = validateConfig({ type: 'custom:tv-card', entity: 'media_player.tv' });
    expect(c.show_media).toBe(true);
    expect(c.show_volume).toBe(true);
    expect(c.tap_action).toEqual({ action: 'more-info' });
    expect(c.name).toBeUndefined();
  });

  it('treats an empty name as unset and keeps explicit values', () => {
    const c = validateConfig({
      entity: 'media_player.tv',
      name: '',
      show_media: false,
      show_volume: false,
      tap_action: { action: 'none' },
    });
    expect('name' in c).toBe(false);
    expect(c.show_media).toBe(false);
    expect(c.show_volume).toBe(false);
    expect(c.tap_action).toEqual({ action: 'none' });
  });
});

describe('isInteractive', () => {
  it('is false only for action none', () => {
    expect(isInteractive({ action: 'none' })).toBe(false);
    expect(isInteractive({ action: 'more-info' })).toBe(true);
    expect(isInteractive(undefined)).toBe(true);
  });
});

describe('editorConfigFromForm', () => {
  it('does not write defaults the user did not set', () => {
    const out = editorConfigFromForm(
      { type: 'custom:tv-card', entity: 'media_player.tv' },
      {
        type: 'custom:tv-card',
        entity: 'media_player.tv',
        show_media: true,
        show_volume: true,
        tap_action: { action: 'more-info' },
      },
    );
    expect(out).toEqual({ type: 'custom:tv-card', entity: 'media_player.tv' });
  });

  it('writes changed keys and keeps keys already in the config', () => {
    const out = editorConfigFromForm(
      { entity: 'media_player.tv', show_volume: true },
      { entity: 'media_player.tv', show_media: false, show_volume: true, name: '' },
    );
    expect(out).toEqual({ entity: 'media_player.tv', show_media: false, show_volume: true });
  });
});

describe('tvState', () => {
  it.each([
    ['off', 'off'],
    ['standby', 'off'],
    ['OFF', 'off'],
    ['Standby', 'off'],
    ['unavailable', 'offline'],
    ['Unknown', 'offline'],
    ['playing', 'on'],
    ['paused', 'on'],
    ['buffering', 'on'],
    ['idle', 'on'],
    ['on', 'on'],
    ['ON', 'on'],
    ['something_custom', 'on'],
  ])('%s → %s', (state, expected) => {
    expect(tvState(state)).toBe(expected);
  });
});

describe('badgeText', () => {
  it('adds a warning sign when offline', () => {
    expect(badgeText('offline', 'Unavailable')).toBe('⚠️ Unavailable');
    expect(badgeText('on', 'Playing')).toBe('Playing');
    expect(badgeText('off', 'Off')).toBe('Off');
  });
});

describe('powerButton', () => {
  const both = FEATURE.TURN_ON | FEATURE.TURN_OFF;

  it('is hidden without power features', () => {
    expect(powerButton('on', 0).visible).toBe(false);
  });

  it('turns off when on and on when off', () => {
    expect(powerButton('on', both)).toEqual({
      visible: true,
      enabled: true,
      service: 'turn_off',
      label: 'Turn off',
    });
    expect(powerButton('off', both)).toEqual({
      visible: true,
      enabled: true,
      service: 'turn_on',
      label: 'Turn on',
    });
  });

  it('is disabled when the needed feature is missing', () => {
    expect(powerButton('on', FEATURE.TURN_ON).enabled).toBe(false);
    expect(powerButton('off', FEATURE.TURN_OFF).enabled).toBe(false);
  });

  it('stays enabled while offline when TURN_ON is supported', () => {
    expect(powerButton('offline', FEATURE.TURN_ON)).toMatchObject({
      enabled: true,
      service: 'turn_on',
    });
    expect(powerButton('offline', FEATURE.TURN_OFF).enabled).toBe(false);
  });
});

describe('volumeControls', () => {
  it('shows step buttons for VOLUME_STEP or VOLUME_SET', () => {
    expect(volumeControls(FEATURE.VOLUME_STEP, true)).toEqual({
      step: true,
      mute: false,
      row: true,
    });
    expect(volumeControls(FEATURE.VOLUME_SET, true).step).toBe(true);
  });

  it('shows the row for mute only', () => {
    expect(volumeControls(FEATURE.VOLUME_MUTE, true)).toEqual({
      step: false,
      mute: true,
      row: true,
    });
  });

  it('hides the row without volume features or with show_volume false', () => {
    expect(volumeControls(FEATURE.TURN_ON, true).row).toBe(false);
    expect(volumeControls(FEATURE.VOLUME_STEP | FEATURE.VOLUME_MUTE, false).row).toBe(false);
  });
});

describe('parseFeatures', () => {
  it('accepts positive integers only', () => {
    expect(parseFeatures(1412)).toBe(1412);
    expect(parseFeatures('12')).toBe(12);
    expect(parseFeatures(undefined)).toBe(0);
    expect(parseFeatures(-1)).toBe(0);
    expect(parseFeatures('abc')).toBe(0);
  });
});

describe('mediaText', () => {
  it('uses media_title first', () => {
    expect(
      mediaText({ media_title: 'Song', media_artist: 'Band', app_name: 'Spotify' }, 'On'),
    ).toEqual({ title: 'Song', subtitle: 'Band' });
  });

  it('falls back to app_name, then source, then the formatted state', () => {
    expect(mediaText({ app_name: 'Netflix', source: 'HDMI 1' }, 'On')).toEqual({
      title: 'Netflix',
    });
    expect(mediaText({ source: 'HDMI 1' }, 'On')).toEqual({ title: 'HDMI 1' });
    expect(mediaText({}, 'Idle')).toEqual({ title: 'Idle' });
    expect(mediaText({ media_title: '  ' }, 'Idle')).toEqual({ title: 'Idle' });
  });

  it('subtitle: artist, then series title, then app_name when not the title', () => {
    expect(mediaText({ media_title: 'Ep 1', media_series_title: 'Show' }, 'On').subtitle).toBe(
      'Show',
    );
    expect(mediaText({ media_title: 'Ep 1', app_name: 'Plex' }, 'On').subtitle).toBe('Plex');
    expect(
      mediaText({ media_title: 'Song', media_artist: 'Band', media_series_title: 'Show' }, 'On')
        .subtitle,
    ).toBe('Band');
  });
});

describe('formatVolume', () => {
  it('formats as a rounded percentage', () => {
    expect(formatVolume(0.25, false, 'Muted')).toBe('25%');
    expect(formatVolume(0.255, false, 'Muted')).toBe('26%');
    expect(formatVolume(0, false, 'Muted')).toBe('0%');
    expect(formatVolume(1, undefined, 'Muted')).toBe('100%');
  });

  it('shows - when volume_level is absent', () => {
    expect(formatVolume(undefined, false, 'Muted')).toBe('-');
    expect(formatVolume('0.5', false, 'Muted')).toBe('-');
  });

  it('shows the muted text while muted', () => {
    expect(formatVolume(0.4, true, 'Muted')).toBe('Muted');
    expect(formatVolume(undefined, true, 'Stumm')).toBe('Stumm');
  });
});

describe('progressFraction', () => {
  const updatedAt = '2026-01-01T00:00:00Z';
  const t0 = Date.parse(updatedAt);

  it('is undefined without duration or position', () => {
    expect(
      progressFraction({ position: 10, updatedAt, duration: undefined, playing: true, nowMs: t0 }),
    ).toBeUndefined();
    expect(
      progressFraction({ position: undefined, updatedAt, duration: 100, playing: true, nowMs: t0 }),
    ).toBeUndefined();
  });

  it('advances from media_position_updated_at while playing', () => {
    expect(
      progressFraction({
        position: 10,
        updatedAt,
        duration: 100,
        playing: true,
        nowMs: t0 + 15000,
      }),
    ).toBeCloseTo(0.25);
  });

  it('does not advance while paused', () => {
    expect(
      progressFraction({
        position: 10,
        updatedAt,
        duration: 100,
        playing: false,
        nowMs: t0 + 15000,
      }),
    ).toBeCloseTo(0.1);
  });

  it('is clamped to 0…duration', () => {
    expect(
      progressFraction({
        position: 90,
        updatedAt,
        duration: 100,
        playing: true,
        nowMs: t0 + 60000,
      }),
    ).toBe(1);
    expect(
      progressFraction({ position: -5, updatedAt, duration: 100, playing: false, nowMs: t0 }),
    ).toBe(0);
  });
});
