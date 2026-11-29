# Battery Card — Requirements

> Card type: `custom:battery-card`
> Folder: `src/cards/battery-card/`

## 1. Purpose

A Home Assistant card that displays the state of a single battery:
- Battery level (percentage)
- Battery status colour (low / medium / high)
- Charging / discharging power, shown as a bidirectional indicator bar with the current power value

## 2. Entities

| Role | Required | Accepted domains | Notes |
|------|----------|------------------|-------|
| `entity` | Yes | any numeric entity (editor filters to `sensor`) | Numeric state, assumed to be a percentage 0–100. The unit is not checked. The editor picker filters to `device_class: battery` |
| `charging_entity` | No | any numeric entity (editor filters to `sensor`) | Current charging power, in `W`, `kW`, or no unit (treated as `W`). Value `>= 0`. |
| `discharging_entity` | No | any numeric entity (editor filters to `sensor`) | Current discharging power, in `W`, `kW`, or no unit (treated as `W`). Value `>= 0`. |

Power is always read from **two separate sensors**, one for charging and one for discharging. A single signed power sensor is not supported.

Power flow resolution:
1. Read each power value. A negative value counts as `0`. A power entity that is `unavailable` / `unknown` / non-numeric, or not configured, counts as `0`. Exceptions:
   - If **every** configured power entity is `unavailable` / `unknown` / non-numeric, power is *unavailable* (see §4), not idle.
   - A configured power entity that does not exist in `hass.states` shows a warning instead (see §4).
2. Convert both values to watts (see below).
3. Compute `net = charging − discharging`, then round it to whole watts, rounding the magnitude half away from zero: `sign(net) × Math.round(|net|)`. So +0.5 W → 1 W and −0.5 W → −1 W.
4. Rounded `net > 0` → charging; `net < 0` → discharging; `net = 0` → idle. There is no other deadband.

Value handling:
- Battery level state is parsed as a number and **clamped to 0–100**. Any non-numeric state is handled like `unknown` (see §4).
- All power calculations use **watts** internally. Each power value is converted to watts using its sensor's `unit_of_measurement`, trimmed and matched case-insensitively:
  - `W` (e.g. `W`, `w`) → used as-is.
  - `kW` (e.g. `kW`, `KW`, `kw`) → × 1000.
  - No unit → treated as `W`, used as-is.
  - Any other unit, including `MW` → not supported; see the unit check in §4.

## 3. Configuration (YAML)

| Key | Type | Default | Range | Description |
|-----|------|---------|-------|-------------|
| `entity` | string (entity id) | — (required) | | Battery level sensor |
| `charging_entity` | string (entity id) | — | | Optional charging power sensor |
| `discharging_entity` | string (entity id) | — | | Optional discharging power sensor |
| `max_power` | number | — | `> 0` | Maximum power the battery supports, in **watts** (decimals allowed). One limit used for both charging and discharging. Sets the full half-width of the indicator bar. |
| `name` | string | entity friendly name, then entity id | | Title shown on the card. An empty string is treated as unset. |
| `show_name` | bool | `true` | | Show the name row |
| `show_percentage` | bool | `true` | | Show the numeric percentage |
| `low_threshold` | int | `20` | 0–50 | Level **below** this is *low* |
| `high_threshold` | int | `50` | 50–100 | Level **at or above** this is *high* |
| `tap_action` | action | `more-info` | | Standard HA action config |

Validation (`setConfig` throws a clear error). `setConfig` only sees the config, not `hass`, so it checks only the config values:
- `entity` missing → `"You need to define an entity"`
- Threshold outside its range, or not an integer → `"low_threshold must be an integer between 0 and 50"` (etc.)
- `low_threshold >= high_threshold` → error; avoids an empty medium band
- `charging_entity` or `discharging_entity` set without `max_power` → `"max_power is required when a power entity is set"`
- `max_power` not a positive number → error
- `max_power` set without any power entity → ignored silently, no error.
- Entity domains are not checked.

Sensor units cannot be checked in `setConfig`; they are checked at render time (see §4).

Minimal config:
```yaml
type: custom:battery-card
entity: sensor.phone_battery
```

Full config:
```yaml
type: custom:battery-card
entity: sensor.home_battery_level
charging_entity: sensor.home_battery_charge_power
discharging_entity: sensor.home_battery_discharge_power
max_power: 5000
name: Home Battery
show_name: true
show_percentage: true
low_threshold: 20
high_threshold: 50
```

## 4. Display

