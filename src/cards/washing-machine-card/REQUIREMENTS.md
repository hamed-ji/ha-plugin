# Washing Machine Card — Requirements

> Card type: `custom:washing-machine-card`
> Folder: `src/cards/washing-machine-card/`

## 1. Purpose

A Home Assistant card that displays the state of a single washing machine:
- Name
- Status badge (the entity's state, or *⚠️ offline*)
- An illustration of the machine (drum with laundry)
- Remaining time of the current cycle

See the mockups in `ui-design/` (`washing_machine_on_light.jpeg`, `washing_machine_off.jpeg`).

## 2. Entities

| Role | Required | Accepted domains | Notes |
|------|----------|------------------|-------|
| `entity` | Yes | any entity (editor filters to `sensor`, `binary_sensor`, `switch`) | The machine's status / running state. Mapped to on / off / offline (see §4). |
| `remaining_time_entity` | No | `sensor` | Time left in the current cycle. Either numeric with unit `s`, `min` or `h` (no unit = minutes), or `device_class: timestamp` giving the time the cycle finishes. |

Remaining time resolution:
1. **Numeric duration:** the state converted to minutes from its `unit_of_measurement` (`s`, `min`, `h`; no unit is treated as `min`).
2. **Timestamp** (`device_class: timestamp`): remaining time is the finish time minus now, recomputed once a second so the value counts down live between state updates. The timer runs only while the card is connected, the entity is a timestamp, and the finish time is in the future. It stops in `disconnectedCallback` and when the time reaches `0:00`.
3. Any other state (`unavailable`, `unknown`, non-numeric, unparseable timestamp) has no value and shows `-:--` (see §4).

## 3. Configuration (YAML)

| Key | Type | Default | Range | Description |
|-----|------|---------|-------|-------------|
| `entity` | string (entity id) | — (required) | | The machine's status entity |
| `remaining_time_entity` | string (entity id) | — (optional) | | Remaining time of the current cycle; the row is hidden when not set |
| `name` | string | entity friendly name, then entity id | | Title shown on the card |
| `tap_action` | action | `more-info` | | Standard HA action config |

There are no options to hide the name, badge or remaining time.

Validation (`setConfig` throws a clear error):
- `entity` missing → `"You need to define an entity"`
- `entity`, `remaining_time_entity` or `name` present but not a string → error naming the key

An `entity` that doesn't exist in `hass.states` does not throw: the card shows an "Entity not available" warning instead (see §4).

## 4. Display

**State mapping** (the state of `entity`, compared case-insensitively):

| State of `entity` | Card state |
|-------------------|------------|
| `off` | *off* |
| `unavailable` / `unknown` | *offline* (behaves like *off*, except the badge and remaining time below) |
| anything else | *on* |

**Status badge:** uses the shared `.chip` + `.dot` pattern, with `--hap-chip-color` set by card state. The text is the entity's state value as HA displays it (`hass.formatEntityState(stateObj)`, e.g. "Spinning", "Rinse", "On", "Off"), not a fixed On/Off label:
- *on*: the entity's state value in `--hap-on` (green, see §5)
- *off*: the entity's state value in `--hap-off` (gray, the same colour as *idle* in battery-card: `--hap-text-secondary`, see §5)
- *offline*: the fixed text "⚠️ offline" (English only for now) in `--hap-unavailable`, for both `unavailable` and `unknown`

**Illustration:**
- Laundry is shown in the drum only when *on*; the drum is empty (no laundry) when *off* or *offline*.
- The drum rotates when the state is one of `spinning`, `rinsing`, `running`, `detecting`, `on`, `washing`, `wash`, `rinse`, `spin`, `drying` (case-insensitive). One constant speed for all states: 2 s per turn. It does not rotate in any other state, and never under `prefers-reduced-motion: reduce`.
- When rotation stops, the drum stays at its current angle (animation paused); it does not snap back to its start angle.

**Off / offline (disabled look):**
- The illustration gets `filter: grayscale(1)`.
- The drum (door glass group) looks disabled: empty and 60% transparent (`opacity: 0.4`). The machine body is not made transparent.
- Both changes use a `var(--hap-duration) var(--hap-easing)` transition (no transition under `prefers-reduced-motion: reduce`). The remaining-time row uses `--hap-text-secondary`.
- The title stays at normal emphasis, and tapping still works (so more-info can be opened).

**Remaining time row:** a `mdi:clock-outline` icon followed by the value in `--hap-font-size-value`. There is no text label; the row has a "Remaining time" `title` tooltip, and the card's `aria-label` includes "Remaining time <value>" so screen readers still announce it.
- Hidden when `remaining_time_entity` is not configured.
- Shows `-:--` when the entity is configured but has no value (`unavailable` / `unknown` / not parseable), or when `entity` is *offline*.
- A configured `remaining_time_entity` that doesn't exist in `hass.states` shows a small "Entity not available" warning in the row (same as battery-card).
- Otherwise shows the value, also while *off*.
- Format `H:MM`: hours not padded, minutes padded to two digits, rounded up to the next whole minute (e.g. `0:45`, `1:05`). Zero, negative values and a finish time in the past show `0:00`.

**Missing `entity`** (configured but not in `hass.states`):
- The name falls back to the entity id.
- The badge and the remaining-time row are hidden.
- The illustration is shown as *off*.
- An "Entity not available" warning appears below the illustration, in place of the remaining-time row.

## 5. Thresholds & Colors

- Use the shared tokens in `src/styles/tokens.ts` (see the `card-style-tokens` skill).
- *On* is green: change the shared `--hap-on` token to map to `--hap-success` (was `--hap-primary`), and update the header table in `tokens.ts`. No other card uses `--hap-on` yet.
- *Off* is the same gray as battery-card's *idle*: change the shared `--hap-off` token to map to `--hap-text-secondary` (was `--hap-disabled`), and update the header table in `tokens.ts`. No other card uses `--hap-off`. Offline uses `--hap-unavailable`.
- Card background is the plain `--hap-surface`, like other cards (no gradient as in the mockup).
- Illustration: an inline SVG drawn only with tokens (body from `--hap-track` / `--hap-surface`, shading with `color-mix()`, gloss with `--hap-highlight`), simpler than the mockup. The drum (door glass with laundry) is its own SVG group so it can rotate.

## 6. Interactions

- **Tap:** runs `tap_action` (default `more-info` on `entity`), dispatched with HA's native `hass-action` event, as in battery-card.
- Hold and double-tap are not supported. There are no `hold_action` / `double_tap_action` keys.
- With `tap_action: { action: none }` the card is not interactive: no `role="button"`, no `tabindex`, and no pointer cursor.

## 7. Visual Editor

- Provide `washing-machine-card-editor` (same pattern as battery-card):
  - Entity picker for `entity`, filtered to `sensor`, `binary_sensor` and `switch`.
  - Entity picker for `remaining_time_entity`, filtered to `sensor`.
  - `name` text field.
  - `tap_action` selector.
- The editor only saves keys the user changed.
- No custom inline validation in the editor; invalid configs rely on the `setConfig` errors.

## 8. Sizing

- `getGridOptions()`: `{ columns: 6, rows: 6, min_columns: 6, min_rows: 4 }`. Default height is 6 rows; the user can resize the card in the sections view to any height from 4 rows up.
- `getCardSize()`: 6 (masonry).
- The illustration is at most 160 px wide × 180 px tall and stays centred; it never scales up, and extra space goes around it. If the card's content area is narrower than 160 px, or too short to fit the illustration together with the header and remaining-time row (e.g. at 4 or 5 rows), the illustration scales down to fit, keeping its aspect ratio. The header and remaining-time row are never clipped.

## 9. Registration & code structure

- Register in `src/index.ts` with `registerCard` and add `WASHING_MACHINE_CARD_NAME` / `WASHING_MACHINE_CARD_EDITOR_NAME` to `src/const.ts`.
- Follow the file layout of `src/cards/battery-card/`.

## 10. Acceptance Criteria

Verification: pure logic is covered by Vitest unit tests; layout, themes and the editor are checked manually in a Home Assistant instance.

- [ ] Unit tests: state → on / off / offline mapping (case-insensitive)
- [ ] Unit tests: rotating-state detection
- [ ] Unit tests: remaining-time parsing for `s`, `min`, `h`, no unit, and timestamp
- [ ] Unit tests: `H:MM` formatting, rounding up, and `0:00` for zero / negative / past values
- [ ] Clear `setConfig` error for a missing `entity` and for non-string `entity` / `remaining_time_entity` / `name`
- [ ] Unit tests: badge text — the entity's formatted state for *on* / *off*, "⚠️ offline" for `unavailable` / `unknown`
- [ ] Manual: *on*, *off*, *offline* and each rotating state look as described in §4
- [ ] Manual: *off* badge is the same gray as battery-card's *idle* (`--hap-text-secondary`)
- [ ] Manual: *off* / *offline* drum is empty and 60% transparent (`opacity: 0.4`); the body is grayscale but not transparent
- [ ] Manual: remaining time hidden (not configured), `-:--` (no value or offline), value, and "Entity not available" warning; icon only, no "Remaining Time" label
- [ ] Manual: timestamp remaining time counts down live
- [ ] Manual: card resizes from 4 to 6+ rows in the sections view; at 4 rows the illustration shrinks and nothing is clipped
- [ ] Manual: light and dark theme
- [ ] Manual: drum does not rotate under reduced motion
- [ ] Manual: tap action works; `tap_action: none` makes the card non-interactive
- [ ] Manual: visual editor works and the card appears in the "Add card" picker
- [ ] `npm run build`, `npm run lint` and `npm test` pass

## 11. Open Questions

- Add a dark-theme mockup to `ui-design/` before implementation.
