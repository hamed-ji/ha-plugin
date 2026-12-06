# Boolean Status Card — Requirements

> Card type: `custom:boolean-status-card`
> Folder: `src/cards/boolean-status-card/`

## 1. Purpose

A Home Assistant card that shows a **single icon** whose look reflects an on / off (boolean) entity:
- **Active:** the icon in full colour, optionally animated (vibrating, blinking, or solid).
- **Disabled (inactive):** the icon at 30% opacity with no colour (greyscale).

The card shows no title, name or other text.

Typical uses: person detected, pet detected, doorbell ringing, vehicle detected.

## 2. Entities

| Role | Required | Accepted domains | Notes |
|------|----------|------------------|-------|
| `entity` | Yes | `binary_sensor`, `input_boolean` | Decides whether the icon is active or disabled. |

`setConfig` does not reject entities from other domains; their state is mapped with the same table below (so any state other than `on` is Disabled or Unavailable).

State mapping (case-insensitive):

| Entity state | Card state |
|--------------|------------|
| `on` | Active |
| `off` | Disabled |
| `unavailable` / `unknown` | Unavailable |
| any other value | Disabled |
| entity missing from `hass.states` | Unavailable |

## 3. Configuration (YAML)

| Key | Type | Default | Range | Description |
|-----|------|---------|-------|-------------|
| `entity` | string (entity id) | — (required) | see §2 | Entity that makes the icon active or disabled |
| `icon` | string | — (required) | one of the icon names in §4.1 | Which icon to show |
| `animation` | string | `solid` | `solid`, `blink`, `vibrate` | How the icon behaves while **active**. Ignored while disabled. |
| `tap_action` | action | `more-info` | | Standard HA action config |

Validation (`setConfig` throws a clear error):
- `entity` missing → `"You need to define an entity"`
- `icon` missing or not in the icon list → `"icon must be one of: person, pet, ringing, vehicle"` (list generated from the icon folder)
- `animation` not one of the allowed values → `"animation must be one of: solid, blink, vibrate"`

Minimal config:
```yaml
type: custom:boolean-status-card
entity: binary_sensor.front_door_person
icon: person
```

Full config:
```yaml
type: custom:boolean-status-card
entity: binary_sensor.doorbell_ringing
icon: ringing
animation: vibrate
tap_action:
  action: more-info
```

## 4. Display

### 4.1 Icons

- The available icons are the SVG files in `src/cards/boolean-status-card/icons/`. The icon name is the file name without `.svg`. Current list:

  | Name | File | Default `aria-label` |
  |------|------|----------------------|
  | `person` | `person.svg` | Person detected |
  | `pet` | `pet.svg` | Pet detected |
  | `ringing` | `ringing.svg` | Ringing |
  | `vehicle` | `vehicle.svg` | Vehicle detected |

- Adding a new SVG to the folder must make it selectable with no other code change:
  - A codegen script, `scripts/gen-boolean-status-icons.mjs`, reads `icons/*.svg` and writes `icons/index.generated.ts`, which exports, per icon name, the SVG string and its default label (the root `aria-label` of the SVG, falling back to the icon name).
  - It runs as the `prebuild`, `pretest`, `prewatch` and `prelint` npm scripts, so Rollup, Vitest and the linters all have the file. No new Rollup plugin is needed.
  - `npm run watch` has no file watcher on `icons/`: after adding or changing an SVG, restart `npm run watch`.
  - `icons/index.generated.ts` is git-ignored and regenerated on every build and test run.
- The icons already use the shared `--hap-*` tokens through CSS variables, so they follow the theme.
- Icons are exempt from the no-raw-colour rule for neutral shading only: `white`, `black`, and the fallback values inside `var(--hap-*, …)`. All hue colours must come from `--hap-*` tokens. `lint:styles` excludes `icons/*.svg` (or whitelists exactly those values).
- SVGs are bundled into the card (no runtime fetch).
- Gradient and other `id`s inside an icon must start with a short icon-specific prefix (e.g. `per-`, `pet-`). This is enough to avoid clashes: each card renders in its own shadow root, so `url(#…)` references resolve only within that card. No per-instance id rewriting.

### 4.2 States

| Card state | Look |
|------------|------|
| Active | Icon in full colour, 100% opacity, with the configured `animation` |
| Disabled | Icon at `--hap-opacity-disabled` (0.3) and **no colour** (`filter: grayscale(1)`), no animation |
| Unavailable | Same look as Disabled, plus an `mdi:alert-circle` badge in the top-right corner, coloured `--hap-warning` |

- The Unavailable badge is 25% of the icon side (min 16px, max 24px) and sits inside the 8px padding at the top-right.
- The greyscale filter and disabled opacity apply to the icon only; the badge always stays at full opacity in `--hap-warning`.

- Switching between states fades opacity and colour over `var(--hap-duration) var(--hap-easing)`.
- No transition on first render: the card appears directly in its current state. The fade runs only on later state changes.
- Before `hass` is first set, the card shows the Disabled look with no badge.

### 4.3 Animations (active only)

| `animation` | Behaviour |
|-------------|-----------|
| `solid` | No motion; the icon simply stays in full colour. |
| `blink` | Opacity pulses between 100% and `--hap-opacity-disabled` (0.3): 500ms each way, `ease-in-out`, so one full cycle is `--hap-duration-blink` (1s), infinite. |
| `vibrate` | Horizontal shake with `translateX` ±2px (no rotation): 4 shakes of 0.25s each (1s of shaking), then 0.5s still. One keyframe loop of `--hap-duration-vibrate` (1.5s), infinite. |

