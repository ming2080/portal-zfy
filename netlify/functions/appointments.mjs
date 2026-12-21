import crypto from 'node:crypto'
import { getStore } from '@netlify/blobs'

const COOKIE_NAME = 'zfy_admin_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7
const STORE_NAME = 'zfy-appointments'
const RECORDS_KEY = 'records'
const CMS_CONTENT_KEY = 'cms:content'
const CMS_MEDIA_INDEX_KEY = 'cms:media:index'
const CMS_MEDIA_PREFIX = 'cms:media:'

const VALID_STATUSES = new Set(['pending', 'contacted', 'completed', 'archived'])
const STATUS_LABELS = {
  pending: '待跟进',
  contacted: '已联系',
  completed: '已完成',
  archived: '已归档'
}

const ALLOWED_IMAGE_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg'
}
const MAX_IMAGE_BYTES = 4 * 1024 * 1024

function getAuthConfig() {
  const adminPassword = Netlify.env.get('ADMIN_PASSWORD') || 'zfy2026'
  const sessionSecret =
    Netlify.env.get('ADMIN_SECRET') ||
    crypto.createHash('sha256').update(`zfy-portal-session:${adminPassword}`).digest('hex')
  return { adminPassword, sessionSecret }
}

function signToken(exp, secret) {
  const payload = `admin.${exp}`
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url')
  return `${payload}.${sig}`
}

function verifyToken(token, secret) {
  if (!token || typeof token !== 'string') return false
  const parts = token.split('.')
  if (parts.length !== 3 || parts[0] !== 'admin') return false
  const exp = Number(parts[1])
  if (!Number.isFinite(exp) || Date.now() > exp) return false
  const expected = signToken(exp, secret)
  const a = Buffer.from(token)
  const b = Buffer.from(expected)
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

function isAuthed(req, context, secret) {
  const cookieVal = context.cookies.get(COOKIE_NAME)
  if (cookieVal && verifyToken(cookieVal, secret)) return true
  const auth = req.headers.get('authorization') || ''
  if (auth.startsWith('Bearer ')) {
    const token = auth.slice(7).trim()
    if (verifyToken(token, secret)) return true
  }
  return false
}

function jsonResp(status, data, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  })
}

function cleanStr(val, maxLen = 200) {
  if (typeof val !== 'string') return ''
  return val.trim().slice(0, maxLen)
}

function csvCell(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ')
  return `"${s.replace(/"/g, '""')}"`
}

function formatDateTime(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso || ''
  const cn = new Date(d.getTime() + 8 * 60 * 60 * 1000)
  const pad = (n) => String(n).padStart(2, '0')
  return `${cn.getUTCFullYear()}-${pad(cn.getUTCMonth() + 1)}-${pad(cn.getUTCDate())} ${pad(cn.getUTCHours())}:${pad(cn.getUTCMinutes())}:${pad(cn.getUTCSeconds())}`
}

function makeId(records) {
  const cn = new Date(Date.now() + 8 * 60 * 60 * 1000)
  const y = cn.getUTCFullYear()
  const m = String(cn.getUTCMonth() + 1).padStart(2, '0')
  const d = String(cn.getUTCDate()).padStart(2, '0')
  const prefix = `ZFY-${y}${m}${d}-`
  const todayCount = records.filter((r) => typeof r.id === 'string' && r.id.startsWith(prefix)).length
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase()
  return `${prefix}${String(todayCount + 1).padStart(3, '0')}-${rand}`
}

function makeMediaId(ext) {
  const ts = Date.now().toString(36)
  const rand = crypto.randomBytes(4).toString('hex')
  return `m_${ts}_${rand}${ext}`
}

