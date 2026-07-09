import { defineConfig } from 'vite'

// GitHub Pages serves a project site from /<repo>/, so assets must be
// requested from that subpath. In dev and on other hosts (e.g. Vercel),
// BASE_PATH is unset and the app is served from root.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
})