Reference designs (both show 50% charge, discharging at 50% of max power):
- `ui-design/battery_soc50_discharge50_light.jpeg` — light theme
- `ui-design/battery_soc50_discharge50.jpeg` — dark theme

The images are screenshots of the implemented card with Home Assistant's default light and dark themes (name `Home Battery`, `max_power: 5000`, 2.5 kW discharge). There is no charging mockup: the charging layout is the mirror image of discharging (fill to the right of centre, in green).

- **Layout** (top to bottom):
  1. **Title row:** the name. Hidden when `show_name` is `false`.
  2. **Battery row:** horizontal battery outline with a terminal cap on the right, then the percentage label to the right of the cap. The battery body takes the remaining width.
  3. **Indicator bar row:** the indicator bar, then the power label to its right, in the same column as the percentage label (only when a power entity is configured).
- **Label column:** the percentage label and the power label share one column on the right of the card, so they line up vertically. Both labels are left-aligned in it. There is an 8px gap between the terminal cap and the column. On the indicator bar row, the space under the cap (4px cap gap + cap width + 8px) is left empty, so the track ends where the battery body ends.
  - **Stable width:** the column width is reserved for the widest text it may show, not the current text, so the battery body and track never change width while values update. The reserved width is the widest of:
    - `100%`, formatted in the current locale (when the percentage label is shown);
    - the power label for `10 × max_power` (one more integer digit than the maximum, e.g. `50.0 kW` for `max_power: 5000`), and `—` (when a power entity is configured);
    - the Unavailable / Unknown text, only while the level is in that state.
  - The width is measured when the config, locale, theme font or level availability changes, not on every power update. A power value wider than the reserved width (above `10 × max_power`) widens the column.
  - **Maximum width:** the column is at most 40% of the card's content width. Longer text wraps to two lines; if it still doesn't fit, it is truncated with an ellipsis. The full text stays in the `aria-label`.
  - **Right-to-left languages:** in RTL locales the layout is mirrored: the label column is on the left and the terminal cap is on the left of the body. The indicator bar is **not** mirrored: charging always fills to the right of centre and discharging to the left.
- **Battery outline:** a 2px outline around the body, in `--primary-color`. The body has an 8px corner radius. There is 4px padding between the outline and the inner fill area, which has a 4px corner radius. No glow or shadow effects; the glow in the mockups is illustrative only.
- **Terminal cap:** a separate outlined rectangle to the right of the body, as in the mockups: 2px `--primary-color` stroke, 2px corner radius, a 4px gap from the body, height 40% of the body's outer height, width 6% of the body's outer height (minimum 6px), vertically centred on the body.
- **Typography:** all text uses the theme's font family.
  - Title: 16px, weight 500, `--primary-text-color`.
  - Percentage label: 20px, weight 500, `--primary-text-color` (not the band colour).
  - Power label: 12px with a 16px line height.
- **Number locale:** all numbers (percentage and power) are formatted with a locale derived from `hass.locale` the way HA does it, using `numberFormatToLocale` from `custom-card-helpers`, so the user's `number_format` setting is respected. For `number_format: none`, use plain `en`-style digits with no grouping. Fall back to `en` when `hass.locale` is missing.
- **State of charge:** the battery body is filled with a **single solid block** of the band colour (§5), growing from left to right. Fill width = `level / 100 × inner body width`, where `level` is the rounded integer level (as in the percentage label), so fill, label and colour always agree: 100% fills the body completely, 50% fills half, 0% (including 0.4, which rounds to 0) shows no fill. The unfilled part shows `--secondary-background-color`. There are no segments.
- **Percentage label:** the level rounded half-up (`Math.round`) to an integer, formatted with `Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 })` on `level / 100`, where `locale` is the number locale above. Each locale gets its own spacing, e.g. `50%` in English, `50 %` in German. Shown on the battery row, to the right of the terminal cap, vertically centred on the battery. Hidden when `show_percentage` is `false`; the battery body then takes the full width, unless the label column is still needed for the power label or for the unavailable / unknown text (see below).
- **No charging icon or animation.** Charging / discharging is shown only by the indicator bar. The only motion is a 300ms ease width transition on the battery fill and the indicator bar fill when values change, turned off under `prefers-reduced-motion: reduce`.
- **Indicator bar under the battery:** shows charging / discharging power.
  - The track's left and right edges match the outer outline of the battery body (the cap is excluded).
  - The track is 20px tall. Its background is `--secondary-background-color`.
  - The fill is a rounded bar inset 2px inside the track, as in the mockups.
  - The middle of the track is zero.
  - From the middle to the right is charging power, coloured green (`--success-color`).
  - From the middle to the left is discharging power, coloured red (`--error-color`).
  - Fill length = `min(|net| / max_power, 1) × half the track width`. Power above the maximum fills that half fully.
  - Idle (rounded net power is 0 W): track only, no fill.
  - Hidden when neither `charging_entity` nor `discharging_entity` is configured.
  - There is no legend or axis label (no "discharging ◄ 0 ► charging" text).
