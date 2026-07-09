import { $ } from './dom.js';
import { CARD } from './config.js';
import { applyBackground } from './background.js';
import { parseHighlight, fitText } from './text.js';
import { renderCodeWindow } from './code.js';

/**
 * Draw the entire card from state. This is the only function that touches the
 * card DOM; controls never write to it directly, they only update state.
 * @param {import('./state.js').DEFAULT_STATE} state
 */
export function render(state) {
  const card = $('card');

  applyBackground(state);
  card.classList.toggle('square', state.ratio === 'square');

  $('c-eyebrow').textContent = state.eyebrow;
  $('c-handle').textContent = state.handle;
  card.querySelector('.eyebrow .dot').style.background = state.highlightColor;
  $('c-rule').style.background = state.highlightColor;

  const isCode = state.type === 'code';
  $('c-body').classList.toggle('statement', !isCode);
  $('c-headline').classList.toggle('hidden', isCode);
  $('c-window').classList.toggle('hidden', !isCode);

  if (isCode) {
    renderCodeWindow(state);
  } else {
    $('c-headline').innerHTML = parseHighlight(state.headline, state.highlightColor);
    fitText($('c-headline'), CARD.headlineMax, CARD.headlineMin);
  }
}
