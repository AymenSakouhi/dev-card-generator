import { $ } from './dom.js';
import { THEMES } from './themes.js';
import { setState, getState } from './state.js';
import { downloadPng } from './exporter.js';

/**
 * Wire the control panel to the store. Control handlers own the panel's own UI
 * (active classes, expanded groups, value labels) and push data changes into
 * state; the renderer reacts to state and owns the card. This keeps the two
 * DOM regions cleanly separated.
 */
export function initControls() {
  buildThemeSwatches();
  hydrateFromInputs();
  bindTextInputs();
  bindTypeToggle();
  bindLineNumbers();
  bindRatio();
  bindColorPicker();
  bindBackgroundImage();
  bindImageControls();
  bindDownload();
}

/** Seed state with the initial values already present in the markup. */
function hydrateFromInputs() {
  setState({
    eyebrow: $('eyebrow').value,
    headline: $('headline').value,
    handle: $('handle').value,
    code: $('code').value,
    filename: $('fname').value,
    language: $('lang').value,
  });
}

function buildThemeSwatches() {
  const container = $('themes');
  Object.entries(THEMES).forEach(([key, theme]) => {
    const swatch = document.createElement('div');
    swatch.className = `swatch${key === getState().theme ? ' active' : ''}`;
    swatch.style.background = theme.bg;
    swatch.dataset.key = key;
    swatch.addEventListener('click', () => {
      setState({ theme: key });
      container
        .querySelectorAll('.swatch')
        .forEach((el) => el.classList.toggle('active', el.dataset.key === key));
    });
    container.appendChild(swatch);
  });
}

function bindTextInputs() {
  const map = { eyebrow: 'eyebrow', headline: 'headline', handle: 'handle', code: 'code', fname: 'filename' };
  Object.entries(map).forEach(([id, key]) => {
    $(id).addEventListener('input', (e) => setState({ [key]: e.target.value }));
  });
  $('lang').addEventListener('change', (e) => setState({ language: e.target.value }));
}

function bindTypeToggle() {
  const seg = $('type-seg');
  seg.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      const { type } = button.dataset;
      setState({ type });
      seg.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === button));
      $('statement-fields').classList.toggle('hidden', type !== 'statement');
      $('code-fields').classList.toggle('hidden', type !== 'code');
    });
  });
}

function bindLineNumbers() {
  const toggle = $('linenums');
  toggle.addEventListener('click', () => {
    const lineNumbers = !getState().lineNumbers;
    setState({ lineNumbers });
    toggle.classList.toggle('on', lineNumbers);
  });
}

function bindRatio() {
  document.querySelectorAll('.ratio-btn').forEach((button) => {
    button.addEventListener('click', () => {
      setState({ ratio: button.dataset.ratio });
      document.querySelectorAll('.ratio-btn').forEach((b) => b.classList.toggle('active', b === button));
    });
  });
}

function bindColorPicker() {
  $('hl-color').addEventListener('input', (e) => {
    setState({ highlightColor: e.target.value });
    $('hl-hex').textContent = e.target.value.toUpperCase();
  });
}

function bindBackgroundImage() {
  $('bg-upload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setState({ bgImage: reader.result });
      $('bg-name').textContent = file.name;
      $('bg-remove').classList.remove('hidden');
      $('bg-controls').classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  });

  $('bg-remove').addEventListener('click', () => {
    setState({ bgImage: null });
    $('bg-name').textContent = 'none';
    $('bg-remove').classList.add('hidden');
    $('bg-controls').classList.add('hidden');
    $('bg-upload').value = '';
  });
}

function bindImageControls() {
  const fitSeg = $('fit-seg');
  fitSeg.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      setState({ imgFit: button.dataset.fit });
      fitSeg.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === button));
    });
  });

  bindSlider('opacity', 'imgOpacity', 'opacity-val');
  bindSlider('scrim', 'scrim', 'scrim-val');
  bindSlider('textpanel', 'textPanel', 'textpanel-val');

  $('imgpos').addEventListener('change', (e) => setState({ imgPosition: e.target.value }));
}

/**
 * Bind a 0..100 range input to a 0..1 state value and its percentage label.
 * @param {string} inputId
 * @param {string} stateKey
 * @param {string} labelId
 */
function bindSlider(inputId, stateKey, labelId) {
  $(inputId).addEventListener('input', (e) => {
    setState({ [stateKey]: e.target.value / 100 });
    $(labelId).textContent = `${e.target.value}%`;
  });
}

function bindDownload() {
  $('download').addEventListener('click', () => downloadPng(getState()));
}
