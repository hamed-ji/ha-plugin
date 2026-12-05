import { css } from 'lit';

/**
 * Washing machine card: title row with a status chip, a centred 160 × 180
 * illustration drawn with tokens, and a remaining-time row.
 */
export const washingMachineCardStyles = css`
  :host {
    height: 100%;
    /* Card-local aliases of the shared tokens (src/styles/tokens.ts). */
    --wm-body: color-mix(in srgb, var(--hap-track) 70%, var(--hap-surface));
    --wm-panel: color-mix(in srgb, var(--hap-track) 85%, var(--hap-surface));
    --wm-edge: color-mix(in srgb, var(--hap-text) 18%, transparent);
    --wm-metal: color-mix(in srgb, var(--hap-track) 75%, black 8%);
    --wm-metal-dark: color-mix(in srgb, var(--hap-track) 55%, black 30%);
    --wm-glass: color-mix(in srgb, var(--hap-text) 55%, var(--hap-surface));
    --wm-laundry: var(--hap-primary);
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
    transition:
      filter var(--hap-duration) var(--hap-easing),
      opacity var(--hap-duration) var(--hap-easing);
  }

  .illustration.disabled {
    filter: grayscale(1);
    opacity: 0.6;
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

  .wm-shadow {
    fill: color-mix(in srgb, var(--hap-text) 12%, transparent);
  }

  .wm-body {
    fill: var(--wm-body);
  }

  .wm-panel {
    fill: var(--wm-panel);
  }

  .wm-seam {
    stroke: var(--wm-edge);
    stroke-width: 1;
  }

  .wm-drawer {
    fill: var(--wm-body);
    stroke: var(--wm-edge);
  }

  .wm-drawer-handle {
    fill: var(--wm-metal);
  }

  .wm-display {
    fill: color-mix(in srgb, var(--hap-text) 85%, var(--hap-surface));
  }

  .wm-display-dot {
    fill: var(--hap-highlight);
  }

  .wm-knob-ring {
    fill: var(--wm-metal-dark);
  }

  .wm-knob {
    fill: var(--wm-metal);
  }

  .wm-knob-mark {
    stroke: var(--wm-metal-dark);
    stroke-width: 2;
    stroke-linecap: round;
  }

  .wm-led {
    fill: var(--hap-off);
  }

  .state-on .wm-led {
    fill: var(--hap-on);
  }

  .wm-door-ring {
    fill: var(--wm-metal);
    stroke: var(--wm-edge);
  }

  .wm-door-inner {
    fill: var(--wm-metal-dark);
  }

  .wm-glass {
    fill: var(--wm-glass);
  }

  .wm-baffle {
    fill: color-mix(in srgb, var(--wm-glass) 70%, white);
  }

  .wm-hub {
    fill: color-mix(in srgb, var(--wm-glass) 80%, black);
  }

  .wm-water {
    fill: color-mix(in srgb, var(--hap-primary) 30%, transparent);
  }

  .wm-laundry-1 {
    fill: var(--wm-laundry);
  }

  .wm-laundry-2 {
    fill: color-mix(in srgb, var(--wm-laundry) 55%, white);
  }

  .wm-laundry-3 {
    fill: color-mix(in srgb, var(--wm-laundry) 70%, black);
  }

  .wm-bubble {
    fill: var(--hap-highlight);
  }

  .wm-gloss {
    fill: var(--hap-highlight);
  }

  .wm-door-handle {
    fill: var(--wm-metal-dark);
  }

  /* The drum keeps its angle when it stops: the animation is paused, not removed. */
  .drum {
    transform-box: fill-box;
    transform-origin: center;
    animation: wm-spin 2s linear infinite;
    animation-play-state: paused;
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
    }
  }
`;
