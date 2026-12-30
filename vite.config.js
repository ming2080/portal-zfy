import { defineConfig } from 'vite'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import { handleApiRequest } from './server/appointments-api.mjs'

const root = dirname(fileURLToPath(import.meta.url))
const pages = [
  'index', 'business', 'product', 'product-aiot', 'product-drone', 'product-energy', 'product-digital',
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

/** Cloudflare Pages Worker：构建后把 cloudflare/_worker.js 复制到 dist 根目录 */
function cloudflareWorker() {
  return {
    name: 'cloudflare-worker',
    apply: 'build',
    closeBundle() {
      fs.copyFileSync(resolve(root, 'cloudflare/_worker.js'), resolve(root, 'dist/_worker.js'))
    }
  }
}

export default defineConfig({
  plugins: [htmlInclude(), appointmentsApi(), cloudflareWorker()],
  server: { port: 5188 },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(root, `${p}.html`)]))
    }
  }
})
