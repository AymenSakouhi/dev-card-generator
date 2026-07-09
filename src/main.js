import './styles.css';
import 'highlight.js/styles/atom-one-dark.css';

import { subscribe, getState } from './state.js';
import { render } from './render.js';
import { initControls } from './controls.js';

// Bind the panel (this also hydrates state from the initial markup) before we
// subscribe, so hydration does not trigger an extra render pass.
initControls();
subscribe(render);

// Initial paint.
render(getState());
