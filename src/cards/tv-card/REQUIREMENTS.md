# TV Card — Requirements

> Card type: `custom:tv-card`
> Folder: `src/cards/tv-card/`

## 1. Purpose

A Home Assistant card that controls a single TV (a `media_player` entity):
- Name
- Status badge (the entity's state, with ⚠️ in front when *offline*)
- Power button (on / off)
- TV symbol: a drawn TV whose screen displays what is playing (artwork, title, artist / app)
- Volume down / up buttons (and mute)

Playback controls (previous, play/pause, next) are not part of this card (see §11).

See the mockup `ui-design/tv.jpeg` for the TV symbol: a flat, wide screen with rounded corners, a thin dark bezel with a lighter inner rim, a slightly taller bottom chin, a diagonal glass sheen across the screen, and a soft floating shadow underneath (no stand). Only the light theme is mocked up (see §11).

## 2. Entities

| Role | Required | Accepted domains | Notes |
|------|----------|------------------|-------|
| `entity` | Yes | `media_player` | The TV. Provides state, media info, volume and the services the buttons call. |

Each control is shown only when the entity supports it, read from the `supported_features` bitmask (`MediaPlayerEntityFeature`):

| Control | Feature flag(s) | Service called |
|---------|-----------------|----------------|
| Power | `TURN_ON` (128) and/or `TURN_OFF` (256) | `media_player.turn_on` when *off* or *offline*, `media_player.turn_off` otherwise |
| Volume down / up | `VOLUME_STEP` (1024) or `VOLUME_SET` (4) | `media_player.volume_down` / `media_player.volume_up` |
| Mute | `VOLUME_MUTE` (8) | `media_player.volume_mute` with `is_volume_muted: !is_volume_muted` |

If the entity supports only `TURN_ON` and is *on*, the power button is shown disabled (and vice versa for `TURN_OFF` while *off* or *offline*).

## 3. Configuration (YAML)

| Key | Type | Default | Range | Description |
|-----|------|---------|-------|-------------|
| `entity` | string (entity id) | — (required) | `media_player.*` | The TV |
| `name` | string | entity `friendly_name`, then entity id | | Name shown in the header. An empty string is treated as unset (same as battery-card). |
| `show_media` | bool | `true` | | Show artwork, title / subtitle and progress bar on the screen |
| `show_volume` | bool | `true` | | Show the volume row |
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
| `playing`, `paused`, `buffering`, `idle`, `on`, and any other state | *on* |

**Header:** name on the left, power button on the right. The name stays on one line and is truncated with an ellipsis; the power button never shrinks.

**Status badge:** uses the shared `.chip` + `.dot` pattern, with `--hap-chip-color` set by card state. Text is `hass.formatEntityState(stateObj)` (translated, e.g. "Playing", "Paused", "Off", "Unavailable"):
- *on*: `--hap-on` (one colour for all *on* states; the text tells playing, paused and idle apart)
- *off*: `--hap-off`
- *offline*: "⚠️ " followed by the formatted state (e.g. "⚠️ Unavailable", "⚠️ Unknown"), in `--hap-unavailable`

**Power button:** `mdi:power` icon button. Coloured `--hap-on` when *on*, `--hap-off` when *off* or *offline*. Disabled when the needed feature is not supported (§2). When *offline* it stays enabled if `TURN_ON` is supported and calls `media_player.turn_on` (many TVs report `unavailable` while off but still accept `turn_on`, e.g. via Wake-on-LAN). `aria-label` "Turn on" / "Turn off".

**TV symbol** (always shown, below the header, as in `ui-design/tv.jpeg`):
- Drawn with HTML/CSS or inline SVG (not the JPEG itself), so it scales and follows the theme. The JPEG is the visual reference only.
- Parts: outer bezel (rounded with `--hap-radius-lg`), inner rim, screen (rounded with `--hap-radius-sm`), a bottom chin about 1.5× the side bezel, a diagonal glass sheen over the screen (`--hap-highlight-soft`, decoration only, `pointer-events: none`) and a soft shadow under the TV.
- The screen keeps a 16:9 aspect ratio; the whole TV is centred horizontally and scales with the card width.
- The bezel, rim and an *off* screen are always dark, in both themes (a TV looks like a TV). They use the fixed TV tokens in §5; no hard-coded colours in the card.

**Screen content** (the media is displayed inside the TV screen):
- *on* with artwork (`entity_picture`, via `hass.hassUrl()`) and `show_media: true`: the artwork fills the screen (`object-fit: cover`, clipped to the screen's rounded corners). A bottom gradient scrim (`--hap-device-scrim`) over the artwork keeps the text readable.
- Title and subtitle are overlaid at the bottom-left of the screen, on the scrim, in `--hap-device-screen-text` (same in both themes):
  - Title: `media_title`; if absent, `app_name`; if absent, `source`; if absent, the formatted state.
  - Subtitle: `media_artist` or `media_series_title`, then `app_name` if not already used as the title. Hidden when empty.
  - Long text is truncated with an ellipsis on one line each.
- *on* without artwork: the screen is lit (the lit-screen colour in §5) with a centred `mdi:television-play` icon and the title / subtitle below it, in `--hap-device-screen-text`.
- Optional progress bar: a thin bar along the bottom edge of the screen, shown only while `media_duration` and `media_position` are present; advances live once a second from `media_position_updated_at` while `playing` (same timer rules as washing-machine-card: runs only while connected and playing, stops in `disconnectedCallback`). The position is clamped to 0…`media_duration`. No elapsed / total time text (the screen is too small).
- `show_media: false`: no artwork, text or progress bar; the screen is lit (as *on* without artwork, without text) when *on*, dark when *off*.
- Artwork that fails to load falls back to the "without artwork" look.
- The screen has `role="img"` and an `aria-label` of the title (and subtitle) or the formatted state.

**Volume row** (below the TV; hidden when `show_volume: false` or none of `VOLUME_STEP`, `VOLUME_SET` and `VOLUME_MUTE` is supported):
- `mdi:volume-minus` button, current volume, `mdi:volume-plus` button (shown when `VOLUME_STEP` or `VOLUME_SET` is supported), and a mute button (`mdi:volume-off` when muted, `mdi:volume-high` otherwise, shown when `VOLUME_MUTE` is supported).
- Current volume: `volume_level` × 100, rounded, as `NN%`; `-` when `volume_level` is absent. Shows "Muted" instead while `is_volume_muted` is true. "Muted" uses `hass.localize('ui.card.media_player.volume_mute')` when that key exists, otherwise the English text.
- While muted, volume down / up stay enabled and only call `volume_down` / `volume_up`; the TV decides whether that unmutes. The label shows "Muted" until `is_volume_muted` is false.
- Volume buttons repeat while held with a pointer: first step immediately, then every 300 ms after a 500 ms delay. The repeat stops on `pointerup`, `pointerleave`, `pointercancel`, `lostpointercapture` and in `disconnectedCallback`. There is no cap on the number of repeats.
- From the keyboard, each Enter / Space key press (including the key's own auto-repeat) is one step.

**Off:** the screen is dark glass, exactly like the mockup (sheen only, no artwork, text or icon); volume buttons are disabled; the power button stays enabled.

**Offline:** like *off*, plus a centred `mdi:alert-outline` icon in `--hap-unavailable` on the screen. Volume buttons are disabled; the power button stays enabled only when `TURN_ON` is supported (see Power button).

**Missing `entity`** (configured but not in `hass.states`): name falls back to the entity id; badge, buttons, TV symbol and volume row are hidden; a warning is shown using HA's translated `ui.panel.lovelace.warning.entity_not_found` text ("Entity not available").

## 5. Thresholds & Colors

- Use only the shared tokens in `src/styles/tokens.ts` (see the `card-style-tokens` skill); no hard-coded colours.
- Card background is the plain `--hap-surface`.
- Buttons: round icon buttons, icon in `--hap-text`. Hover background `color-mix(in srgb, var(--hap-text) 8%, transparent)`, pressed `color-mix(in srgb, var(--hap-text) 12%, transparent)`; keyboard focus shows a `--hap-focus-ring` outline. If more cards need the same hover / pressed look, add `--hap-hover` / `--hap-pressed` tokens via the `card-style-tokens` skill instead.
- Disabled buttons keep their icon colour and use `opacity: var(--hap-opacity-disabled)`.
- Progress bar (on the screen): track `--hap-highlight-soft`, fill `--hap-primary`.
- TV tokens: add these fixed tokens (not mapped to HA theme variables, the same in light and dark) to `src/styles/tokens.ts` via the `card-style-tokens` skill:

  | Token | Value | Used for |
  |-------|-------|----------|
  | `--hap-device-bezel` | `#2a2d31` | Outer bezel and chin |
  | `--hap-device-rim` | `#5a5f66` | Inner rim |
  | `--hap-device-screen-off` | `#1c2126` | Screen when *off* / *offline* |
  | `--hap-device-shadow` | soft grey drop shadow, e.g. `0 18px 16px -12px rgba(0, 0, 0, 0.25)` | Floating shadow under the TV |
  | `--hap-device-scrim` | gradient from transparent to `rgba(0, 0, 0, 0.7)` | Scrim behind the title / subtitle |
  | `--hap-device-screen-text` | `#ffffff` | Text and icon on the screen |

- Lit screen (*on* without artwork, or `show_media: false`): `color-mix(in srgb, var(--hap-primary) 35%, var(--hap-device-screen-off))`.
- The sheen uses `--hap-highlight-soft`.
- Screen changes (off → on, artwork swap) fade with `var(--hap-duration-slow) var(--hap-easing)`.
- State transitions use `var(--hap-duration) var(--hap-easing)`; none under `prefers-reduced-motion: reduce`.

## 6. Interactions

- **Buttons** call the services in §2 on `entity` via `hass.callService`. A button tap does not trigger `tap_action` (stop propagation).
- **Service errors:** if `hass.callService` rejects, the card catches the error and fires HA's `hass-notification` event with the error message (shown as a toast); the card itself doesn't change.
- **Card body tap:** runs `tap_action` (default `more-info` on `entity`) via the native `hass-action` event, as in battery-card. The TV screen is part of the card body, so tapping it runs `tap_action` too.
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

- `getGridOptions()`: `{ columns: 6, rows: 5, min_columns: 6, min_rows: 3 }`.
- `getCardSize()`: 5 (masonry).
- The TV takes the remaining height after the header and volume row, keeping the 16:9 screen; its width is capped by the card width. Buttons are at least 40 × 40 px (touch target). Header and buttons are never clipped; when the card is short, the TV shrinks first, then the subtitle and progress bar are hidden. The TV has a minimum height of 48 px; below that it is hidden and only the header and volume row are shown.

## 9. Registration & code structure

- Register in `src/index.ts` with `registerCard` and add `TV_CARD_NAME` / `TV_CARD_EDITOR_NAME` to `src/const.ts`.
- Follow the file layout of `src/cards/battery-card/` (`tv-card.ts`, `tv-card-editor.ts`, `logic.ts`, `logic.test.ts`, `styles.ts`, `ui-design/`).
- Keep pure logic (state mapping, feature checks, title/subtitle choice, volume formatting, progress position) in `logic.ts`.

## 10. Acceptance Criteria

Verification: pure logic is covered by Vitest unit tests; layout, themes and the editor are checked manually in a Home Assistant instance.

- [ ] Unit tests: state → on / off / offline mapping (case-insensitive; unknown states → *on*)
- [ ] Unit tests: `supported_features` → which controls are shown, incl. power-button enable/disable (and enabled while *offline* when `TURN_ON` is supported)
- [ ] Unit tests: title / subtitle fallback order
- [ ] Unit tests: volume formatting (`NN%`, `-`, "Muted")
- [ ] Unit tests: live media position from `media_position` + `media_position_updated_at`, clamped to `media_duration`
- [ ] Clear `setConfig` errors for missing `entity`, non-`media_player` entity, and wrong key types
- [ ] Manual: power on / off works and the badge follows; power on works from *offline* when `TURN_ON` is supported
- [ ] Manual: volume up / down / mute call the right services; holding volume repeats
- [ ] Manual: a failing service call shows a toast
- [ ] Manual: unsupported controls are hidden
- [ ] Manual: the TV symbol matches `ui-design/tv.jpeg` (bezel, rim, chin, sheen, shadow)
- [ ] Manual: artwork, title and subtitle are displayed inside the TV screen; no-artwork and broken-artwork fall back correctly
- [ ] Manual: *on*, *off* (dark screen), *offline* and missing-entity looks as described in §4
- [ ] Manual: button taps don't open more-info; card-body tap does; `tap_action: none` disables the body only
- [ ] Manual: keyboard navigation, focus ring and screen-reader labels on every button
- [ ] Manual: light and dark theme (TV looks the same in both); reduced motion
- [ ] Manual: card resizes from 3 to 5+ rows without clipping buttons; the screen stays 16:9
- [ ] Manual: at 3 rows the header and volume row are fully visible; the TV is hidden when it would be under 48 px tall
- [ ] Manual: volume hold-repeat stops on release, pointer leave / cancel and when the card is removed; Enter / Space steps once per key press
- [ ] Manual: badge, "Muted" and missing-entity texts are translated in a non-English HA language
- [ ] Manual: visual editor works and the card appears in the "Add card" picker
- [ ] Manual: the editor only writes keys the user changed (toggling a field doesn't add `show_media: true`)
- [ ] The `--hap-device-*` tokens are in `src/styles/tokens.ts` and `npm run lint:styles` passes
- [ ] `npm run build`, `npm run lint` and `npm test` pass

## 11. Notes & decisions

- **Themes:** only a light-theme mockup exists (`ui-design/tv.jpeg`). In the dark theme the TV (bezel, rim, off-screen) looks the same as in the light theme, and the floating shadow uses `--hap-device-shadow`. Only the card background, text and buttons follow the theme.
- **TV tokens are fixed:** unlike the other tokens, the `--hap-device-*` tokens don't map to HA theme variables, because a TV is dark in every theme.
- **Offline icon colour:** the alert icon on the screen uses `--hap-unavailable` for consistency with other cards, although it has low contrast on the dark screen. It is decorative; the badge already says the TV is offline.
- **Badge colour:** all *on* states share `--hap-on`; the badge text tells them apart.
- **Out of scope** for this version:
  - Playback controls (previous, play/pause, next)
  - Source / app selection
  - Volume slider
  - Seeking on the progress bar
  - Remote-control D-pad
  - Multiple entities in one card
