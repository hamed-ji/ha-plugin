import { css, CSSResultGroup } from 'lit';
import { tokens } from './tokens';

export { tokens };

/**
 * Styles shared by all cards. Every card starts its `static styles` with
 * `sharedStyles`, which also brings in the design tokens (`./tokens.ts`).
 * Colours come from `--hap-*` tokens so the cards follow the user's theme.
 */
const baseStyles = css`
  :host {
    display: block;
  }

  ha-card {
    height: 100%;
    box-sizing: border-box;
  }

  ha-card:focus-visible {
    outline: 2px solid var(--hap-focus-ring);
  }

  .warning {
    padding: 16px;
    color: var(--hap-error);
  }

  .name {
    color: var(--hap-text);
    font-weight: var(--hap-font-weight-medium);
  }

  .secondary {
    color: var(--hap-text-secondary);
  }

  /*
   * Status chip: a small pill with an optional leading dot. Set
   * --hap-chip-color on the chip (usually to a semantic token).
   */
  .chip {
    --hap-chip-color: var(--hap-text-secondary);
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 20px;
    padding: 0 8px;
    border-radius: var(--hap-radius-pill);
    font-size: var(--hap-font-size-chip);
    font-weight: var(--hap-font-weight-bold);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    line-height: 20px;
    color: var(--hap-chip-color);
    background: color-mix(in srgb, var(--hap-chip-color) 14%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--hap-chip-color) 35%, transparent);
  }

  .chip .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 6px currentColor;
  }

  /* Shared animations. Cards must turn them off under prefers-reduced-motion. */
  @keyframes hap-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.35;
    }
  }

  /* Moves a 24px-wide repeating stripe pattern by one period. */
  @keyframes hap-stripes {
    from {
      background-position: 0 0;
    }
    to {
      background-position: 24px 0;
    }
  }
`;

export const sharedStyles: CSSResultGroup = [tokens, baseStyles];
