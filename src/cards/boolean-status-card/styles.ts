import { css } from 'lit';

/**
 * One icon, centred: a square whose side is the card's shorter side minus the
 * 8px padding on each side (container query units on `.content`). The 8px
 * padding also leaves room for the ±2px vibrate travel.
 */
export const booleanStatusCardStyles = css`
  :host {
    height: 100%;
    /* Card-local aliases of the shared tokens (src/styles/tokens.ts). */
    --bsc-badge: var(--hap-warning);
    --bsc-opacity-disabled: var(--hap-opacity-disabled);
  }

  ha-card {
    position: relative;
    overflow: hidden;
  }

  ha-card.interactive {
    cursor: pointer;
  }

  .content {
    box-sizing: border-box;
    height: 100%;
    /* 8px padding: required by the layout rules (REQUIREMENTS §4.4). */
    padding: 8px;
    container-type: size;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Masonry view sizes cards by content: use the getCardSize() height (2 × 50px). */
  ha-card.masonry .content {
    height: 100px;
  }

  .icon {
    flex: none;
    width: min(100cqw, 100cqh);
    height: min(100cqw, 100cqh);
  }

  .icon svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .icon.disabled,
  .icon.unavailable {
    opacity: var(--bsc-opacity-disabled);
    filter: grayscale(1);
  }

  /* No fade on first render: transitions are enabled once the card is ready. */
  ha-card.ready .icon {
    transition:
      opacity var(--hap-duration) var(--hap-easing),
      filter var(--hap-duration) var(--hap-easing);
  }

  .icon.active.blink {
    animation: bsc-blink var(--hap-duration-blink) ease-in-out infinite;
  }

  .icon.active.vibrate {
    animation: bsc-vibrate var(--hap-duration-vibrate) linear infinite;
  }

  /* Unavailable badge: 25% of the icon side, 16–24px; never greyscaled or faded. */
  .badge {
    --bsc-badge-size: clamp(16px, calc(min(100cqw, 100cqh) * 0.25), 24px);
    position: absolute;
    top: 8px;
    inset-inline-end: 8px;
    display: flex;
    width: var(--bsc-badge-size);
    height: var(--bsc-badge-size);
    --mdc-icon-size: var(--bsc-badge-size);
    color: var(--bsc-badge);
  }

  /* 100% → disabled opacity → 100%, 500ms each way. */
  @keyframes bsc-blink {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: var(--bsc-opacity-disabled);
    }
  }

  /* 4 shakes of 0.25s (1s), then 0.5s still: one 1.5s loop. */
  @keyframes bsc-vibrate {
    0%,
    16.667%,
    33.333%,
    50%,
    66.667%,
    100% {
      transform: translateX(0);
    }
    4.167%,
    20.833%,
    37.5%,
    54.167% {
      transform: translateX(2px);
    }
    12.5%,
    29.167%,
    45.833%,
    62.5% {
      transform: translateX(-2px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .icon.active.blink,
    .icon.active.vibrate {
      animation: none;
    }

    ha-card.ready .icon {
      transition: none;
    }
  }
`;
