import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** GitHub Pages project URL is `https://<user>.github.io/<repo>/` → set `BASE_PATH=/repo-name` in CI. */
function pagesBase(): string {
  const raw = process.env.BASE_PATH?.trim()
  if (!raw) return '/'
  const slug = raw.replace(/^\/+|\/+$/g, '')
  if (!slug) return '/'
  return `/${slug}/`
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: pagesBase(),
})
