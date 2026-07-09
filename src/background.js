import { THEMES } from './themes.js';
import { $ } from './dom.js';

/**
 * Build the bottom-weighted scrim gradient used behind text over an image.
 * @param {number} intensity 0..1
 * @returns {string} CSS gradient
 */
function buildScrim(intensity) {
  const top = (intensity * 0.55).toFixed(2);
  const bottom = intensity.toFixed(2);
  return (
    `linear-gradient(to bottom, rgba(0,0,0,${top}) 0%, rgba(0,0,0,0) 24%, ` +
    `rgba(0,0,0,0) 46%, rgba(0,0,0,${bottom}) 100%)`
  );
}

/**
 * Apply the card's layered background: the theme color/gradient is always the
 * base (so it shows through transparent images), an optional image layer sits
 * on top with its own opacity and fit, and a scrim and/or text panel provide
 * legibility. Text color follows the theme unless legibility aids force white.
 * @param {import('./state.js').DEFAULT_STATE} state
 */
export function applyBackground(state) {
  const theme = THEMES[state.theme];
  const card = $('card');
  const bgLayer = $('c-bg-layer');
  const scrim = $('c-scrim');

  card.style.background = theme.bg;
  card.style.backgroundSize = '';
  card.style.backgroundPosition = '';

  if (!state.bgImage) {
    bgLayer.style.backgroundImage = 'none';
    scrim.style.background = 'none';
    card.classList.remove('has-panel');
    card.style.color = theme.text;
    return;
  }

  bgLayer.style.backgroundImage = `url("${state.bgImage}")`;
  bgLayer.style.backgroundSize = state.imgFit;
  bgLayer.style.backgroundPosition = state.imgPosition;
  bgLayer.style.opacity = String(state.imgOpacity);

  scrim.style.background = state.scrim > 0 ? buildScrim(state.scrim) : 'none';

  card.style.setProperty('--panel-bg', `rgba(0,0,0,${state.textPanel})`);
  card.classList.toggle('has-panel', state.textPanel > 0);
  card.style.color = state.scrim > 0 || state.textPanel > 0 ? '#ffffff' : theme.text;
}
