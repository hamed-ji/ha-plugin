import { css } from 'lit';

/**
 * Washing machine card: title row with a status chip, a centred 160 × 180
 * illustration drawn with tokens, and a remaining-time row.
 */
export const washingMachineCardStyles = css`
  :host {
    height: 100%;
    /* Card-local aliases of the shared tokens (src/styles/tokens.ts). */
    --wm-body-top: color-mix(in srgb, var(--hap-track) 35%, var(--hap-surface));
    --wm-body-bottom: color-mix(in srgb, var(--hap-track) 92%, black);
    --wm-shade: var(--hap-text);
    --wm-edge: color-mix(in srgb, var(--hap-text) 16%, transparent);
    --wm-metal-light: color-mix(in srgb, var(--hap-track) 45%, white);
    --wm-metal-mid: color-mix(in srgb, var(--hap-track) 88%, black);
    --wm-metal-dark: color-mix(in srgb, var(--hap-track) 60%, black);
    --wm-gasket: color-mix(in srgb, var(--hap-track) 30%, black);
    --wm-glass-centre: color-mix(in srgb, var(--hap-track) 70%, black);
    --wm-glass-edge: color-mix(in srgb, var(--hap-track) 30%, black);
    --wm-display: color-mix(in srgb, var(--hap-track) 12%, black);
    --wm-water: var(--hap-primary);
  }

  ha-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
    background: var(--hap-surface);
  }

  ha-card.interactive {
    cursor: pointer;
  }

  /* ---------- Title row ---------- */

  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 0 0 auto;
  }

  .header .name {
    flex: 1 1 auto;
    min-width: 0;
    font-size: var(--hap-font-size-title);
    line-height: 24px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .badge-on {
    --hap-chip-color: var(--hap-on);
  }

  .badge-off {
    --hap-chip-color: var(--hap-off);
  }

  .badge-offline {
    --hap-chip-color: var(--hap-unavailable);
  }

  /* ---------- Illustration ---------- */

  .illustration {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: filter var(--hap-duration) var(--hap-easing);
  }

  /* Off / offline: grayscale machine; the (empty) drum is 60% transparent. */
  .illustration.disabled {
    filter: grayscale(1);
  }

  .illustration.disabled .drum {
    opacity: 0.4;
  }

  /* Never scales up; scales down (keeping its aspect ratio) below 160px. */
  .illustration svg {
    display: block;
    width: 100%;
    max-width: 160px;
    height: auto;
    aspect-ratio: 160 / 180;
    max-height: 100%;
  }

  /* Gradient stops (see the <defs> in the card's SVG). */
  .s-body-top {
    stop-color: var(--wm-body-top);
  }

  .s-body-bottom {
    stop-color: var(--wm-body-bottom);
  }

  .s-sheen {
    stop-color: var(--hap-highlight);
  }

  .s-shade {
    stop-color: var(--wm-shade);
  }

  .s-metal-light {
    stop-color: var(--wm-metal-light);
  }

  .s-metal-mid {
    stop-color: var(--wm-metal-mid);
  }

  .s-metal-dark {
    stop-color: var(--wm-metal-dark);
  }

  .s-glass-centre {
    stop-color: var(--wm-glass-centre);
  }

  .s-glass-edge {
    stop-color: var(--wm-glass-edge);
  }

  /* Cabinet */
  .wm-floor {
    fill: color-mix(in srgb, var(--wm-shade) 14%, transparent);
  }

  .wm-foot {
    fill: var(--wm-metal-dark);
  }

  .wm-body {
    fill: url(#wm-g-body);
  }

  .wm-panel {
    fill: color-mix(in srgb, var(--wm-shade) 5%, transparent);
  }

  .wm-side {
    fill: url(#wm-g-side);
  }

  .wm-outline {
    fill: none;
    stroke: var(--wm-edge);
  }

  .wm-seam {
    stroke: var(--wm-edge);
  }

  .wm-sheen-line {
    stroke: var(--hap-highlight);
  }

  /* Control panel */
  .wm-drawer {
    fill: color-mix(in srgb, var(--wm-shade) 4%, transparent);
    stroke: var(--wm-edge);
  }

  .wm-drawer-grip {
    fill: color-mix(in srgb, var(--wm-shade) 22%, transparent);
  }

  .wm-display {
    fill: var(--wm-display);
  }

  .wm-display-glass {
    fill: var(--hap-highlight-soft);
    opacity: 0.5;
  }

  .wm-display-icon {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-metal-light) 45%, transparent);
    stroke-width: 0.8;
  }

  .wm-led {
    fill: var(--hap-off);
  }

  .state-on .wm-led {
    fill: var(--hap-on);
    filter: drop-shadow(0 0 1.5px var(--hap-on));
  }

  .state-on .wm-display-icon:first-of-type {
    stroke: var(--hap-on);
  }

  .wm-tick {
    stroke: var(--wm-edge);
    stroke-width: 1;
    stroke-linecap: round;
  }

  .wm-knob-shadow,
  .wm-door-shadow {
    fill: color-mix(in srgb, var(--wm-shade) 18%, transparent);
  }

  .wm-chrome {
    fill: url(#wm-g-chrome);
    stroke: var(--wm-edge);
    stroke-width: 0.5;
  }

  .wm-chrome-rev {
    fill: url(#wm-g-chrome-rev);
  }

  .wm-knob-mark {
    stroke: var(--wm-metal-dark);
    stroke-width: 2;
    stroke-linecap: round;
  }

  /* Door and drum */
  .wm-gasket {
    fill: var(--wm-gasket);
  }

  .wm-glass {
    fill: url(#wm-g-glass);
  }

  .wm-holes {
    fill: url(#wm-holes);
  }

  .wm-hole {
    fill: color-mix(in srgb, black 45%, transparent);
  }

  .wm-drum-back {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-metal-light) 25%, transparent);
    stroke-width: 1.5;
  }

  .wm-baffle {
    fill: var(--wm-metal-mid);
    stroke: var(--wm-metal-dark);
    stroke-width: 0.5;
  }

  .wm-gloss {
    fill: var(--hap-highlight);
  }

  .wm-gloss-soft {
    fill: var(--hap-highlight-soft);
  }

  /* Water */
  .wm-water {
    fill: color-mix(in srgb, var(--wm-water) 20%, transparent);
  }

  .wm-water-line {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-water) 40%, white);
    stroke-width: 0.8;
  }

  .wm-foam {
    fill: color-mix(in srgb, var(--hap-highlight) 70%, transparent);
    stroke: var(--hap-highlight);
    stroke-width: 0.4;
  }

  .wm-bubble {
    fill: var(--hap-highlight-soft);
    stroke: var(--hap-highlight);
    stroke-width: 0.5;
  }

  /* Laundry: each garment sets --wm-cloth; folds and sheen are shades of it. */
  .cloth.c-1 {
    --wm-cloth: var(--hap-decor-1);
  }

  .cloth.c-2 {
    --wm-cloth: var(--hap-decor-2);
  }

  .cloth.c-3 {
    --wm-cloth: var(--hap-decor-3);
  }

  .cloth.c-neutral {
    --wm-cloth: var(--wm-metal-light);
  }

  .cloth .fabric {
    fill: var(--wm-cloth);
    stroke: color-mix(in srgb, var(--wm-cloth) 70%, black);
    stroke-width: 0.6;
    stroke-linejoin: round;
  }

  .cloth .fold {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-cloth) 65%, black);
    stroke-width: 0.9;
    stroke-linecap: round;
    opacity: 0.8;
  }

  .cloth .sheen {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-cloth) 45%, white);
    stroke-width: 1.1;
    stroke-linecap: round;
  }

  .cloth .stripe {
    fill: none;
    stroke: color-mix(in srgb, var(--wm-cloth) 40%, white);
    stroke-width: 1.4;
  }

  .cloth .stripe-fill {
    fill: color-mix(in srgb, var(--wm-cloth) 40%, white);
  }

  /*
   * The drum turns around the door centre (80, 99 in SVG units). It keeps its
   * angle when it stops: the animation is paused, not removed.
   */
  .drum {
    transform-box: view-box;
    transform-origin: 80px 99px;
    animation: wm-spin 2s linear infinite;
    animation-play-state: paused;
    transition: opacity var(--hap-duration) var(--hap-easing);
  }

  .drum.rotating {
    animation-play-state: running;
  }

  @keyframes wm-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  /* ---------- Remaining time ---------- */

  .remaining {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--hap-text-secondary);
  }

  .remaining ha-icon {
    --mdc-icon-size: 20px;
  }

  .remaining-value {
    font-size: var(--hap-font-size-value);
    font-weight: var(--hap-font-weight-bold);
    color: var(--hap-text);
    font-variant-numeric: tabular-nums;
  }

  ha-card:not(.state-on) .remaining-value {
    color: var(--hap-text-secondary);
  }

  ha-alert {
    display: block;
    flex: 0 0 auto;
  }

  @media (prefers-reduced-motion: reduce) {
    .illustration {
      transition: none;
    }
    .drum {
      animation: none;
      transition: none;
    }
  }
`;
