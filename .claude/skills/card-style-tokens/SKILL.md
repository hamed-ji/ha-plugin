---
name: card-style-tokens
description: Define, apply and audit the shared design tokens (colours, status and state colours, effects, radii, font sizes, motion) in src/styles/tokens.ts that every card must use. Use when creating or restyling a card, choosing a colour for a state, adding a new colour or visual token, or when asked to check cards for hard-coded colours or inconsistent styling.
argument-hint: [audit|apply|add-token] [card-name|token-name]
---

# Card style tokens

Arguments: `$ARGUMENTS`. The first word is the mode: `audit` (default when empty), `apply` or `add-token`. The rest is a card name (folder under `src/cards/`) or, for `add-token`, the token to add.

## Where things live

| File | Role |
|------|------|
| `src/styles/tokens.ts` | **Single source of truth.** Every `--hap-*` token, mapped to an HA theme variable with HA's default light-theme value as fallback. The header comment is the token table: keep it in sync. |
| `src/styles/shared-styles.ts` | `sharedStyles` = tokens + base styles + shared patterns (`.chip`, `.chip .dot`, focus ring, `hap-pulse` and `hap-stripes` keyframes). |
| `src/cards/<card>/styles.ts` | Card styles. Uses tokens; may define card-local aliases. |
| `scripts/check-style-tokens.mjs` | The automatic check. `npm run lint:styles` (also part of `npm run lint`, so CI runs it). |

Read `src/styles/tokens.ts` before choosing any colour, radius, font size or duration.

## Rules

1. **Styles order.** Every card has `static styles = [sharedStyles, <card>Styles]`. `sharedStyles` brings the tokens; never import `tokens` on its own into a card.
2. **No literal colours in cards.** No hex, `rgb()`/`rgba()`, `hsl()` or named colours in `src/cards/**` (styles or inline `style=` in templates). Allowed: `transparent`, `currentColor`, and `white`/`black` only inside `color-mix()` (for lighter/darker shades of a token).
3. **No HA theme variables in cards.** `--primary-color`, `--error-color`, `--state-icon-color`, `--secondary-background-color`, ... are read only in `tokens.ts`, always with a fallback. Cards use the `--hap-*` token that maps them.
4. **Pick the semantic token, not the raw colour.** A card's state colour comes from the semantic group, so the same meaning looks the same in every card:
   - value bands low / medium / high / no reading → `--hap-level-low|medium|high|none`
   - flow into the device (charging, import) / out (discharging, export) / idle → `--hap-flow-in|out|idle`
   - on / off → `--hap-on|off`; unavailable or unknown → `--hap-unavailable`
   - colourful details in illustrations that carry no meaning (e.g. laundry) → `--hap-decor-1|2|3`
   - dark device hardware that looks the same in every theme (TV bezel, rim, off screen, drop shadow, text scrim and on-screen text) → `--hap-device-*`
   - body text / secondary text / tracks and wells / focus ring → `--hap-text`, `--hap-text-secondary`, `--hap-track`, `--hap-focus-ring`
   - Use `--hap-success|warning|error|info` directly only for real status messages, not card states.
   If no semantic token fits, add one (`add-token`) rather than reusing a status colour with a different meaning.
5. **Card-local variables are aliases.** A card may define its own prefixed variables (e.g. `--bc-level`), but their value must be a `var(--hap-*)` or another alias, never a literal. Do not end their names in `-color` (the check treats `--*-color` as an HA variable).
6. **Tints and glows** are `color-mix(in srgb, var(--token) N%, transparent)`, never a new rgba. Sunken tracks use `--hap-shadow-inset`; gloss uses `--hap-highlight` / `--hap-highlight-soft`.
7. **Shape, type, motion.** Radii use `--hap-radius-*`; font sizes and weights use `--hap-font-*`; transitions use `var(--hap-duration) var(--hap-easing)` (`--hap-duration-slow` for ambient changes). Line heights, paddings and other geometry that layout code measures or computes stay literal in the card, with a comment saying why.
8. **Shared patterns.** Status pills use `.chip` (set `--hap-chip-color` to a semantic token) and `.chip .dot`; pulsing uses `hap-pulse`, moving stripes `hap-stripes`. Don't copy these into a card. A pattern a second card needs moves to `shared-styles.ts`.
9. **Reduced motion.** Every `animation` and `transition` in a card is switched off under `@media (prefers-reduced-motion: reduce)`.
10. **Light and dark.** Colours must read well on both HA default themes. Check text on tinted backgrounds against the card's `ui-design/` mockups (light and dark).
11. **Requirements win on values, tokens win on wiring.** If a card's REQUIREMENTS.md names an HA variable (e.g. "`--success-color`"), use the token that maps it. If it asks for a colour no token maps, add a token; don't hard-code it.

## Mode: audit [card-name]

Report only; change nothing unless the user asks.

1. Run `npm run lint:styles` (or `node scripts/check-style-tokens.mjs <card-name>`). It finds hex/colour functions, direct HA theme variables, named colours in `styles.ts`, and animations with no reduced-motion override.
2. Then review by reading the files, for what the script can't see:
   - card-local variables with a literal value, or aliases of the wrong meaning (e.g. a "charging" colour aliased to `--hap-success` instead of `--hap-flow-in`)
   - literal radii, font sizes, font weights or durations where a token exists (excluding geometry the layout code depends on)
   - transitions not covered by the reduced-motion block
   - copies of shared patterns (chip, pulse, stripes) or a pattern now used by two cards that should move to `shared-styles.ts`
   - tokens in `tokens.ts` not listed in its header table, or listed but missing
3. Report each finding as `file:line → problem → suggested token or fix`, grouped by card, with the script's output stated plainly.

## Mode: apply <card-name>

Move a card onto the tokens without changing how it looks.

1. Read `tokens.ts`, `shared-styles.ts`, the card's `styles.ts`, its template (inline `style=` attributes) and its `REQUIREMENTS.md` "Thresholds & Colors" section.
2. Replace each literal or HA variable per the rules. Keep visual output identical: same colour, same alpha (e.g. `rgba(255,255,255,0.35)` → `color-mix(in srgb, var(--hap-highlight) 78%, transparent)` when `--hap-highlight` is 0.45 alpha), same durations. If a value has no token and is used by only this card, keep it as a card-local alias of the nearest token or propose `add-token`; ask the user if the visible result would change.
3. Remove styles that `sharedStyles` now provides (chip, focus ring, shared keyframes).
4. Verify: `npm run build`, `npm run lint` (includes the style check), `npm test`, `npx prettier --check "src/**/*.ts"`.
5. Report the files changed, the check results, and anything the user should eyeball in Home Assistant (light and dark theme).

## Mode: add-token <name>

1. Name it `--hap-<group>-<meaning>` (groups: base colour, status, `level`, `flow`, `on/off`, effects, `radius`, `font`, `duration`). Name by meaning, not by colour (`--hap-flow-in`, not `--hap-green`).
2. Add it to `tokens.ts` in its group: a colour maps to an HA theme variable with a fallback (`var(--<ha-var>, <HA default light value>)`) or aliases another `--hap-*` token. Literal colours appear only here.
3. Add it to the header table in `tokens.ts`, and to rule 4 above if it is a new semantic state.
4. Say which cards should use it, and run `npm run lint` and `npm run build`.

Changing an existing token's value changes every card: list the cards affected and ask before doing it.

Do not commit. Leave that to the user.
