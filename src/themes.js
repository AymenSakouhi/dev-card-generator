/**
 * Card themes. `bg` is any valid CSS background value (solid or gradient) and
 * doubles as the swatch color. `text` is the default text color when no image
 * scrim or panel forces white. The accent color is chosen separately by the
 * user via the highlight color picker, so it does not live here.
 */
export const THEMES = {
  slate: { bg: 'linear-gradient(160deg,#1b1f2e 0%,#0f1219 100%)', text: '#eef0f7' },
  ember: { bg: 'linear-gradient(155deg,#ff7a45 0%,#ef4d23 100%)', text: '#fff6ef' },
  signal: { bg: 'linear-gradient(150deg,#3a2fb5 0%,#6d3be0 100%)', text: '#f2eeff' },
  midnight: { bg: 'linear-gradient(160deg,#0f2a43 0%,#071522 100%)', text: '#e6f0f7' },
  bone: { bg: '#ede8de', text: '#16161a' },
};