- **Power value label:** shown **outside** the indicator bar, to its right, in the label column (the same way the percentage label sits to the right of the battery), vertically centred on the track. It never overlaps the bar. It is in the same colour as the bar fill (`--secondary-text-color` when idle).
  - Shows the net power as an absolute value. Direction is shown by the bar, not a sign.
  - Numbers are formatted with the number locale above, e.g. `1,2 kW` in German.
  - Below 1 kW (`< 1000 W`): whole watts, e.g. `850 W`.
  - 1 kW and above: kilowatts with one decimal, e.g. `1.2 kW`, `5.0 kW`. The kW value is rounded in integer watts to the nearest 100 W, half-up (`Math.round(w / 100) / 10`), then formatted with `minimumFractionDigits: 1, maximumFractionDigits: 1`. So 1150 W → `1.2 kW` and 1250 W → `1.3 kW`, with no binary-float surprises.
  - Round to whole watts first, then pick the unit, so 999.6 W shows `1.0 kW`, not `1000 W`.
  - Idle: `0 W`.
  - Hidden together with the bar.
- **Power unavailable:** when every configured power entity is `unavailable` / `unknown` / non-numeric, the bar shows the track with no fill and the power label shows `—` in `--disabled-text-color`. If at least one is numeric, the others count as `0` as usual.
- **Unsupported power unit:** checked at render time. If a configured power entity reports a unit other than `W`, `kW` or none, the card shows a warning in place of the indicator bar, e.g. `"Unsupported unit 'A' for sensor.home_battery_charge_power (use W or kW)"`. The battery itself still renders.
- **Unavailable / unknown battery level** (including any non-numeric state):
  - The outline is drawn in `--disabled-text-color` with no fill.
  - The percentage label shows HA's translated `Unavailable` / `Unknown` text (via `hass.localize`). This text is always shown in the percentage slot, even when `show_percentage` is `false`.
  - Tap still opens more-info.
- **Entity not found:**
  - `entity` missing from `hass.states`: the whole card is replaced by the warning `Entity not available: <entity id>`. The card is then not interactive: no `role="button"`, no `tabindex`, and tapping does nothing.
  - `charging_entity` / `discharging_entity` missing from `hass.states`: the warning `Entity not available: <entity id>` is shown in place of the indicator bar (same slot as the unsupported-unit warning). The battery still renders.
- **Several power-entity warnings:** one warning per problem entity, stacked in the indicator bar slot, in config order (charging, then discharging). Warnings span the full content width, and while they are shown the label column is sized as if no power entity were configured. For the same entity, "Entity not available" comes before "Unsupported unit". The unit check runs whatever the entity's state is, including `unavailable` / `unknown`.
- Card warnings are rendered with `<ha-alert alert-type="warning">`.
- Card warnings (unsupported unit, entity not available) are in English only.

```
+-------------------------------------------+
|  Home Battery                             |
|  ┌──────────────────────────────┐         |
|  │██████████████                │▌  50%   |
|  └──────────────────────────────┘         |
|  [       ■■■■■■■|               ]   1.2 kW|
+-------------------------------------------+
```

## 5. Thresholds & Colors

| Band | Condition | Colour (theme variable, fallback) |
|------|-----------|-----------------------------------|
| Low | `level < low_threshold` | `--error-color` (`#db4437`) |
| Medium | `low_threshold <= level < high_threshold` | `--warning-color` (`#ffa600`) |
| High | `level >= high_threshold` | `--success-color` (`#43a047`) |

