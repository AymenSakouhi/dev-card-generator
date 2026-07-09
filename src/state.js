/**
 * A tiny observable store. Controls call `setState` with a partial patch;
 * every subscriber (in practice, the card renderer) is notified. There is no
 * framework here on purpose: the app is small and a single render pass is
 * cheap, so a flat object plus a listener set is enough.
 */

/** @typedef {'statement'|'code'} CardType */
/** @typedef {'portrait'|'square'} Ratio */
/** @typedef {'cover'|'contain'} ImageFit */

export const DEFAULT_STATE = {
  type: /** @type {CardType} */ ('statement'),
  theme: 'ember',
  ratio: /** @type {Ratio} */ ('portrait'),
  highlightColor: '#22c55e',

  // Text content (hydrated from the DOM on boot)
  eyebrow: '',
  headline: '',
  handle: '',
  code: '',
  filename: '',
  language: 'auto',

  // Code card
  lineNumbers: true,

  // Background image (all inert until an image is uploaded)
  bgImage: /** @type {string|null} */ (null),
  imgFit: /** @type {ImageFit} */ ('cover'),
  imgPosition: 'center',
  imgOpacity: 1,
  scrim: 0.65,
  textPanel: 0,
};

const state = { ...DEFAULT_STATE };
const listeners = new Set();

/** @returns {typeof DEFAULT_STATE} the live state object (read-only by convention) */
export function getState() {
  return state;
}

/**
 * Merge a partial patch into state and notify subscribers.
 * @param {Partial<typeof DEFAULT_STATE>} patch
 */
export function setState(patch) {
  Object.assign(state, patch);
  listeners.forEach((fn) => fn(state));
}

/**
 * Register a subscriber. Returns an unsubscribe function.
 * @param {(state: typeof DEFAULT_STATE) => void} fn
 */
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
