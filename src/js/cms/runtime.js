/**
 * 福建中福云官网 · 前台 CMS 动态内容与配图渲染引擎
 *
 * 特点：
 *   1. 未修改字段零 DOM 操作，100% 保持原静态首屏速度与视觉样式；
 *   2. 使用 sessionStorage 缓存最近一次配置，跨页跳转几乎零延迟；
 *   3. 静默拉取最新 /api/cms/content，版本变化时即时更新并派发事件通知富模块。
 */

import { getPageSchema, resolveCurrentPageId } from './schema.js'

const CACHE_KEY = 'zfy_cms_cache_v1'
let fetchPromise = null
let latestContent = null
const listeners = new Set()

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function isSafeMediaUrl(url) {
  if (typeof url !== 'string') return false
  const s = url.trim()
  return (
    s.startsWith('/') ||
    s.startsWith('https://') ||
    s.startsWith('http://') ||
    s.startsWith('data:image/')
  )
}

export function isSafeHref(url) {
  if (typeof url !== 'string') return false
  const s = url.trim()
  return (
    s.startsWith('/') ||
    s.startsWith('#') ||
    s.startsWith('https://') ||
    s.startsWith('http://') ||
    s.startsWith('tel:') ||
    s.startsWith('mailto:')
  )
}

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object') return parsed
  } catch {}
  return null
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {}
}

function applySingleElement(el, field, val) {
  const attr = field.attr || 'text'
  if (attr === 'src') {
    if (isSafeMediaUrl(val)) el.setAttribute('src', val.trim())
    return
  }
  if (attr === 'href') {
    if (isSafeHref(val)) el.setAttribute('href', val.trim())
    return
  }
  if (attr === 'lines') {
    el.innerHTML = val
      .split(/\r?\n/)
      .map((line) => escHtml(line))
      .join('<br/>')
    return
  }
  if (attr === 'metric') {
    const parts = val.split('|')
    if (parts.length >= 2) {
      el.innerHTML = `${escHtml(parts[0])}<sup>${escHtml(parts.slice(1).join('|'))}</sup>`
    } else {
      el.textContent = val
    }
    return
  }
  if (attr === 'afterSpan') {
    const badge = el.querySelector('span')
    if (badge) {
      el.innerHTML = `${badge.outerHTML}${escHtml(val)}`
    } else {
      el.textContent = val
    }
    return
  }
  if (attr === 'phone') {
    const digits = val.replace(/[^\d+]/g, '')
    if (el.tagName === 'A' && digits) {
      el.setAttribute('href', `tel:${digits}`)
    }
    const svg = el.querySelector('svg')
    if (svg) {
      el.innerHTML = `${svg.outerHTML} ${escHtml(val)}`
    } else {
      el.textContent = val
    }
    return
  }
  el.textContent = val
}

function applyPageOverrides(pageId, overrides) {
  if (!overrides || typeof overrides !== 'object') return
  const schema = getPageSchema(pageId)
  if (!schema) return

  for (const sec of schema.sections || []) {
    for (const field of sec.fields || []) {
      const val = overrides[field.key]
      if (typeof val !== 'string' || val === '') continue
      if (!field.selector) continue
      const targets = field.all
        ? [...document.querySelectorAll(field.selector)]
        : [document.querySelector(field.selector)].filter(Boolean)
      for (const el of targets) {
        applySingleElement(el, field, val)
      }
    }
  }
}

export function applyCmsToDom(content) {
  if (!content || typeof content !== 'object') return
  const overrides = content.overrides || {}
  applyPageOverrides('global', overrides)
  const pageId = resolveCurrentPageId()
  if (pageId && pageId !== 'global') {
    applyPageOverrides(pageId, overrides)
  }
}

export function onCmsReady(cb) {
  if (typeof cb !== 'function') return
  listeners.add(cb)
  if (latestContent) {
    try {
      cb(latestContent)
    } catch (err) {
      console.error('[cms/listener]', err)
    }
  }
}

function emitCms(content) {
  latestContent = content
  applyCmsToDom(content)
  for (const cb of listeners) {
    try {
      cb(content)
    } catch (err) {
      console.error('[cms/listener]', err)
    }
  }
}

export function initCmsRuntime() {
  // 1. 先立即应用 sessionStorage 缓存（零闪动）
  const cached = readCache()
  if (cached && cached.version > 0) {
    emitCms(cached)
  }

  // 2. 静默拉取服务端最新版本
  if (!fetchPromise) {
    fetchPromise = fetch('/api/cms/content', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.ok) return null
        const normalized = {
          version: Number(data.version) || 0,
          updatedAt: data.updatedAt || '',
          overrides: data.overrides || {},
          collections: data.collections || {}
        }
        writeCache(normalized)
        if (!cached || cached.version !== normalized.version || normalized.version > 0) {
          emitCms(normalized)
        }
        return normalized
      })
      .catch(() => null)
  }
  return fetchPromise
}