function computeStats(records) {
  const localToday = formatDateTime(new Date().toISOString()).slice(0, 10)
  const stats = {
    total: records.length,
    today: 0,
    pending: 0,
    contacted: 0,
    completed: 0,
    archived: 0
  }
  for (const r of records) {
    if (stats[r.status] !== undefined) stats[r.status] += 1
    if (formatDateTime(r.createdAt).slice(0, 10) === localToday) {
      stats.today += 1
    }
  }
  return stats
}

function sanitizeOverrides(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {}
  const out = {}
  for (const [k, v] of Object.entries(input)) {
    if (typeof k !== 'string' || k.length > 160) continue
    if (v === null || v === undefined) continue
    if (typeof v === 'string') out[k] = v.slice(0, 10000)
    else if (typeof v === 'number' || typeof v === 'boolean') out[k] = String(v)
  }
  return out
}

function sanitizeCollections(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {}
  const allowedKeys = new Set(['heroSlides', 'platformSteps', 'cases', 'news'])
  const out = {}
  for (const [k, v] of Object.entries(input)) {
    if (!allowedKeys.has(k)) continue
    if (Array.isArray(v)) out[k] = v.slice(0, 80)
  }
  return out
}

async function readRecords() {
  const store = getStore(STORE_NAME)
  const data = await store.get(RECORDS_KEY, { type: 'json' })
  return Array.isArray(data) ? data : []
}

async function writeRecords(records) {
  const store = getStore(STORE_NAME)
  await store.setJSON(RECORDS_KEY, records)
}

async function readCmsContent() {
  const store = getStore(STORE_NAME)
  const data = await store.get(CMS_CONTENT_KEY, { type: 'json' })
  return {
    version: Number(data?.version) || 0,
    updatedAt: typeof data?.updatedAt === 'string' ? data.updatedAt : '',
    overrides: data?.overrides && typeof data.overrides === 'object' ? data.overrides : {},
    collections: data?.collections && typeof data.collections === 'object' ? data.collections : {}
  }
}

async function writeCmsContent(content) {
  const store = getStore(STORE_NAME)
  await store.setJSON(CMS_CONTENT_KEY, content)
}

async function readMediaIndex() {
  const store = getStore(STORE_NAME)
  const data = await store.get(CMS_MEDIA_INDEX_KEY, { type: 'json' })
  return Array.isArray(data) ? data : []
}

async function writeMediaIndex(items) {
  const store = getStore(STORE_NAME)
  await store.setJSON(CMS_MEDIA_INDEX_KEY, items)
}

