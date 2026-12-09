import { css } from 'lit';

/**
 * Design tokens shared by every card: the single source of truth for colour,
 * effects, shape, typography and motion. Rules for using them live in
 * `.claude/skills/card-style-tokens/SKILL.md`; `npm run lint:styles` checks them.
 *
 * Every token maps to a Home Assistant theme variable (with HA's default
 * light-theme value as fallback) so the cards follow the user's theme. Cards
 * never read HA theme variables directly: they use `--hap-*` tokens, or a
 * card-local variable that is an alias of one.
 *
 * Token                     | Maps to / value
 * ------------------------- | -----------------------------------------------
 * Base colours
 * --hap-primary             | --primary-color (#03a9f4)
 * --hap-text                | --primary-text-color (#212121)
 * --hap-text-secondary      | --secondary-text-color (#727272)
 * --hap-disabled            | --disabled-text-color (#bdbdbd)
 * --hap-surface             | --card-background-color (#ffffff)
 * --hap-track               | --secondary-background-color (#e5e5e5)
 * --hap-divider             | --divider-color (rgba(0, 0, 0, 0.12))
 * --hap-state-icon          | --state-icon-color (--hap-primary)
 * --hap-focus-ring          | --hap-primary
 * Status colours
 * --hap-success             | --success-color (#43a047)
 * --hap-warning             | --warning-color (#ffa600)
 * --hap-error               | --error-color (#db4437)
 * --hap-info                | --info-color (#039be5)
 * Semantic states (use these, not the status colours, for card states)
 * --hap-level-low/medium/high | error / warning / success
 * --hap-level-none          | disabled (no reading)
 * --hap-flow-in             | success: energy/flow into the device (charging, import)
 * --hap-flow-out            | error: energy/flow out of the device (discharging, export)
 * --hap-flow-idle           | text-secondary
 * --hap-on / --hap-off      | success / text-secondary
 * --hap-unavailable         | disabled
 * Illustration accents (decoration only, never for states)
 * --hap-decor-1             | --blue-color (#2196f3)
 * --hap-decor-2             | --red-color (#f44336)
 * --hap-decor-3             | --amber-color (#ffc107)
 * Device illustrations (fixed: the same in light and dark themes, a TV is always dark)
 * --hap-device-bezel        | #2a2d31 (outer bezel and chin)
 * --hap-device-rim          | #5a5f66 (inner rim around the screen)
 * --hap-device-screen-off   | #1c2126 (screen when switched off)
 * --hap-device-shadow       | soft drop shadow under a floating device
 * --hap-device-scrim        | bottom gradient, transparent → 70% black (text on artwork)
 * --hap-device-screen-text  | #ffffff (text and icons on a device screen)
 * Effects
 * --hap-shadow-inset        | sunken track/well shadow
 * --hap-highlight           | translucent white for gloss/sheen
 * --hap-highlight-soft      | fainter gloss
 * Shape
 * --hap-radius-xs/sm/md/lg  | 2px / 4px / 8px / 12px
 * --hap-radius-pill         | 999px (fully rounded ends)
 * Typography
 * --hap-font-size-title     | 16px (card title)
 * --hap-font-size-value     | 20px (main value, e.g. a percentage)
 * --hap-font-size-label     | 12px (secondary values, captions)
 * --hap-font-size-chip      | 11px (chips, badges)
 * --hap-font-weight-medium  | 500
 * --hap-font-weight-bold    | 600
 * Motion
 * --hap-duration            | 300ms (state changes)
 * --hap-duration-slow       | 600ms (ambient changes)
 * --hap-easing              | ease
 * --hap-duration-blink      | 1s (one full blink cycle)
 * --hap-duration-vibrate    | 1.5s (one vibrate loop: 1s shaking + 0.5s still)
 * Opacity
 * --hap-opacity-disabled    | 0.3 (disabled / inactive illustration)
 *
 * Changing a value here changes every card: check each card after editing.
 * Line heights and layout geometry stay in the cards (layout code measures them).
 */
export const tokens = css`
  :host {
    /* Base colours */
    --hap-primary: var(--primary-color, #03a9f4);
    --hap-text: var(--primary-text-color, #212121);
    --hap-text-secondary: var(--secondary-text-color, #727272);
    --hap-disabled: var(--disabled-text-color, #bdbdbd);
    --hap-surface: var(--card-background-color, #ffffff);
    --hap-track: var(--secondary-background-color, #e5e5e5);
    --hap-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --hap-state-icon: var(--state-icon-color, var(--hap-primary));
    --hap-focus-ring: var(--hap-primary);

    /* Status colours */
    --hap-success: var(--success-color, #43a047);
    --hap-warning: var(--warning-color, #ffa600);
    --hap-error: var(--error-color, #db4437);
    --hap-info: var(--info-color, #039be5);

    /* Semantic states */
    --hap-level-low: var(--hap-error);
    --hap-level-medium: var(--hap-warning);
    --hap-level-high: var(--hap-success);
    --hap-level-none: var(--hap-disabled);
    --hap-flow-in: var(--hap-success);
    --hap-flow-out: var(--hap-error);
    --hap-flow-idle: var(--hap-text-secondary);
    --hap-on: var(--hap-success);
    --hap-off: var(--hap-text-secondary);
    --hap-unavailable: var(--hap-disabled);

    /* Illustration accents */
    --hap-decor-1: var(--blue-color, #2196f3);
    --hap-decor-2: var(--red-color, #f44336);
    --hap-decor-3: var(--amber-color, #ffc107);

    /* Device illustrations (fixed, not theme-mapped) */
    --hap-device-bezel: #2a2d31;
    --hap-device-rim: #5a5f66;
    --hap-device-screen-off: #1c2126;
    --hap-device-shadow: 0 18px 16px -12px rgba(0, 0, 0, 0.25);
    --hap-device-scrim: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
    --hap-device-screen-text: #ffffff;

    /* Effects */
    --hap-shadow-inset: inset 0 1px 3px rgba(0, 0, 0, 0.25);
    --hap-highlight: rgba(255, 255, 255, 0.45);
    --hap-highlight-soft: rgba(255, 255, 255, 0.18);

    /* Shape */
    --hap-radius-xs: 2px;
    --hap-radius-sm: 4px;
    --hap-radius-md: 8px;
    --hap-radius-lg: 12px;
    --hap-radius-pill: 999px;

    /* Typography */
    --hap-font-size-title: 16px;
    --hap-font-size-value: 20px;
    --hap-font-size-label: 12px;
    --hap-font-size-chip: 11px;
    --hap-font-weight-medium: 500;
    --hap-font-weight-bold: 600;

    /* Motion */
    --hap-duration: 300ms;
    --hap-duration-slow: 600ms;
    --hap-easing: ease;
    --hap-duration-blink: 1s;
    --hap-duration-vibrate: 1.5s;

    /* Opacity */
    --hap-opacity-disabled: 0.3;
  }
`;
