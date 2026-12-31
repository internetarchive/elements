import { css } from 'lit';

/** The viewer's close button, scrubber, and the layer pictures fly in. */
export const fluidStyles = css`
  .flight {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
  }

  .flight img {
    position: absolute;
    transform-origin: 0 0;
    object-fit: contain;
    will-change: transform, opacity;
  }

  .slide-track.settling > * {
    pointer-events: none;
  }

  .viewer[data-flying] .slide-track,
  .image-area[data-scrubbing] .slide-track {
    opacity: 0;
  }

  .close {
    position: absolute;
    top: 4px;
    inset-inline-end: 4px;
    z-index: 3;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    color: var(--image-viewer-text-color, var(--true-white));
    font-size: 16px;
    cursor: pointer;
  }

  .close:focus-visible {
    outline: 2px solid rgba(255, 255, 255, 0.8);
    outline-offset: -2px;
  }

  ia-imgview-scrubber {
    flex: none;
    align-self: stretch;
    margin: 0.8rem 1.2rem 0;
  }

  @media (min-width: 890px) {
    /* Clear of the full-height previous and next buttons. */
    .close {
      inset-inline-end: 64px;
    }

    ia-imgview-scrubber {
      margin-inline: 64px;
    }
  }
`;
