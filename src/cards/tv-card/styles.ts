import { css } from 'lit';

/**
 * TV card: header (name, status chip, power button), a drawn TV whose screen
 * shows the media, and a volume row. The TV area is a size container so the
 * TV fits both the card width and the height left after the header and the
 * volume row, keeping a 16:9 screen.
 */
export const tvCardStyles = css`
  :host {
    height: 100%;
    /* Card-local aliases of the shared tokens (src/styles/tokens.ts). */
    --tv-lit-screen: color-mix(in srgb, var(--hap-primary) 35%, var(--hap-device-screen-off));
    --tv-hover-bg: color-mix(in srgb, var(--hap-text) 8%, transparent);
    --tv-pressed-bg: color-mix(in srgb, var(--hap-text) 12%, transparent);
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

  /* ---------- Header ---------- */

  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 0 0 auto;
    min-height: 40px;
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

  .chip {
    max-width: 50%;
    overflow: hidden;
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

  /* ---------- Buttons ---------- */

  .icon-button {
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    /* 40px: minimum touch target from the requirements. */
    width: 40px;
    height: 40px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--hap-text);
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color var(--hap-duration) var(--hap-easing),
      color var(--hap-duration) var(--hap-easing),
      opacity var(--hap-duration) var(--hap-easing);
  }

  .icon-button:hover:not(:disabled) {
    background: var(--tv-hover-bg);
  }

  .icon-button:active:not(:disabled) {
    background: var(--tv-pressed-bg);
  }

  .icon-button:focus-visible {
    outline: 2px solid var(--hap-focus-ring);
    outline-offset: 2px;
  }

  .icon-button:disabled {
    cursor: default;
    opacity: var(--hap-opacity-disabled);
  }

  .power.power-on {
    color: var(--hap-on);
  }

  .power.power-off {
    color: var(--hap-off);
  }

  /* ---------- TV ---------- */

  .tv-area {
    flex: 1 1 0;
    min-height: 0;
    container: tv-area / size;
    display: flex;
    align-items: center;
    justify-content: center;
    /* Room for the floating shadow under the TV. */
    padding-bottom: 18px;
    box-sizing: border-box;
  }

  /*
   * Bezel: 2.5% of the TV width on the top and sides, 3.75% chin (1.5×).
   * TV height = 0.95 × 9/16 + 0.0625 = 0.596875 × width, so the width that
   * fits the area's height is height / 0.596875 ≈ 167.54cqh.
   */
  .tv {
    position: relative;
    width: min(100cqw, 167.54cqh);
    padding: 2.5% 2.5% 3.75%;
    box-sizing: border-box;
    border-radius: var(--hap-radius-lg);
    background: var(--hap-device-bezel);
    box-shadow:
      var(--hap-device-shadow),
      inset 0 0 0 1px var(--hap-highlight-soft);
  }

  @container tv-area (max-height: 48px) {
    .tv {
      display: none;
    }
  }

  @container tv-area (max-height: 120px) {
    .subtitle,
    .progress {
      display: none;
    }
  }

  .screen {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    box-sizing: border-box;
    overflow: hidden;
    border: 2px solid var(--hap-device-rim);
    border-radius: var(--hap-radius-sm);
    background: var(--hap-device-screen-off);
    color: var(--hap-device-screen-text);
  }

  .screen > * {
    position: absolute;
    inset: 0;
  }

  .lit {
    background: var(--tv-lit-screen);
    opacity: 0;
    transition: opacity var(--hap-duration-slow) var(--hap-easing);
  }

  .lit.show {
    opacity: 1;
  }

  .artwork {
    width: 100%;
    height: 100%;
    object-fit: cover;
    animation: tv-fade-in var(--hap-duration-slow) var(--hap-easing);
  }

  @keyframes tv-fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .scrim {
    top: auto;
    height: 60%;
    background: var(--hap-device-scrim);
  }

  .center {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 8px;
    box-sizing: border-box;
    text-align: center;
    animation: tv-fade-in var(--hap-duration-slow) var(--hap-easing);
  }

  .center ha-icon {
    --mdc-icon-size: 32px;
  }

  .offline-icon {
    color: var(--hap-unavailable);
  }

  .caption {
    top: auto;
    display: flex;
    flex-direction: column;
    padding: 8px 10px 10px;
    box-sizing: border-box;
    text-align: start;
  }

  .center .lines {
    display: flex;
    flex-direction: column;
    max-width: 100%;
  }

  .title,
  .subtitle {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
  }

  .title {
    font-size: var(--hap-font-size-title);
    font-weight: var(--hap-font-weight-medium);
    line-height: 20px;
  }

  .subtitle {
    font-size: var(--hap-font-size-label);
    line-height: 16px;
    opacity: 0.85;
  }

  .progress {
    top: auto;
    height: 3px;
    background: var(--hap-highlight-soft);
  }

  .progress-fill {
    height: 100%;
    background: var(--hap-primary);
  }

  .sheen {
    pointer-events: none;
    background: linear-gradient(
      118deg,
      var(--hap-highlight-soft) 0%,
      color-mix(in srgb, var(--hap-highlight-soft) 30%, transparent) 46%,
      transparent 46.5%
    );
  }

  /* ---------- Volume row ---------- */

  .volume {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    flex: 0 0 auto;
  }

  .volume-value {
    min-width: 56px;
    text-align: center;
    color: var(--hap-text);
    font-size: var(--hap-font-size-label);
    font-weight: var(--hap-font-weight-medium);
    font-variant-numeric: tabular-nums;
  }

  @media (prefers-reduced-motion: reduce) {
    .icon-button,
    .lit {
      transition: none;
    }
    .artwork,
    .center {
      animation: none;
    }
  }
`;
