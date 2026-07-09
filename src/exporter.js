import html2canvas from 'html2canvas';
import { $ } from './dom.js';

/**
 * Turn arbitrary text into a safe filename slug.
 * @param {string} text
 * @param {string} [fallback]
 * @returns {string}
 */
function slugify(text, fallback = 'card') {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || fallback
  );
}

/**
 * Rasterize the card to a 2x PNG and trigger a download. Waits for fonts so
 * the export matches the preview.
 * @param {import('./state.js').DEFAULT_STATE} state
 */
export async function downloadPng(state) {
  const button = $('download');
  button.disabled = true;
  button.textContent = 'Rendering...';
  try {
    await document.fonts.ready;
    const canvas = await html2canvas($('card'), {
      scale: 2,
      backgroundColor: null,
      useCORS: true,
    });
    const source = state.type === 'code' ? state.filename : state.headline;
    const link = document.createElement('a');
    link.download = `${slugify(source)}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (error) {
    alert(`Export failed: ${error.message}`);
  } finally {
    button.disabled = false;
    button.textContent = 'Download PNG';
  }
}
