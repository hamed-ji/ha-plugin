# HA Plugin

Custom dashboard cards and themes for [Home Assistant](https://www.home-assistant.io/).

## Contents

| Type  | Name                   | Description                                         |
| ----- | ---------------------- | --------------------------------------------------- |
| Card  | `battery-card`         | Battery level with charging / discharging power     |
| Card  | `boolean-status-card`  | Icon that lights up while an on / off entity is on  |
| Card  | `tv-card`              | TV power, what's playing on a drawn TV, volume      |
| Card  | `washing-machine-card` | Washing machine status, spinning drum, time left    |
| Theme | `example-theme`        | Light/dark theme with rounded, soft cards           |

## Development

Requirements: Node.js 20+.

```bash
npm install
npm run watch   # rebuilds dist/ha-plugin.js on every change
npm run build   # production (minified) build
npm run lint
npm test        # unit tests (Vitest)
```

To test against a real Home Assistant instance, copy (or symlink) `dist/ha-plugin.js`
into `<config>/www/` and add it as a dashboard resource. See `dev/configuration.yaml`.

## Installation

### Cards

**HACS:** add this repository as a custom repository of type *Dashboard*, then install it.

**Manual:**

1. Download `ha-plugin.js` from the latest release (or build it yourself).
2. Copy it to `<config>/www/ha-plugin.js`.
3. Settings → Dashboards → ⋮ → Resources → Add `/local/ha-plugin.js` as a *JavaScript module*.

### Themes

1. Copy the folders under `themes/` into `<config>/themes/`.
2. Add to `configuration.yaml`:
   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```
3. Restart Home Assistant (or call `frontend.reload_themes`), then pick the theme in your profile.

## Cards

### battery-card

Shows a battery's level as a solid fill coloured by band (low / medium / high), and
optionally its charging / discharging power as a bidirectional bar under the battery
(charging fills right of centre in green, discharging left in red).

Requires Home Assistant **2024.11** or newer.

Minimal:

```yaml
type: custom:battery-card
entity: sensor.phone_battery
```

Full:

```yaml
type: custom:battery-card
entity: sensor.home_battery_level
charging_entity: sensor.home_battery_charge_power       # optional, W or kW
discharging_entity: sensor.home_battery_discharge_power # optional, W or kW
max_power: 5000          # watts; required when a power entity is set
name: Home Battery       # optional, defaults to the entity's friendly name
show_name: true          # optional, default true
show_percentage: true    # optional, default true
low_threshold: 20        # optional, 0–50, level below this is low
high_threshold: 50       # optional, 50–100, level at or above this is high
tap_action:              # optional, default more-info
  action: more-info
```

Notes:

- The battery level is assumed to be a 0–100 percentage; its unit is not checked.
  Values outside 0–100 are clamped.
- Power is read from two separate sensors (one for charging, one for discharging),
  each in `W`, `kW` or without a unit (treated as `W`). Other units show a warning.
- `max_power` sets the full half-width of the bar, for both directions.

### boolean-status-card

Shows a single icon for an on / off entity: in full colour while the entity is `on`
(solid, blinking or vibrating), greyscale at 30% opacity otherwise. No text is shown.

Minimal:

```yaml
type: custom:boolean-status-card
entity: binary_sensor.front_door_person
icon: person
```

Full:

```yaml
type: custom:boolean-status-card
entity: binary_sensor.doorbell_ringing   # binary_sensor or input_boolean
icon: ringing                            # person | pet | ringing | vehicle
animation: vibrate                       # optional: solid (default) | blink | vibrate
tap_action:                              # optional, default more-info
  action: more-info
```

Icons:

| Name      | Screen-reader label |
| --------- | ------------------- |
| `person`  | Person detected     |
| `pet`     | Pet detected        |
| `ringing` | Ringing             |
| `vehicle` | Vehicle detected    |

Notes:

- `on` is active; `unavailable`, `unknown` or a missing entity show the inactive look
  plus a warning badge in the top-right corner; any other state is inactive.
- Animations only run while active, and are turned off when reduced motion is requested.
- To add an icon, drop an SVG into `src/cards/boolean-status-card/icons/` (prefix its
  `id`s with a short icon-specific prefix, and give the root `<svg>` an `aria-label`).
  `npm run build` / `npm test` regenerate the icon list; restart `npm run watch` to pick
  it up.

### tv-card

Controls a TV (`media_player`): name, a state badge, a power button, a drawn TV whose
screen shows what is playing (artwork, title, artist / app, progress), and volume
down / up and mute buttons.

Requires Home Assistant **2024.11** or newer.

Minimal:

```yaml
type: custom:tv-card
entity: media_player.living_room_tv
```

Full:

```yaml
type: custom:tv-card
entity: media_player.living_room_tv
name: Living Room TV     # optional, defaults to the entity's friendly name
show_media: true         # optional, artwork / title / progress on the screen
show_volume: true        # optional, volume row
tap_action:              # optional, default more-info
  action: more-info
```

Notes:

- `off` / `standby` show a dark screen; `unavailable` / `unknown` show the TV as
  offline; any other state as on.
- Each button only appears when the TV supports it (`supported_features`). The power
  button stays usable while offline if the TV supports turning on (e.g. Wake-on-LAN).
- Hold volume down / up to repeat. Playback controls are not part of this card.

### washing-machine-card

Shows a washing machine with its name, an *On* / *Off* badge, an illustration whose
drum turns while the machine runs, and the remaining time of the current cycle.

Requires Home Assistant **2024.11** or newer.

Minimal:

```yaml
type: custom:washing-machine-card
entity: sensor.washing_machine_status
```

Full:

```yaml
type: custom:washing-machine-card
entity: sensor.washing_machine_status                    # sensor, binary_sensor or switch
remaining_time_entity: sensor.washing_machine_time_left  # optional
name: Washing Machine    # optional, defaults to the entity's friendly name
tap_action:              # optional, default more-info
  action: more-info
```

Notes:

- `off` shows the machine as *Off*; `unavailable` / `unknown` as offline; any other
  state as *On*. The drum turns (2 s per turn) in the states `spinning`, `rinsing`,
  `running`, `detecting`, `on`, `washing`, `wash`, `rinse`, `spin` and `drying`, and
  never when reduced motion is requested.
- `remaining_time_entity` is either numeric in `s`, `min` or `h` (no unit is treated
  as minutes), or a `device_class: timestamp` sensor with the finish time, which counts
  down live. It is shown as `H:MM`, rounded up to the next minute; `-:--` means no value.

## Adding a new card

1. Create `src/cards/<my-card>/` with `<my-card>.ts`, optional `<my-card>-editor.ts`
   and `styles.ts` (use `battery-card` as a starting point).
2. Add the element names to `src/const.ts` and the config interface to `src/types.ts`.
3. Import the card in `src/index.ts` and call `registerCard(...)` for it.

## Adding a new theme

Create `themes/<my-theme>/<my-theme>.yaml`. The top-level key is the theme name.

## License

MIT