- `level` here is the rounded integer shown in the percentage label, so the label and colour always agree (19.6 shows `20%` and is *medium*).
- Boundaries are as above. With defaults, 19% = low, 20% = medium, 50% = high (matches the design).
- Indicator bar and power label colours: charging `--success-color`, discharging `--error-color`, idle `--secondary-text-color`. These are independent of the level band.
- Use theme variables so the card works in light and dark themes.
- Fallbacks for the other theme variables (HA's default light-theme values): `--primary-color` `#03a9f4`, `--secondary-background-color` `#e5e5e5`, `--secondary-text-color` `#727272`, `--disabled-text-color` `#bdbdbd`.

## 6. Interactions

- **Tap:** runs `tap_action` (default `more-info`, which opens the entity's more-info dialog with the level history graph). Dispatched by firing HA's native `hass-action` event (`fireEvent(this, 'hass-action', { config, action: 'tap' })`), which HA 2024.11+ handles for every action type, including `perform-action`, `assist`, confirmation and haptics. `handleAction` from `custom-card-helpers` is not used, because it can't run `perform-action` or `assist`.
- Hold and double-tap are not supported. There are no `hold_action` / `double_tap_action` keys.
- With `tap_action: { action: none }` the card is not interactive: no `role="button"`, no `tabindex`, and no pointer cursor (see §9).

## 7. Visual Editor

- Provide `battery-card-editor` (same pattern as `example-card-editor`).
- Fields:
  - Entity picker, filtered to battery sensors.
  - Charging entity picker and discharging entity picker, filtered to `device_class: power` sensors.
  - Max power number input in watts (`> 0`). Always shown; marked required when a power entity is set.
  - Name.
  - Show-name and show-percentage toggles.
  - Low and high threshold number inputs with range limits.
  - Tap action, using HA's `ui_action` selector, defaulting to `more-info`.
- The form shows default values, but the editor only saves keys the user actually changed, so minimal configs stay minimal (toggling a field must not write e.g. `show_name: true` or `low_threshold: 20` unless the user set it).
- No custom inline validation in the editor; invalid combinations rely on the `setConfig` errors, which HA shows in the preview.
- `getStubConfig` picks the first sensor with `device_class: battery`, falling back to the first sensor.

## 8. Sizing

- Masonry view: the battery fills the available width, with a body aspect ratio of 3 : 1. The ratio applies to the body outline only; the terminal cap is extra. Height follows from width, plus the indicator bar when shown.
  - The body is capped at 120px tall. Above that it stops growing, and the whole group (body, terminal cap and label column, with the indicator bar row below) is centred horizontally as one block, so the labels stay in one column. The indicator bar still matches the body width.
- Sections view: the card height is fixed by `rows`. The battery shrinks to fit the available height and is centred horizontally; the indicator bar still matches the battery body's width.
  - If the available height can't fit everything, the title is hidden first, then the power label row when it sits below the bar (below 200px wide); the value stays in the bar's `aria-label`. The battery body then keeps a minimum height of 16px, and the card clips rather than letting elements overlap.
- `getCardSize()`: 2 (masonry), 3 when the indicator bar is shown. This does not change when the power label moves below the bar at narrow widths.
- `getGridOptions()`: `{ columns: 6, rows: 2, min_columns: 3, min_rows: 1 }`; `min_rows` is `2` when a power entity is configured.
- Below 200px wide (the card's content width, measured with a `ResizeObserver` on the card, not a viewport media query):
  - The percentage label moves below the battery, centred, so the body keeps more width.
  - The power label moves below the indicator bar, centred, so the track keeps more width.
  - With both labels moved, the battery body and the track take the full width (the body still leaves room for the terminal cap).

## 9. Accessibility

- The card has `role="button"` and is keyboard-focusable. Enter and Space trigger the tap action.
  - Its `aria-label` is a full summary, because the children of a `button` are not announced: e.g. "Home Battery, 50%, Discharging 1.2 kW", "Home Battery, 50%" (no power entity), or "Home Battery, Unavailable". The name (§3 fallback rules) is always included, even when `show_name` is `false`.
  - Enter and Space fire the same `hass-action` event as a tap (§6).
  - With `tap_action: { action: none }`, the card has no `role="button"` and no `tabindex` (see §6).
- Battery element: `role="meter"`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow`. These meter roles stay on the inner elements for tooling, but the card's own `aria-label` is what screen readers rely on.
  - When the level is unavailable / unknown: omit `aria-valuenow` and set `aria-valuetext="Unavailable"` / `"Unknown"`.
- Battery `aria-label`, e.g. "Home Battery 50%".
- Indicator bar: `role="meter"` with `aria-label` using the same formatting as the power label, e.g. "Discharging 1.2 kW" / "Charging 800 W" / "Idle" / "Power unavailable".
  - `aria-valuemin = -max_power`, `aria-valuemax = max_power`, `aria-valuenow` = the rounded net watts clamped to that range, and `aria-valuetext` = the same text as the `aria-label`.
  - When power is unavailable, omit `aria-valuenow`.
- Language of accessible text: "Unavailable" / "Unknown" use `hass.localize` (`state.default.unavailable` / `state.default.unknown`), both in the visible label and in ARIA. "Charging", "Discharging", "Idle" and "Power unavailable" are English only for now.
- Status is not conveyed by colour alone: the percentage and power value are shown as text, and power direction is shown by the bar's side (left / right of centre).

## 10. Registration & code structure

- Add `BATTERY_CARD_NAME` / `BATTERY_CARD_EDITOR_NAME` to `src/const.ts`.
- Add `BatteryCardConfig` to `src/types.ts`.
- Import the card in `src/index.ts` and call `registerCard` with a name, description and `preview: true`.
- Put the pure logic (power resolution, unit conversion, label formatting, band selection) in a separate module with no Lit / DOM dependency, so it can be unit tested.
- Minimum supported Home Assistant version: 2024.11, stated in `README.md`.
- Bump the version to `0.2.0` in both `package.json` and `CARD_VERSION` in `src/const.ts` (they must match).

## 11. Acceptance Criteria

Verification: the pure logic is covered by unit tests run with Vitest (added as a dev dependency with an `npm test` script). Layout, themes and the editor are checked manually in a Home Assistant instance.

- [ ] Card renders with minimal config (`entity` only), with no indicator bar
- [ ] Clear error when `entity` is missing, thresholds are invalid, or `max_power` is missing / invalid while a power entity is set
- [ ] Colour bands are correct at the boundaries (e.g. 19 / 20 / 49 / 50 with defaults), using the rounded level
- [ ] Solid fill width is correct, using the rounded level (0% and 0.4% → no fill, 1% → thin sliver, 50% → half, 100% → full body)
- [ ] Battery level outside 0–100 is clamped
- [ ] Percentage label is on the battery row, right of the terminal cap
- [ ] Power label is outside the indicator bar, to its right, left-aligned in the same column as the percentage label; the track still ends where the battery body ends
- [ ] Battery body and track widths do not change when the power value changes
- [ ] A long translated Unavailable text (e.g. German `Nicht verfügbar`) does not push the label column past 40% of the card width; it wraps, then truncates
- [ ] Power-entity warnings span the full card width
- [ ] In RTL languages the layout is mirrored but charging still fills right and discharging left
- [ ] Indicator bar: charging fills right in green, discharging fills left in red, idle shows no fill
- [ ] Indicator bar scales with `max_power` and clamps at full half-width
- [ ] Net power: both sensors > 0 gives `charging − discharging`; a rounded net of 0 W is idle; ±0.5 W rounds to ±1 W (half away from zero)
- [ ] Power label shows `W` below 1000 W and `kW` from 1000 W (e.g. 999 W → `999 W`, 1000 W → `1.0 kW`, 1150 W → `1.2 kW`, 1250 W → `1.3 kW`)
- [ ] Numbers use the HA locale's decimal separator and respect the user's `number_format` setting (including `none`)
- [ ] Several power-entity warnings stack in config order, "Entity not available" before "Unsupported unit"
- [ ] Indicator bar meter exposes `aria-valuemin` / `aria-valuemax` / `aria-valuenow` / `aria-valuetext`; `aria-valuenow` is omitted when power is unavailable
- [ ] Fill width changes animate (300ms), with no animation under `prefers-reduced-motion: reduce`
- [ ] In masonry view the battery body is no taller than 120px
- [ ] The editor saves only keys the user changed
- [ ] Sensors reporting in `kW` are converted to watts correctly; sensors with no unit are treated as watts; unit matching is case-insensitive
- [ ] A power sensor with an unsupported unit (including `MW`) shows a warning in place of the indicator bar
- [ ] Works with only `charging_entity`, only `discharging_entity`, or both
- [ ] One power entity `unavailable` / `unknown` is treated as 0; all configured power entities unavailable shows an empty track and a `—` power label
- [ ] Handles `unavailable` / `unknown` / non-numeric battery level, showing the text even when `show_percentage` is `false`
- [ ] Missing `entity` replaces the card with `Entity not available: <entity id>`; a missing power entity shows that warning in place of the indicator bar
- [ ] Battery outline is a single 2px `--primary-color` line with no glow; the terminal cap is a separate outlined rectangle with a 4px gap
- [ ] `perform-action` and `assist` tap actions work (via the `hass-action` event)
- [ ] Card `aria-label` summarises name, level and power; with `tap_action: none` the card is not a button and not focusable
- [ ] Percentage uses the locale's percent format (e.g. `50 %` in German)
- [ ] Updates live when the battery or either power entity changes
- [ ] Works in light and dark themes
- [ ] Enter and Space trigger the tap action
- [ ] Below 200px wide, the percentage moves below the battery and the power label moves below the indicator bar
- [ ] Visual editor works (including the tap action field), and the card appears in the "Add card" picker
- [ ] Unit tests for the pure logic pass with `npm test`
- [ ] Documented in `README.md` with minimal and full YAML examples, including the note that the battery level is assumed to be a 0–100 percentage and its unit is not checked, and the minimum HA version (2024.11)

## 12. Open Questions

None in this document; see `REQUIREMENTS.questions.md`.

### Resolved
- Power source: two separate sensors (`charging_entity`, `discharging_entity`). No single signed sensor.
- Units: values below 1 kW are shown in W, the rest in kW (one decimal).
- One `max_power` limit for both charging and discharging (renamed from `max_charging_power` before release).
- The current power value is shown outside the indicator bar, to its right, in the same column as the percentage label (changed from inside the bar).
- State of charge is a single solid fill, not segments.
- Power is calculated in watts internally; a power sensor with no unit is treated as watts.
- Sensor units are checked at render time, not in `setConfig`.
- The percentage label sits on the battery row, right of the terminal cap.
- A missing entity shows `Entity not available: <entity id>`.
- Direction always comes from the rounded net power; no separate deadband.
- No charging mockup is needed: charging mirrors discharging.
- Hold and double-tap actions are not supported.
- Battery outline: single 2px `--primary-color` line, 8px / 4px radii, 4px padding, no glow.
- A missing power entity shows a warning in place of the indicator bar; a missing `entity` replaces the whole card.
- All power entities unavailable shows `—` instead of idle `0 W`.
- The card's `aria-label` is a full summary; `tap_action: none` removes the button role and focus.
- `min_rows` is 2 when a power entity is set; at small heights the title hides first, battery body min 16px.
- Unavailable / unknown text is always shown, even with `show_percentage: false`.
- The editor includes `tap_action`.
- `max_power` without a power entity is ignored.
- The percentage uses the locale's percent format.
- The 200px breakpoint is the card's own width (`ResizeObserver`).
- The 3 : 1 aspect ratio excludes the terminal cap.
- Minimum HA version: 2024.11.
- Tap actions fire HA's native `hass-action` event instead of `handleAction`, so `perform-action` and `assist` work.
- The battery fill uses the rounded level, like the label and colour.
- Net power rounds half away from zero; kW values round to the nearest 100 W, half-up, in integer watts.
- Number formatting respects HA's `number_format` setting via `numberFormatToLocale`.
- Several power-entity warnings stack in config order; the unit check runs regardless of state.
- Terminal cap: a separate 2px outlined rectangle with a 4px gap, 40% / 6% of body height (min 6px wide).
- Typography: title 16px/500, percentage 20px/500, power label 12px/16px line height.
- Masonry battery body is capped at 120px tall.
- Indicator bar meter exposes ±`max_power` as its range.
- Unavailable / Unknown are localized; other ARIA strings are English for now.
- Warnings use `<ha-alert>`; a missing `entity` makes the card non-interactive.
- Name falls back to the entity id; an empty `name` is unset; the name is always in the `aria-label`.
- 300ms width transitions, off under `prefers-reduced-motion`.
- Fallback colours for `--primary-color`, `--secondary-background-color`, `--secondary-text-color`, `--disabled-text-color`.
- The editor saves only changed keys.
- Version bump to `0.2.0`.
- The label column has a stable, reserved width (`100%`, the label for `10 × max_power`, `—`, and unavailable text), so values never resize the battery.
- The label column is at most 40% of the card width; longer text wraps, then truncates.
- 8px gap between the terminal cap and the label column.
- Power-entity warnings span the full width; the label column is then sized as if no power entity were set.
- Above the masonry height cap, body, cap, labels and bar are centred as one block.
- Card size and `min_rows` stay the same when the power label moves below the bar; it hides after the title when height runs out.
- The power label matches the percentage's placement only; it keeps its 12px size and direction colour.
- RTL mirrors the layout but not the indicator bar direction.
