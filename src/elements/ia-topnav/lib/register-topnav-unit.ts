/**
 * Registers `--topnavUnit--` as an inherited `<length>`, so its
 * `calc(1em / 16)` is worked out once, at the `ia-topnav` host, and inherits
 * as that px length everywhere below it, nested shadow roots included.
 * Unregistered, the `em` would be resolved again against each part's own font
 * size, and the unit would compound through nested components.
 *
 * `@property` only registers at document scope, not from a shadow root's
 * stylesheet, so this is a JS call. `ia-topnav.ts` makes it when the module
 * loads, so consumers don't need to call it. It's idempotent.
 *
 * Returns `false` where `CSS.registerProperty` isn't supported (Firefox
 * before 128, Safari before 16.4). `ia-topnav` then calls
 * `resolveTopnavUnit` on each connect instead.
 */
export function registerTopnavUnit(): boolean {
  if (
    typeof CSS === 'undefined' ||
    typeof CSS.registerProperty !== 'function'
  ) {
    return false;
  }
  try {
    CSS.registerProperty({
      name: '--topnavUnit--',
      syntax: '<length>',
      inherits: true,
      initialValue: '1px',
    });
  } catch (e) {
    // Already registered by an earlier evaluation of this module (a second
    // copy, or a hot reload). Anything else is a real failure.
    if (!(e instanceof DOMException) || e.name !== 'InvalidModificationError') {
      throw e;
    }
  }
  return true;
}

/**
 * Without a registered `--topnavUnit--`, its `calc(1em / 16)` value is just a
 * stored token stream that gets re-resolved against each descendant's own
 * font-size at the point it's substituted in, so it compounds under any
 * container that sets its own font-size. This sets `--topnavUnit--` on the
 * host as an already-resolved pixel value instead, computed from the host's
 * own rendered font-size, so there's no `em` left for a descendant to
 * re-resolve. `ia-topnav` calls it where `registerTopnavUnit` returned
 * `false`.
 */
export function resolveTopnavUnit(host: HTMLElement): void {
  const fontSizePx = parseFloat(getComputedStyle(host).fontSize);
  if (Number.isNaN(fontSizePx)) return;
  host.style.setProperty('--topnavUnit--', `${fontSizePx / 16}px`);
}

let warnedFallback = false;

/**
 * @deprecated `ia-topnav` applies this itself where it's needed, so there's
 * no reason to call it. It still works, and warns once.
 */
export function applyTopnavUnitFallback(host: HTMLElement): void {
  if (!warnedFallback) {
    warnedFallback = true;
    console.warn(
      'applyTopnavUnitFallback is deprecated: ia-topnav applies it itself where it is needed.',
    );
  }
  resolveTopnavUnit(host);
}