export default async (req, context) => {
  const url = new URL(req.url)
  const pathname = url.pathname
  const method = req.method.toUpperCase()
  const { adminPassword, sessionSecret } = getAuthConfig()

  try {
    // 0. 公开接口：获取官网动态 CMS 内容
    if (pathname === '/api/cms/content' && method === 'GET') {
      const content = await readCmsContent()
      return jsonResp(200, { ok: true, ...content }, { 'Cache-Control': 'no-cache' })
    }

    // 0b. 公开接口：读取已上传的配图
    const mediaGetMatch = pathname.match(/^\/api\/media\/([a-zA-Z0-9_.-]+)$/)
    if (mediaGetMatch && method === 'GET') {
      const id = mediaGetMatch[1]
      const store = getStore(STORE_NAME)
      const res = await store.getWithMetadata(`${CMS_MEDIA_PREFIX}${id}`, { type: 'arrayBuffer' })
      if (!res || !res.data) {
        return new Response('Not Found', { status: 404 })
      }
      const contentType = res.metadata?.contentType || 'application/octet-stream'
      const headers = {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff'
      }
      if (contentType === 'image/svg+xml') {
        headers['Content-Security-Policy'] = "default-src 'none'; sandbox"
      }
      return new Response(res.data, { status: 200, headers })
    }

    // 1. 公开接口：提交预约申请
    if (pathname === '/api/appointments' && method === 'POST') {
      const body = await req.json().catch(() => null)
      if (!body || typeof body !== 'object') {
        return jsonResp(400, { ok: false, error: '请求格式错误（需为 JSON）。' })
      }
      const name = cleanStr(body.name, 60)
      const phone = cleanStr(body.phone, 30)
      const company = cleanStr(body.company, 120)
      const role = cleanStr(body.role, 80)
      const type = cleanStr(body.type, 80) || '方案咨询与系统演示'
      const note = cleanStr(body.note, 2000)
      const interests = Array.isArray(body.interests)
        ? body.interests.map((x) => cleanStr(String(x), 60)).filter(Boolean).slice(0, 12)
        : []

      if (!name || !phone || !company) {
        return jsonResp(400, { ok: false, error: '请填写您的姓名、联系电话与单位名称。' })
      }
      if (!/^[\d+\-\s()]{7,20}$/.test(phone)) {
        return jsonResp(400, { ok: false, error: '请输入有效的联系电话。' })
      }

      const records = await readRecords()
      const nowIso = new Date().toISOString()
      const item = {
        id: makeId(records),
        name,
        phone,
        company,
        role,
        type,
        interests,
        note,
        status: 'pending',
        remark: '',
        source: cleanStr(body.source, 120) || '/contact.html',
        ip: context.ip || '',
        createdAt: nowIso,
        updatedAt: nowIso
      }

      records.unshift(item)
      await writeRecords(records)
      return jsonResp(201, { ok: true, id: item.id, createdAt: item.createdAt })
    }

    // 2. 后台登录
    if (pathname === '/api/admin/login' && method === 'POST') {
      const body = await req.json().catch(() => ({}))
      const password = typeof body.password === 'string' ? body.password : ''
      const a = Buffer.from(password)
      const b = Buffer.from(adminPassword)
      const ok = a.length === b.length && crypto.timingSafeEqual(a, b)
      if (!ok) {
        return jsonResp(401, { ok: false, error: '管理密码错误，请重试。' })
      }
      const exp = Date.now() + SESSION_TTL_MS
      const token = signToken(exp, sessionSecret)
      const maxAge = Math.floor(SESSION_TTL_MS / 1000)
      context.cookies.set({
        name: COOKIE_NAME,
        value: token,
        path: '/',
        httpOnly: true,
        sameSite: 'Lax',
        secure: url.protocol === 'https:',
        maxAge
      })
      return jsonResp(200, { ok: true, token })
    }

    // 3. 退出登录
    if (pathname === '/api/admin/logout' && method === 'POST') {
      context.cookies.delete({ name: COOKIE_NAME, path: '/' })
      return jsonResp(200, { ok: true })
    }

    // 4. 登录态检查
    if (pathname === '/api/admin/me' && method === 'GET') {
      return jsonResp(200, { ok: true, authenticated: isAuthed(req, context, sessionSecret) })
    }

    // 以下所有 /api/admin/* 均需登录态
    if (pathname.startsWith('/api/admin/')) {
      if (!isAuthed(req, context, sessionSecret)) {
        return jsonResp(401, { ok: false, error: '未登录或登录已过期，请重新登录。' })
      }

      // ===== CMS 内容管理接口 =====
      if (pathname === '/api/admin/cms/content' && method === 'GET') {
        const content = await readCmsContent()
        return jsonResp(200, { ok: true, ...content })
      }

      if (pathname === '/api/admin/cms/content' && method === 'PUT') {
        const body = await req.json().catch(() => null)
        if (!body || typeof body !== 'object') {
          return jsonResp(400, { ok: false, error: '请求格式错误（需为 JSON）。' })
        }
        const current = await readCmsContent()
        const mode = body.mode === 'replace' ? 'replace' : 'merge'

        let nextOverrides = mode === 'replace' ? {} : { ...current.overrides }
        if (body.overrides && typeof body.overrides === 'object') {
          for (const [k, v] of Object.entries(body.overrides)) {
            if (typeof k !== 'string' || k.length > 160) continue
            if (v === null || v === undefined) delete nextOverrides[k]
            else if (typeof v === 'string') nextOverrides[k] = v.slice(0, 10000)
          }
        }
        nextOverrides = sanitizeOverrides(nextOverrides)

        let nextCollections = mode === 'replace' ? {} : { ...current.collections }
        if (body.collections && typeof body.collections === 'object') {
          for (const [k, v] of Object.entries(body.collections)) {
            if (v === null) delete nextCollections[k]
            else if (Array.isArray(v)) nextCollections[k] = v.slice(0, 80)
          }
        }
        nextCollections = sanitizeCollections(nextCollections)

        const next = {
          version: (current.version || 0) + 1,
          updatedAt: new Date().toISOString(),
          overrides: nextOverrides,
          collections: nextCollections
        }
        await writeCmsContent(next)
        return jsonResp(200, { ok: true, ...next })
      }

      if (pathname === '/api/admin/cms/reset' && method === 'POST') {
        const body = await req.json().catch(() => ({}))
        const current = await readCmsContent()
        const prefixes = Array.isArray(body.prefixes) ? body.prefixes.filter((x) => typeof x === 'string') : null
        const dropCollections = Array.isArray(body.collections) ? body.collections : null

        let nextOverrides = {}
        let nextCollections = {}
        if (prefixes && prefixes.length) {
          nextOverrides = { ...current.overrides }
          for (const k of Object.keys(nextOverrides)) {
            if (prefixes.some((p) => k.startsWith(p))) delete nextOverrides[k]
          }
          nextCollections = { ...current.collections }
          if (dropCollections) {
            for (const c of dropCollections) delete nextCollections[c]
          }
        }

        const next = {
          version: (current.version || 0) + 1,
          updatedAt: new Date().toISOString(),
          overrides: nextOverrides,
          collections: nextCollections
        }
        await writeCmsContent(next)
        return jsonResp(200, { ok: true, ...next })
      }

      // ===== 媒体素材管理接口 =====
      if (pathname === '/api/admin/cms/media' && method === 'GET') {
        const items = await readMediaIndex()
        return jsonResp(200, { ok: true, items })
      }

      if (pathname === '/api/admin/cms/media' && method === 'POST') {
        const body = await req.json().catch(() => null)
        if (!body || typeof body !== 'object') {
          return jsonResp(400, { ok: false, error: '请求格式错误。' })
        }
        const contentType = cleanStr(body.contentType, 60).toLowerCase()
        const ext = ALLOWED_IMAGE_TYPES[contentType]
        if (!ext) {
          return jsonResp(400, { ok: false, error: '仅支持 JPG、PNG、WebP、GIF 或 SVG 格式图片。' })
        }
        const rawB64 = typeof body.dataBase64 === 'string' ? body.dataBase64.replace(/^data:[^;]+;base64,/, '') : ''
        if (!rawB64) {
          return jsonResp(400, { ok: false, error: '未收到图片文件内容。' })
        }
        const buf = Buffer.from(rawB64, 'base64')
        if (!buf.length || buf.length > MAX_IMAGE_BYTES) {
          return jsonResp(413, { ok: false, error: '图片体积超过 4MB 限制，请压缩后再上传。' })
        }
        const id = makeMediaId(ext)
        const store = getStore(STORE_NAME)
        await store.set(`${CMS_MEDIA_PREFIX}${id}`, buf, { metadata: { contentType } })
        const item = {
          id,
          url: `/api/media/${id}`,
          filename: cleanStr(body.filename, 120) || id,
          contentType,
          size: buf.length,
          createdAt: new Date().toISOString()
        }
        const list = await readMediaIndex()
        list.unshift(item)
        await writeMediaIndex(list)
        return jsonResp(201, { ok: true, item })
      }

      const mediaDelMatch = pathname.match(/^\/api\/admin\/cms\/media\/([a-zA-Z0-9_.-]+)$/)
      if (mediaDelMatch && method === 'DELETE') {
        const id = mediaDelMatch[1]
        const list = await readMediaIndex()
        const idx = list.findIndex((x) => x.id === id)
        if (idx === -1) {
          return jsonResp(404, { ok: false, error: '未找到该媒体文件。' })
        }
        list.splice(idx, 1)
        await writeMediaIndex(list)
        const store = getStore(STORE_NAME)
        await store.delete(`${CMS_MEDIA_PREFIX}${id}`)
        return jsonResp(200, { ok: true, id })
      }

      // ===== 预约管理接口 =====
      if (pathname === '/api/admin/appointments' && method === 'GET') {
        const all = await readRecords()
        const stats = computeStats(all)
        const status = url.searchParams.get('status') || ''
        const type = url.searchParams.get('type') || ''
        const q = (url.searchParams.get('q') || '').trim().toLowerCase()

        const items = all.filter((r) => {
          if (status && status !== 'all' && r.status !== status) return false
          if (type && type !== 'all' && r.type !== type) return false
          if (q) {
            const hay = [
              r.id, r.name, r.phone, r.company, r.role, r.type,
              ...(r.interests || []), r.note, r.remark
            ].join(' ').toLowerCase()
            if (!hay.includes(q)) return false
          }
          return true
        })

        return jsonResp(200, { ok: true, stats, items })
      }

      if (pathname === '/api/admin/appointments/export.csv' && method === 'GET') {
        const all = await readRecords()
        const status = url.searchParams.get('status') || ''
        const filtered = status && status !== 'all' ? all.filter((r) => r.status === status) : all
        const header = [
          '预约编号', '提交时间', '跟进状态', '姓名', '联系电话',
          '单位/公司', '部门/职务', '咨询类型', '关注方向', '需求简述', '内部跟进备注'
        ]
        const lines = [header.map(csvCell).join(',')]
        for (const r of filtered) {
          lines.push([
            r.id, formatDateTime(r.createdAt), STATUS_LABELS[r.status] || r.status,
            r.name, r.phone, r.company, r.role, r.type,
            (r.interests || []).join(' / '), r.note, r.remark
          ].map(csvCell).join(','))
        }
        const csv = '\uFEFF' + lines.join('\r\n')
        const dateTag = formatDateTime(new Date().toISOString()).slice(0, 10)
        return new Response(csv, {
          status: 200,
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': `attachment; filename="zfy-appointments-${dateTag}.csv"`,
            'Cache-Control': 'no-store'
          }
        })
      }

      const match = pathname.match(/^\/api\/admin\/appointments\/([^/]+)$/)
      if (match) {
        const id = decodeURIComponent(match[1])
        const records = await readRecords()
        const idx = records.findIndex((r) => r.id === id)
        if (idx === -1) {
          return jsonResp(404, { ok: false, error: '未找到该预约记录。' })
        }

        if (method === 'PATCH') {
          const body = await req.json().catch(() => ({}))
          const item = records[idx]
          if (body.status !== undefined) {
            if (!VALID_STATUSES.has(body.status)) {
              return jsonResp(400, { ok: false, error: '无效的跟进状态。' })
            }
            item.status = body.status
          }
          if (body.remark !== undefined) {
            item.remark = cleanStr(String(body.remark), 2000)
          }
          item.updatedAt = new Date().toISOString()
          await writeRecords(records)
          return jsonResp(200, { ok: true, item })
        }

        if (method === 'DELETE') {
          records.splice(idx, 1)
          await writeRecords(records)
          return jsonResp(200, { ok: true, id })
        }
      }
    }

    return jsonResp(404, { ok: false, error: '接口不存在。' })
  } catch (err) {
    console.error('[netlify/api]', err)
    return jsonResp(500, { ok: false, error: '服务器内部错误，请稍后重试。' })
  }
}

export const config = {
  path: ['/api/appointments', '/api/admin/*', '/api/cms/*', '/api/media/*']
}