- Under `prefers-reduced-motion: reduce`, `blink` and `vibrate` fall back to `solid`.
- The animation stops as soon as the entity is no longer active.
- New motion tokens `--hap-duration-blink: 1s` and `--hap-duration-vibrate: 1.5s` are added to `src/styles/tokens.ts` via the `card-style-tokens` skill.

### 4.4 Layout

- One icon, centred in the card. The icon is a square whose side is the card's shorter side minus 8px padding on each side.
- The 2px vibrate travel fits inside that padding.
- `ha-card` keeps its normal background (`--hap-surface`) and border radius.

```
+-----------+
|           |
|   [icon]  |
|           |
+-----------+
```

## 5. Colours

- Use only the shared tokens in `src/styles/tokens.ts` (see the `card-style-tokens` skill); no hard-coded colours in the card.
- Active colours come from the icon SVG itself (`--hap-primary`, `--hap-decor-*`, etc.).
- Disabled: greyscale filter plus `opacity: var(--hap-opacity-disabled)`. Add the token `--hap-opacity-disabled: 0.3` to `src/styles/tokens.ts` via the `card-style-tokens` skill; it is also the low point of `blink`.
- Unavailable badge: `--hap-warning`, never greyscaled or faded.
- Works in light and dark themes. 30% opacity is accepted in both; if the disabled icon is unreadable in the dark-theme check, revisit the token value.

## 6. Interactions

- **Tap:** runs `tap_action` (default `more-info`) via HA's native `hass-action` event, as in battery-card.
- Hold and double-tap are not supported.
- Tap works in the Active, Disabled and Unavailable states, except when the entity is missing from `hass.states`: then the card is not interactive.
- With `tap_action: { action: none }`, or when the entity is missing, the card is not interactive (no `role="button"`, `tabindex` or pointer cursor).

### 6.1 Accessibility

- The card (or the button, when interactive) has `aria-label="<icon label>: <state>"`, where `<icon label>` is the icon's default label from §4.1 and `<state>` is `active`, `inactive` or `unavailable` (e.g. "Person detected: active").
- The label cannot be overridden in the config.
- The inline SVG gets `aria-hidden="true"`.
- Keyboard focus shows a focus ring in `--hap-focus-ring`.

## 7. Visual Editor

- Provide `boolean-status-card-editor` (same pattern as battery-card):
  - `<ha-form>` renders the entity picker (filtered to `binary_sensor` and `input_boolean`), the animation dropdown (Solid, Blink, Vibrate) and the `tap_action` selector.
  - The icon picker is rendered separately, because `<ha-form>`'s select cannot show images: a grid of buttons (`role="radiogroup"`, one `role="radio"` button per icon) showing a 40px thumbnail of the icon, in its active colours, above its name; the selected icon is outlined in `--hap-primary`. It does not use HA's internal list components (`ha-select` / `mwc-list-item`), which change between HA releases. It fires the same `config-changed` event as the form.
- The editor only saves keys the user changed.
- `getStubConfig` picks the first `binary_sensor` (falling back to the first `input_boolean`) and `icon: person`. If neither exists it returns `entity: ''` (like battery-card); the "Add card" preview then shows the `setConfig` error, which is accepted because the editor opens next and asks for the entity.

## 8. Sizing

- `getGridOptions()`: `{ columns: 3, rows: 2, min_columns: 2, min_rows: 1 }`
- `getCardSize()`: 2
- The icon keeps its 1 : 1 aspect ratio and is never clipped; the vibrate motion stays inside the card bounds.

## 9. Registration & code structure

- Add `BOOLEAN_STATUS_CARD_NAME` / `BOOLEAN_STATUS_CARD_EDITOR_NAME` to `src/const.ts` and `BooleanStatusCardConfig` to `src/types.ts`.
- Register in `src/index.ts` with `registerCard` (name, description, `preview: true`).
- Follow the file layout of `src/cards/battery-card/` (`boolean-status-card.ts`, `boolean-status-card-editor.ts`, `logic.ts`, `logic.test.ts`, `styles.ts`, `icons/`, `ui-design/`).
- Pure logic (state mapping, config validation, icon list) goes in `logic.ts`.

## 10. Acceptance Criteria

Verification: pure logic is covered by Vitest unit tests; layout, themes and the editor are checked manually in a Home Assistant instance.

- [ ] Unit tests: state → active / disabled / unavailable mapping (case-insensitive), including a missing entity → unavailable
- [ ] Unit tests: `setConfig` errors for missing `entity`, unknown `icon`, invalid `animation`
- [ ] Unit tests: the keys of `icons/index.generated.ts` match the `.svg` files in `icons/` (`fs.readdirSync`)
- [ ] Unit tests: aria-label text for each state
- [ ] Manual: each icon renders in full colour when active
- [ ] Manual: disabled is 30% opacity and greyscale
- [ ] Manual: `unavailable`, `unknown` and a missing entity show the Disabled look plus the full-colour `--hap-warning` alert badge in the top-right corner
- [ ] Manual: `solid`, `blink` and `vibrate` behave as in §4.3, and only while active
- [ ] Manual: reduced motion turns `blink` / `vibrate` into `solid`
- [ ] Manual: no fade on first load; state changes fade over `--hap-duration`
- [ ] Manual: two cards with different icons, and two with the same icon, on one dashboard render correctly (no gradient id clashes)
- [ ] Manual: tap action works in the Active, Disabled and Unavailable states; `tap_action: none` and a missing entity make the card non-interactive
- [ ] Manual: keyboard focus ring, and screen readers announce "<icon label>: <state>" as in §6.1
- [ ] Manual: light and dark themes
- [ ] Manual: visual editor works (including icon thumbnails) and the card appears in the "Add card" picker
- [ ] `npm run build`, `npm run lint` and `npm test` pass
- [ ] Documented in `README.md` with minimal and full YAML examples and the icon list
