import { css } from 'lit';

/**
 * The shell's link-as-button look. Sizes are in `--u`, the navigator's base
 * font size, so they scale with it. A host defines `--u`.
 */
export default css`
  .ia-button {
    min-height: calc(3 * var(--u));
    box-sizing: border-box;
    outline: none;
    cursor: pointer;
    color: var(--primaryTextColor, #fff);
    line-height: normal;
    border-radius: calc(0.4 * var(--u));
    text-align: center;
    vertical-align: middle;
    font-size: calc(1.4 * var(--u));
    font-family: inherit;
    display: inline-block;
    padding: calc(0.6 * var(--u)) calc(1.2 * var(--u));
    border: 1px solid transparent;
    white-space: nowrap;
    user-select: none;
  }

  .ia-button.link {
    min-height: unset;
    text-decoration: none;
  }

  .ia-button:disabled,
  .ia-button.disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .ia-button.primary {
    background-color: var(--primaryCTAFill, #194880);
    border-color: var(--primaryCTABorder, #c5d1df);
  }
`;
