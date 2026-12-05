---
name: implement-card
description: Implement a Home Assistant card from its reviewed REQUIREMENTS.md (src/cards/<card-name>/), following the repo's example-card patterns, then build, lint, test and check every acceptance criterion. Use when the user asks to implement, build or code a card whose requirements are written.
argument-hint: <card-name>
---

# Implement card

Card name: `$ARGUMENTS` (for example `battery-card`).

Resolve the requirements file as `src/cards/<card-name>/REQUIREMENTS.md`. If that folder doesn't exist but `src/cards/<card-name>-card/` does, use that. If no card name was given, or the file can't be found, list the folders under `src/cards/` and ask the user which card to implement.

The requirements file is the source of truth. It is written and refined with `/review-card-requirement` and `/apply-answers`, and usually has these sections: Purpose, Entities, Configuration (YAML), Display, Thresholds & Colors, Interactions, Visual Editor, Sizing, Accessibility, Registration & code structure, Acceptance Criteria, Open Questions. Map each section to code as described below.

## Before you start

1. Read the requirements file in full. Do not skim: exact strings, rounding rules, units, defaults and ranges matter.
2. Check that the requirements are ready:
   - If `REQUIREMENTS.questions.md` exists next to it and has any answered question, stop and tell the user to run `/apply-answers <card-name>` first.
   - If it has unanswered **Critical** questions, or the requirements' "Open Questions" section lists open items, list them and ask the user whether to answer them first or proceed on the suggested defaults. Proceed only on a clear yes.
   - Unanswered Important or Suggestion questions do not block: use their suggested defaults and list them in the Finish report.
3. Look at every image under `src/cards/<card-name>/ui-design/` (with the Read tool). Mockups show the look; when a mockup and the text disagree, the text wins (requirements often say parts of a mockup are illustrative only).
4. Read the reference implementation and shared code, and reuse them rather than writing new versions:
   - `src/cards/example-card/example-card.ts`, `example-card-editor.ts`, `styles.ts`
   - `src/utils/helpers.ts` (`registerCard`, `fireEvent`, `getEntityName`, `formatState`)
   - `src/styles/shared-styles.ts`, `src/const.ts`, `src/types.ts`, `src/index.ts`
   - `package.json`, `tsconfig.json`, `README.md`
5. If the card folder already contains code, read it and extend it. Do not overwrite existing work without asking.

## Plan

Build a short checklist before writing code:
- One item per Acceptance Criteria line, each tagged with how it will be verified: **unit test**, **build/lint**, or **manual in HA**.
- Every config key with its type, default, range and exact validation error message.
- Every user-visible and ARIA string, copied verbatim from the requirements.
- Anything the requirements leave unspecified that you must decide. Pick the simplest option consistent with the doc and record it for the Finish report. If the decision would change visible behavior in a significant way, ask the user instead.

## File layout

Under `src/cards/<card-name>/`, unless the requirements say otherwise:

| File | Contents |
|------|----------|
| `<card-name>.ts` | The `LitElement` card |
| `<card-name>-editor.ts` | The visual editor (if the requirements ask for one) |
| `styles.ts` | Card-specific `css` styles |
| `logic.ts` | Pure logic: parsing, unit conversion, rounding, formatting, thresholds/bands, validation helpers. No Lit, DOM or `hass` object dependency: pass plain values in, get plain values out |
| `logic.test.ts` | Unit tests for `logic.ts` |

Keep `REQUIREMENTS.md`, `REQUIREMENTS.questions.md` and `ui-design/` untouched.

## Implementation rules

### Card (`<card-name>.ts`)
Follow `example-card.ts`:
- `@customElement(<CARD>_NAME)`, `static styles = [sharedStyles, <card>Styles]`, `@property({ attribute: false }) hass`, `@state() _config`.
- `setConfig(config)`: validate only the config (it has no `hass`) and throw `Error` with the exact messages from the requirements. Apply defaults here, into `_config`.
- `static getConfigElement()` and `static getStubConfig(hass)` as specified.
- `getCardSize()` and `getGridOptions()` with the exact values from the Sizing section.
- `shouldUpdate`: re-render only when `_config`, any configured entity's state object, `hass.themes`, `hass.locale` (if numbers are localized) or internal `@state` change, not on every `hass` update.
- Entity not found, unavailable/unknown and non-numeric states: handle every case the requirements describe. Use `<ha-alert alert-type="warning">` for warnings if the requirements say so.
- Checks that need `hass` (units, entity existence) happen at render time, not in `setConfig`.

