import { css } from 'lit';

export const batteryCardStyles = css`
  :host {
    height: 100%;
  }

  ha-card {
    display: flex;
    flex-direction: column;
    padding: 16px;
  }

  ha-card.interactive {
    cursor: pointer;
  }

  ha-card:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
  }

  .content {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    overflow: hidden;
  }

  .title {
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: var(--primary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    flex: 0 0 auto;
  }

  /* Battery body, cap, label column and indicator bar, sized as one block. */
  .group {
    display: grid;
    justify-content: center;
    align-items: center;
    row-gap: 8px;
    column-gap: 0;
    flex: 0 0 auto;
  }

  .body {
    box-sizing: border-box;
    border: 2px solid var(--primary-color, #03a9f4);
    border-radius: 8px;
    padding: 4px;
    width: 100%;
  }

  .inner {
    height: 100%;
    border-radius: 4px;
    overflow: hidden;
    background: var(--secondary-background-color, #e5e5e5);
  }

  .fill {
    height: 100%;
    border-radius: 4px;
    transition: width 300ms ease;
  }

  .band-low {
    background: var(--error-color, #db4437);
  }

  .band-medium {
    background: var(--warning-color, #ffa600);
  }

  .band-high {
    background: var(--success-color, #43a047);
  }

  .cap-cell {
    display: flex;
    align-items: center;
    padding-inline-start: 4px;
  }

  .cap {
    box-sizing: border-box;
    border: 2px solid var(--primary-color, #03a9f4);
    border-radius: 2px;
  }

  .unavailable .body,
  .unavailable .cap {
    border-color: var(--disabled-text-color, #bdbdbd);
  }

  .label {
    box-sizing: content-box;
    padding-inline-start: 8px;
    text-align: start;
    overflow: hidden;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
  }

  .narrow .label {
    padding-inline-start: 0;
    text-align: center;
    justify-self: center;
    grid-column: 1 / -1;
  }

  .percent {
    font-size: 20px;
    font-weight: 500;
    line-height: 28px;
    color: var(--primary-text-color);
  }

  .power {
    font-size: 12px;
    line-height: 16px;
  }

  .dir-charging {
    color: var(--success-color, #43a047);
  }

  .dir-discharging {
    color: var(--error-color, #db4437);
  }

  .dir-idle {
    color: var(--secondary-text-color, #727272);
  }

  .dir-unavailable {
    color: var(--disabled-text-color, #bdbdbd);
  }

  /* The indicator bar never mirrors: charging is always right of centre. */
  .track {
    direction: ltr;
    position: relative;
    box-sizing: border-box;
    width: 100%;
    height: 20px;
    border-radius: 10px;
    background: var(--secondary-background-color, #e5e5e5);
  }

  .track-inner {
    position: absolute;
    inset: 2px;
  }

  .bar-fill {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 8px;
    transition: width 300ms ease;
  }

  .bar-fill.dir-charging {
    left: 50%;
    background: var(--success-color, #43a047);
  }

  .bar-fill.dir-discharging {
    right: 50%;
    background: var(--error-color, #db4437);
  }

  .warnings {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 0 0 auto;
  }

  ha-alert {
    display: block;
  }

  .measure {
    position: absolute;
    visibility: hidden;
    pointer-events: none;
    inset-inline-start: 0;
    top: 0;
    height: 0;
    overflow: hidden;
  }

  .measure span {
    display: inline-block;
    white-space: nowrap;
  }

  @media (prefers-reduced-motion: reduce) {
    .fill,
    .bar-fill {
      transition: none;
    }
  }
`;
