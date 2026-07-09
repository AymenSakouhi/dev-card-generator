import hljs from 'highlight.js/lib/common';
import { $ } from './dom.js';
import { CARD } from './config.js';

/**
 * Highlight a snippet. When `language` is 'auto', highlight.js guesses.
 * Falls back to escaped plaintext if a language is unknown.
 * @param {string} source
 * @param {string} language
 * @returns {{ html: string, language: string }}
 */
export function highlightCode(source, language) {
  try {
    const result =
      language === 'auto'
        ? hljs.highlightAuto(source)
        : hljs.highlight(source, { language });
    const detected = language === 'auto' ? result.language || 'text' : language;
    return { html: result.value, language: detected };
  } catch {
    const escaped = source
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return { html: escaped, language };
  }
}

/**
 * Shrink the code and gutter font-size in lock-step until the snippet fits the
 * window on both axes. Horizontal overflow is measured on the code element
 * (block, `white-space: pre`) and vertical overflow on the clipped `pre`.
 */
export function fitCode() {
  const code = $('c-code');
  const pre = code.parentElement;
  const gutter = $('c-gutter');

  const apply = (size) => {
    code.style.fontSize = `${size}px`;
    code.style.lineHeight = '1.5';
    gutter.style.fontSize = `${size}px`;
    gutter.style.lineHeight = '1.5';
  };

  let size = CARD.codeMax;
  apply(size);
  while (
    size > CARD.codeMin &&
    (code.scrollWidth > code.clientWidth + 1 || pre.scrollHeight > pre.clientHeight + 1)
  ) {
    size -= 1;
    apply(size);
  }
}

/**
 * Render the whole code window (highlighted body, title bar, gutter) from state.
 * @param {import('./state.js').DEFAULT_STATE} state
 */
export function renderCodeWindow(state) {
  const { html, language } = highlightCode(state.code, state.language);
  $('c-code').innerHTML = html;
  $('c-lang').textContent = language;
  $('c-fname').textContent = state.filename;

  const lineCount = state.code.replace(/\n$/, '').split('\n').length;
  const gutter = $('c-gutter');
  gutter.classList.toggle('hidden', !state.lineNumbers);
  gutter.textContent = state.lineNumbers
    ? Array.from({ length: lineCount }, (_, i) => i + 1).join('\n')
    : '';

  fitCode();
}