### Styling (`styles.ts`)
- Follow the rules in `.claude/skills/card-style-tokens/SKILL.md`. Colours, radii, font sizes and durations come from the `--hap-*` tokens in `src/styles/tokens.ts` (brought in by `sharedStyles`), never from literals or HA theme variables directly. When the requirements name an HA variable (`--success-color`), use the token that maps it; pick the semantic token for card states (`--hap-level-*`, `--hap-flow-*`, `--hap-unavailable`, ...). If the requirements need a colour or fallback no token covers, add a token first (`/card-style-tokens add-token`). `npm run lint` checks this.
- Reuse the shared patterns in `sharedStyles` (`.chip`, focus ring, `hap-pulse` / `hap-stripes` keyframes) instead of writing card copies.
- Use the exact sizes, radii, gaps and font sizes the requirements give. Text uses the theme font family.
- Transitions/animations only where specified, and disabled under `@media (prefers-reduced-motion: reduce)`.
- Width-dependent layout uses a `ResizeObserver` on the card (connect in `connectedCallback`/`firstUpdated`, disconnect in `disconnectedCallback`) when the requirements say "card width", not viewport media queries.
- For RTL, use logical properties (`margin-inline-start`, `inset-inline-end`, ...) and only force `direction: ltr` on parts the requirements say must not mirror.

### Interactions
- Tap actions: fire HA's native event, `fireEvent(this, 'hass-action', { config: this._config, action: 'tap' })`, unless the requirements say otherwise. It supports every action type on HA 2024.11+.
- An interactive card has `role="button"`, `tabindex="0"`, and handles Enter and Space like a tap (see `_handleKeyDown` in example-card). A non-interactive card (for example `tap_action: none`, or a card replaced by a warning) has none of these and no pointer cursor.

### Numbers and text
- Format numbers with `Intl.NumberFormat` and the locale from `numberFormatToLocale(hass.locale)` (`custom-card-helpers`), falling back to `en`. Respect `number_format: none` if the requirements mention it.
- Localized HA strings (for example `state.default.unavailable`) come from `hass.localize`. Other strings are used exactly as written in the requirements.
- Implement rounding exactly as specified (half-up vs half away from zero, round-then-pick-unit, integer arithmetic to avoid float surprises). Put it in `logic.ts` and test the boundary values the requirements list.

### Accessibility
- Apply every role and `aria-*` attribute from the Accessibility section, including when to omit `aria-valuenow`.
- Keep the card's `aria-label` in sync with what is shown, using the same formatting helpers as the visible labels.

### Visual editor (`<card-name>-editor.ts`)
Follow `example-card-editor.ts`: a `<ha-form>` with HA selectors (`entity` with `filter: { domain, device_class }`, `number` with `min`/`max`, `text`, `boolean`, `ui_action`, ...), `computeLabel`, and `fireEvent(this, 'config-changed', { config })`.
- If the requirements say the editor saves only keys the user changed, show defaults in the form but don't write them back: compare the form value with the previous config and drop keys whose value equals the default and weren't in the config before. (The example editor spreads defaults into `.data`, which on its own would save them.)
- Only add editor validation the requirements ask for; otherwise rely on `setConfig` errors.

### Registration
- Add `<CARD>_NAME` and `<CARD>_EDITOR_NAME` to `src/const.ts`.
- Add `<Card>Config extends LovelaceCardConfig` to `src/types.ts`.
- In `src/index.ts`, import the card file and call `registerCard({ type, name, description, preview: true })`.
- Add the `declare global { interface HTMLElementTagNameMap { ... } }` entries for the card and editor.
- If the requirements bump the version, update `package.json` `version` and `CARD_VERSION` in `src/const.ts` together.
- Document the card in `README.md`: a row in the Contents table, a section with minimal and full YAML, and any notes or minimum HA version the requirements ask for.

### Scope
- Implement what the requirements say, no more. No extra config keys, actions, animations or features.
- Don't change other cards, shared helpers' behavior, or build config beyond what this card needs. Adding a new shared helper is fine when it is generic.

## Tests

- If the requirements ask for unit tests and the repo has no test runner, add Vitest as a dev dependency (`npm install -D vitest`) and a `"test": "vitest run"` script in `package.json`. Make sure test files don't end up in the bundle and lint config still passes.
- Cover every acceptance criterion tagged **unit test**: boundary values, rounding, unit conversion, clamping, unavailable/unknown/non-numeric input, validation errors, and formatting in at least `en` and one locale with a comma decimal separator (for example `de`).
- Test `setConfig` validation through the pure validation helper if it lives in `logic.ts`, so tests don't need a DOM.

## Verify

Run each and fix every failure before finishing:

```bash
npm run build
npm run lint
npm test
```

(`npm test` only if a test script exists. `npm run lint` includes the style token check, `npm run lint:styles`.) Then run `npx prettier --check "src/**/*.ts"` and fix formatting with `npm run format` if needed.

Then walk the checklist from the Plan: for each acceptance criterion, confirm where it is satisfied (file and function, or test name). Re-read the requirements one more time, section by section, against the code to catch anything missed, especially exact strings, defaults and error messages.

Do not commit. Leave that to the user.

## Finish

Report:
- The files created and changed, one line each.
- Build, lint and test results (with counts), stated plainly; if anything still fails, say so with the output.
- Acceptance criteria: how many are covered by unit tests, how many by build/lint, and the list of those that still need a **manual check in Home Assistant** (layout, themes, RTL, editor, sizing), with the YAML to paste for testing.
- Any token you added to `src/styles/tokens.ts`.
- Every decision you made where the requirements were silent, and any suggested defaults you used from unanswered questions.
- Any requirement you could not implement, and why.
