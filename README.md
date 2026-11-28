# HA Plugin

Custom dashboard cards and themes for [Home Assistant](https://www.home-assistant.io/).

## Contents

| Type  | Name            | Description                                   |
| ----- | --------------- | --------------------------------------------- |
| Card  | `example-card`  | Shows an entity's icon, name and state        |
| Theme | `example-theme` | Light/dark theme with rounded, soft cards     |

## Development

Requirements: Node.js 20+.

```bash
npm install
npm run watch   # rebuilds dist/ha-plugin.js on every change
npm run build   # production (minified) build
npm run lint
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

### example-card

```yaml
type: custom:example-card
entity: sensor.living_room_temperature
name: Living room      # optional
icon: mdi:thermometer  # optional
show_state: true       # optional, default true
```

## Adding a new card

1. Create `src/cards/<my-card>/` with `<my-card>.ts`, optional `<my-card>-editor.ts`
   and `styles.ts` (copy `example-card` as a starting point).
2. Add the element names to `src/const.ts` and the config interface to `src/types.ts`.
3. Import the card in `src/index.ts` and call `registerCard(...)` for it.

## Adding a new theme

Create `themes/<my-theme>/<my-theme>.yaml`. The top-level key is the theme name.

## License

MIT
