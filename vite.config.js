import { defineConfig } from 'vite'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'

const root = dirname(fileURLToPath(import.meta.url))
const pages = [
  'index', 'product', 'product-aiot', 'product-drone', 'product-energy', 'product-digital',
  'solutions', 'cases', 'news', 'about', 'contact'
]

/** 轻量 HTML 片段包含：<!-- @include header.html --> */
function htmlInclude() {
  return {
    name: 'html-include',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/<!--\s*@include\s+([\w./-]+)\s*-->/g, (_, p) =>
          fs.readFileSync(resolve(root, 'src/partials', p), 'utf8')
        )
      }
    }
  }
}

export default defineConfig({
  plugins: [htmlInclude()],
  server: { port: 5188 },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(root, `${p}.html`)]))
    }
  }
})
