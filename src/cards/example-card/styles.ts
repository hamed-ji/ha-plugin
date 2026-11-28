import { css } from 'lit';

export const exampleCardStyles = css`
  ha-card {
    cursor: pointer;
    padding: 16px;
  }

  ha-card:focus-visible {
    outline: 2px solid var(--primary-color);
  }

  .content {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  ha-state-icon {
    --mdc-icon-size: 32px;
    color: var(--state-icon-color, var(--primary-color));
  }

  .info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .name,
  .state {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .state {
    font-size: 1.4em;
    color: var(--primary-text-color);
  }
`;
