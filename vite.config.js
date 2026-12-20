import { defineConfig } from 'vite'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import { handleApiRequest } from './server/appointments-api.mjs'

const root = dirname(fileURLToPath(import.meta.url))
const pages = [
  'index', 'product', 'product-aiot', 'product-drone', 'product-energy', 'product-digital',
  'solutions', 'cases', 'news', 'about', 'contact', 'admin'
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

/** 预约申请与管理后台 API 中间件（dev & preview 均生效） */
function appointmentsApi() {
  const middleware = async (req, res, next) => {
    try {
      const handled = await handleApiRequest(req, res)
      if (!handled) next()
    } catch (err) {
      next(err)
    }
  }
  return {
    name: 'appointments-api',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    }
  }
}

export default defineConfig({
  plugins: [htmlInclude(), appointmentsApi()],
  server: { port: 5188 },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(root, `${p}.html`)]))
    }
  }
})
