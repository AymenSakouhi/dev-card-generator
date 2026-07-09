/**
 * Convert `**word**` markup into a colored span, escaping HTML first so user
 * input can never inject markup.
 * @param {string} text
 * @param {string} color
 * @returns {string} HTML string
 */
export function parseHighlight(text, color) {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped.replace(/\*\*(.+?)\*\*/g, `<span style="color:${color}">$1</span>`);
}

/**
 * Shrink an element's font-size until its content fits its parent box in both
 * dimensions, or the minimum size is reached.
 * @param {HTMLElement} el
 * @param {number} maxPx
 * @param {number} minPx
 * @returns {number} the resolved font-size in px
 */
export function fitText(el, maxPx, minPx) {
  const parent = el.parentElement;
  let size = maxPx;
  el.style.fontSize = `${size}px`;
  while (
    size > minPx &&
    (el.scrollHeight > parent.clientHeight || el.scrollWidth > parent.clientWidth)
  ) {
    size -= 1;
    el.style.fontSize = `${size}px`;
  }
  return size;
}
