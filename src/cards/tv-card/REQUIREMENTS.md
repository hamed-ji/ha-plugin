# TV Card — Requirements

> Card type: `custom:tv-card`
> Folder: `src/cards/tv-card/`

## 1. Purpose

A Home Assistant card that controls a single TV (a `media_player` entity):
- Name
- Status badge (the entity's state, or *⚠️ offline*)
- Power button (on / off)
- Media player area: what is playing (title, artist / app, artwork) and playback controls (previous, play/pause, next)
- Volume down / up buttons (and mute)

No mockup yet: add one to `ui-design/` before implementation (see §11).

## 2. Entities

| Role | Required | Accepted domains | Notes |
|------|----------|------------------|-------|
| `entity` | Yes | `media_player` | The TV. Provides state, media info, volume and the services the buttons call. |

Each control is shown only when the entity supports it, read from the `supported_features` bitmask (`MediaPlayerEntityFeature`):

| Control | Feature flag(s) | Service called |
|---------|-----------------|----------------|
| Power | `TURN_ON` (128) and/or `TURN_OFF` (256) | `media_player.turn_on` when *off*, `media_player.turn_off` otherwise |
| Previous | `PREVIOUS_TRACK` (16) | `media_player.media_previous_track` |
| Play / pause | `PLAY` (16384) or `PAUSE` (1) | `media_player.media_play_pause` |
| Next | `NEXT_TRACK` (32) | `media_player.media_next_track` |
| Volume down / up | `VOLUME_STEP` (1024) or `VOLUME_SET` (4) | `media_player.volume_down` / `media_player.volume_up` |
| Mute | `VOLUME_MUTE` (8) | `media_player.volume_mute` with `is_volume_muted` toggled |

If the entity supports only `TURN_ON` and is *on*, the power button is shown disabled (and vice versa for `TURN_OFF` while *off*).

## 3. Configuration (YAML)

| Key | Type | Default | Range | Description |
|-----|------|---------|-------|-------------|
| `entity` | string (entity id) | — (required) | `media_player.*` | The TV |
| `name` | string | entity friendly name, then entity id | | Title shown on the card |
| `show_media` | boolean | `true` | | Show the media player area (info + playback controls) |
| `show_volume` | boolean | `true` | | Show the volume row |
| `tap_action` | action | `more-info` | | Standard HA action config, run when tapping the card body (not the buttons) |

Validation (`setConfig` throws a clear error):
- `entity` missing → `"You need to define an entity"`
- `entity` not in the `media_player` domain → `"Entity must be a media_player"`
- `entity` or `name` present but not a string, or `show_media` / `show_volume` present but not a boolean → error naming the key

An `entity` that doesn't exist in `hass.states` does not throw: the card shows an "Entity not available" warning instead (see §4).

## 4. Display

**State mapping** (the state of `entity`, compared case-insensitively):

| State of `entity` | Card state |
|-------------------|------------|
| `off`, `standby` | *off* |
| `unavailable` / `unknown` | *offline* |
| `playing`, `paused`, `buffering`, `idle`, `on` | *on* |

**Header:** name on the left, power button on the right.

**Status badge:** uses the shared `.chip` + `.dot` pattern, with `--hap-chip-color` set by card state. Text is `hass.formatEntityState(stateObj)` (e.g. "Playing", "Paused", "Off"):
- *on*: `--hap-on`
- *off*: `--hap-off`
- *offline*: the fixed text "⚠️ offline" in `--hap-unavailable`

**Power button:** `mdi:power` icon button. Coloured `--hap-on` when *on*, `--hap-off` when *off*. Disabled when *offline* or when the needed feature is not supported (§2). `aria-label` "Turn on" / "Turn off".

**Media player area** (hidden when `show_media: false`):
- Artwork: `entity_picture` (via `hass.hassUrl()`), square, rounded with the shared radius token. When there is no artwork, a `mdi:television` placeholder icon on `--hap-track`.
- Title: `media_title`; if absent, `app_name`; if absent, `source`; if absent, the formatted state.
- Subtitle: `media_artist` or `media_series_title`, then `app_name` if not already used as the title. Hidden when empty.
- Long text is truncated with an ellipsis on one line each.
- Playback row: previous, play/pause, next. Play/pause shows `mdi:pause` while `playing` / `buffering`, otherwise `mdi:play`. Each button is hidden when not supported; the row is hidden when none are.
- Optional progress bar: shown only while `media_duration` and `media_position` are present; advances live once a second from `media_position_updated_at` while `playing` (same timer rules as washing-machine-card: runs only while connected and playing, stops in `disconnectedCallback`).

**Volume row** (hidden when `show_volume: false` or neither volume feature is supported):
- `mdi:volume-minus` button, current volume, `mdi:volume-plus` button, and a mute button (`mdi:volume-off` when muted, `mdi:volume-high` otherwise) when supported.
- Current volume: `volume_level` × 100, rounded, as `NN%`; `-` when `volume_level` is absent. Shows "Muted" instead when `is_volume_muted` is true.
- Volume buttons repeat while held: first step immediately, then every 300 ms after a 500 ms delay, until release / pointer leave.

**Off:** media area shows the placeholder and the formatted state as title; playback and volume buttons are disabled (`opacity: 0.4`); the power button stays enabled.

**Offline:** like *off*, but the power button is also disabled.

**Missing `entity`** (configured but not in `hass.states`): name falls back to the entity id; badge, buttons, media area and volume row are hidden; an "Entity not available" warning is shown.

## 5. Thresholds & Colors

- Use only the shared tokens in `src/styles/tokens.ts` (see the `card-style-tokens` skill); no hard-coded colours.
- Card background is the plain `--hap-surface`.
- Buttons: round icon buttons, icon in `--hap-text-primary`, pressed / hover state from the shared state tokens. Disabled buttons use `--hap-disabled`.
- Progress bar: track `--hap-track`, fill `--hap-primary`.
- State transitions use `var(--hap-duration) var(--hap-easing)`; none under `prefers-reduced-motion: reduce`.

## 6. Interactions

- **Buttons** call the services in §2 on `entity` via `hass.callService`. A button tap does not trigger `tap_action` (stop propagation).
- **Card body tap:** runs `tap_action` (default `more-info` on `entity`) via the native `hass-action` event, as in battery-card.
- With `tap_action: { action: none }` the card body is not interactive (no `role="button"`, `tabindex` or pointer cursor); the buttons still work.
- Hold and double-tap on the card body are not supported.
- All buttons are real `<button>` elements, keyboard-reachable, with an `aria-label` and a `title` tooltip.
- No optimistic UI: the card updates only from new `hass` state.

## 7. Visual Editor

- Provide `tv-card-editor` (same pattern as battery-card):
  - Entity picker for `entity`, filtered to `media_player`.
  - `name` text field.
  - `show_media` and `show_volume` toggles.
  - `tap_action` selector.
- The editor only saves keys the user changed.
- No custom inline validation; invalid configs rely on the `setConfig` errors.

## 8. Sizing

- `getGridOptions()`: `{ columns: 6, rows: 4, min_columns: 6, min_rows: 2 }`.
- `getCardSize()`: 4 (masonry).
- Artwork is at most 96 × 96 px and scales down to fit; buttons are at least 40 × 40 px (touch target). Header and buttons are never clipped; when the card is short, the media area hides artwork first, then the progress bar.

## 9. Registration & code structure

- Register in `src/index.ts` with `registerCard` and add `TV_CARD_NAME` / `TV_CARD_EDITOR_NAME` to `src/const.ts`.
- Follow the file layout of `src/cards/battery-card/` (`tv-card.ts`, `tv-card-editor.ts`, `logic.ts`, `logic.test.ts`, `styles.ts`, `ui-design/`).
- Keep pure logic (state mapping, feature checks, title/subtitle choice, volume formatting, progress position) in `logic.ts`.

## 10. Acceptance Criteria

Verification: pure logic is covered by Vitest unit tests; layout, themes and the editor are checked manually in a Home Assistant instance.

- [ ] Unit tests: state → on / off / offline mapping (case-insensitive)
- [ ] Unit tests: `supported_features` → which controls are shown, incl. power-button enable/disable
- [ ] Unit tests: title / subtitle fallback order
- [ ] Unit tests: volume formatting (`NN%`, `-`, "Muted")
- [ ] Unit tests: live media position from `media_position` + `media_position_updated_at`, clamped to `media_duration`
- [ ] Clear `setConfig` errors for missing `entity`, non-`media_player` entity, and wrong key types
- [ ] Manual: power on / off works and the badge follows
- [ ] Manual: previous / play-pause / next and volume up / down / mute call the right services; holding volume repeats
- [ ] Manual: unsupported controls are hidden
- [ ] Manual: *on*, *off*, *offline* and missing-entity looks as described in §4
- [ ] Manual: button taps don't open more-info; card-body tap does; `tap_action: none` disables the body only
- [ ] Manual: keyboard navigation and screen-reader labels on every button
- [ ] Manual: light and dark theme; reduced motion
- [ ] Manual: card resizes from 2 to 4+ rows without clipping buttons
- [ ] Manual: visual editor works and the card appears in the "Add card" picker
- [ ] `npm run build`, `npm run lint` and `npm test` pass

## 11. Open Questions

- Add a mockup (light and dark) to `ui-design/` before implementation.
- Should a source / input selector (`SELECT_SOURCE`) be included, or left to more-info?
- Show a volume slider instead of (or in addition to) the up/down buttons when `VOLUME_SET` is supported?
- Optional `remote_entity` (`remote.*`) for D-pad / channel keys — in scope later, or never?
