# Dev Card Generator

A fast, client-side generator for LinkedIn cards. Write a statement or paste a
code snippet, style it, and export a print-quality PNG. Everything runs in the
browser. No accounts, no uploads, no backend.

## Features

- **Two card types.** Statement cards (a headline with an optional highlighted
  word) and code cards (a syntax-highlighted editor window).
- **Auto language detection.** Powered by highlight.js, with a manual override
  for TypeScript, Python, Rust, Go, and more.
- **Auto-fit.** Long headlines and long snippets scale down to fit the frame in
  both dimensions instead of clipping.
- **Background images.** Upload any image. Transparent PNGs composite over the
  theme color; photos fill edge to edge. Control fit, position, and opacity.
- **Legibility controls.** A gradient scrim and a text panel keep text readable
  over busy images, each independently adjustable.
- **Themes and accent color.** Five themes plus a dedicated highlight/accent
  color picker.
- **PNG export at 2x.** Exports match the preview, sized for the LinkedIn feed
  (4:5 or 1:1).

## Tech

Vanilla JavaScript with ES modules, bundled by Vite. Two runtime dependencies:
`highlight.js` for syntax highlighting and `html2canvas` for PNG export. No UI
framework.

## Local development

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Deploy

### GitHub Pages (default)

Pushing to `main` builds and deploys automatically via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). One-time setup:
in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**. The
workflow sets Vite's `base` to `/<repo>/` so assets resolve under the project
subpath.

### Vercel (alternative)

The project is a standard Vite app, so Vercel detects it automatically.

1. In the Vercel dashboard, choose New Project and import this repo.
2. Vercel detects the Vite preset. Build command `vite build`, output `dist`.
3. Deploy. Vercel serves from root, so no `base` override is needed —
   `BASE_PATH` stays unset and defaults to `/`.

Or via CLI: `npm i -g vercel && vercel --prod`.

## Project structure

```
index.html            Markup only (no inline styles or scripts)
src/
  main.js             Entry: imports styles, wires controls, subscribes render
  state.js            Observable store (getState / setState / subscribe)
  themes.js           Theme tokens
  config.js           Sizing constants
  dom.js              $(id) helper
  controls.js         Binds the control panel to the store
  render.js           The only module that writes to the card DOM
  background.js       Theme base, image layer, scrim, text panel
  code.js             Highlighting, gutter, fit-to-window
  text.js             Highlight markup parsing and auto-fit
  exporter.js         html2canvas PNG export
  styles.css          All styles
```

The data flow is one-directional: controls write to state, state notifies
subscribers, and the renderer redraws the card. Nothing else touches the card
DOM.

## License

MIT. See [LICENSE](./LICENSE).
