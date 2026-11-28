import { css } from 'lit';

/**
 * Styles shared by all cards. Use Home Assistant theme variables so the cards
 * follow whatever theme the user has selected.
 */
export const sharedStyles = css`
  :host {
    display: block;
  }

  ha-card {
    height: 100%;
    box-sizing: border-box;
  }

  .warning {
    padding: 16px;
    color: var(--error-color);
  }

  .name {
    color: var(--primary-text-color);
    font-weight: 500;
  }

  .secondary {
    color: var(--secondary-text-color);
  }
`;
