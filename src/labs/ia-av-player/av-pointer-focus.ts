/**
 * Tells a button the listener clicked, and still holds focus, from one they
 * reached by keyboard. Space and Enter on the first are the player's, so Space
 * plays and pauses after a click. On the second they press the button.
 */

/** Set on a button while it has focus from a pointer */
export const POINTER_FOCUS = 'data-pointer-focus';

const hasFocus = (el: Element): boolean =>
  (el.getRootNode() as Document | ShadowRoot).activeElement === el;

function forget(e: Event): void {
  const button = e.currentTarget as Element;
  // Leaving the window blurs a button that's still the focused one.
  if (hasFocus(button)) return;
  button.removeAttribute(POINTER_FOCUS);
  button.removeEventListener('blur', forget);
}

/** Marks a button as holding focus from a pointer, if it has focus at all */
export function markPointerFocus(button: Element | null | undefined): void {
  // WebKit doesn't focus a clicked button.
  if (!button || !hasFocus(button)) return;
  button.setAttribute(POINTER_FOCUS, '');
  button.addEventListener('blur', forget);
}

/** For a `click` listener around buttons. A keyboard's click has no `detail`. */
export function notePointerClick(e: MouseEvent): void {
  if (!e.detail) return;
  const button = e
    .composedPath()
    .find(node => node instanceof HTMLButtonElement);
  markPointerFocus(button);
}

export const hasPointerFocus = (target: EventTarget | undefined): boolean =>
  target instanceof Element && target.hasAttribute(POINTER_FOCUS);

/**
 * Keeps a Space that was taken from a button from also pressing it, which
 * some browsers do as the key comes up.
 */
export function swallowRelease(e: KeyboardEvent): void {
  if (e.key !== ' ') return;
  e.composedPath()[0].addEventListener(
    'keyup',
    release => release.preventDefault(),
    { once: true },
  );
}
