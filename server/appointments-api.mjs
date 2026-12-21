import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DATA_DIR = path.join(ROOT_DIR, 'data')
const DATA_FILE = path.join(DATA_DIR, 'appointments.json')
const CMS_FILE = path.join(DATA_DIR, 'cms-content.json')
const MEDIA_INDEX_FILE = path.join(DATA_DIR, 'media-index.json')
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads')

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'zfy2026'
const SESSION_SECRET =
  process.env.ADMIN_SECRET ||
  crypto.createHash('sha256').update(`zfy-portal-session:${ADMIN_PASSWORD}`).digest('hex')
const COOKIE_NAME = 'zfy_admin_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7 // 7 days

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
const MAX_IMAGE_BYTES = 4 * 1024 * 1024 // 4MB

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true })
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]\n', 'utf8')
}

function atomicWriteJson(filePath, data) {
  ensureStore()
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', 'utf8')
  fs.renameSync(tmp, filePath)
}

function readRecords() {
  ensureStore()
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeRecords(records) {
  atomicWriteJson(DATA_FILE, records)
}

function defaultCmsContent() {
  return {
    version: 0,
    updatedAt: '',
    overrides: {},
    collections: {}
  }
}

function readCmsContent() {
  ensureStore()
  try {
    if (!fs.existsSync(CMS_FILE)) return defaultCmsContent()
    const parsed = JSON.parse(fs.readFileSync(CMS_FILE, 'utf8'))
    return {
      version: Number(parsed?.version) || 0,
      updatedAt: typeof parsed?.updatedAt === 'string' ? parsed.updatedAt : '',
      overrides: parsed?.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {},
      collections: parsed?.collections && typeof parsed.collections === 'object' ? parsed.collections : {}
    }
  } catch {
    return defaultCmsContent()
  }
}

function writeCmsContent(content) {
  atomicWriteJson(CMS_FILE, content)
}

function readMediaIndex() {
  ensureStore()
  try {
    if (!fs.existsSync(MEDIA_INDEX_FILE)) return []
    const parsed = JSON.parse(fs.readFileSync(MEDIA_INDEX_FILE, 'utf8'))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeMediaIndex(list) {
  atomicWriteJson(MEDIA_INDEX_FILE, list)
}

function makeId(records) {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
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

function signToken(exp) {
  const payload = `admin.${exp}`
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url')
  return `${payload}.${sig}`
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return false
  const parts = token.split('.')
  if (parts.length !== 3 || parts[0] !== 'admin') return false
  const exp = Number(parts[1])
  if (!Number.isFinite(exp) || Date.now() > exp) return false
  const expected = signToken(exp)
  const a = Buffer.from(token)
  const b = Buffer.from(expected)
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

function parseCookies(req) {
  const out = {}
  const raw = req.headers.cookie || ''
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=')
    if (idx > 0) {
      const k = part.slice(0, idx).trim()
      const v = part.slice(idx + 1).trim()
      out[k] = decodeURIComponent(v)
    }
  }
  return out
}

function isAuthed(req) {
  const cookies = parseCookies(req)
  if (verifyToken(cookies[COOKIE_NAME])) return true
  const auth = req.headers.authorization || ''
  if (auth.startsWith('Bearer ')) {
    const token = auth.slice(7).trim()
    if (verifyToken(token)) return true
  }
  return false
}

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders
  })
  res.end(body)
}

function readBody(req, maxBytes = 256 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8')
      if (!text) return resolve({})
      try {
        resolve(JSON.parse(text))
      } catch {
        reject(new Error('INVALID_JSON'))
      }
    })
    req.on('error', reject)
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
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

function computeStats(records) {
  const todayPrefix = new Date().toISOString().slice(0, 10)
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
    const createdLocal = formatDateTime(r.createdAt).slice(0, 10)
    if (createdLocal === localToday || (r.createdAt || '').startsWith(todayPrefix)) {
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
    if (typeof v === 'string') {
      out[k] = v.slice(0, 10000)
    } else if (typeof v === 'number' || typeof v === 'boolean') {
      out[k] = String(v)
    }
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

/**
 * 统一的预约、CMS 内容管理与媒体 API 处理器（支持 Vite 开发中间件与生产 Node 服务共用）
 */
export async function handleApiRequest(req, res) {
  const url = new URL(req.url || '/', 'http://localhost')
  const pathname = url.pathname
  const method = (req.method || 'GET').toUpperCase()

  // 便捷入口：/admin 重定向至 /admin.html
  if (method === 'GET' && (pathname === '/admin' || pathname === '/admin/')) {
    res.writeHead(302, { Location: '/admin.html' })
    res.end()
    return true
  }

  if (!pathname.startsWith('/api/')) return false

  try {
    // 0. 公开接口：获取官网动态 CMS 内容
    if (pathname === '/api/cms/content' && method === 'GET') {
      const content = readCmsContent()
      sendJson(res, 200, { ok: true, ...content }, { 'Cache-Control': 'no-cache' })
      return true
    }

    // 0b. 公开接口：读取已上传的媒体图片
    const mediaGetMatch = pathname.match(/^\/api\/media\/([a-zA-Z0-9_.-]+)$/)
    if (mediaGetMatch && method === 'GET') {
      const id = mediaGetMatch[1]
      if (id.includes('..') || id.includes('/')) {
        res.writeHead(400)
        res.end('Bad Request')
        return true
      }
      const filePath = path.join(UPLOADS_DIR, id)
      if (!filePath.startsWith(UPLOADS_DIR) || !fs.existsSync(filePath)) {
        res.writeHead(404)
        res.end('Not Found')
        return true
      }
      const ext = path.extname(id).toLowerCase()
      const ctMap = {
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.webp': 'image/webp',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml'
      }
      const contentType = ctMap[ext] || 'application/octet-stream'
      const headers = {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff'
      }
      if (contentType === 'image/svg+xml') {
        headers['Content-Security-Policy'] = "default-src 'none'; sandbox"
      }
      res.writeHead(200, headers)
      fs.createReadStream(filePath).pipe(res)
      return true
    }

    // 1. 公开接口：提交预约申请
    if (pathname === '/api/appointments' && method === 'POST') {
      const body = await readBody(req)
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
        sendJson(res, 400, { ok: false, error: '请填写您的姓名、联系电话与单位名称。' })
        return true
      }
      if (!/^[\d+\-\s()]{7,20}$/.test(phone)) {
        sendJson(res, 400, { ok: false, error: '请输入有效的联系电话。' })
        return true
      }

      const records = readRecords()
      const nowIso = new Date().toISOString()
      const ip =
        (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
        req.socket?.remoteAddress ||
        ''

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
        ip,
        createdAt: nowIso,
        updatedAt: nowIso
      }

      records.unshift(item)
      writeRecords(records)

      sendJson(res, 201, {
        ok: true,
        id: item.id,
        createdAt: item.createdAt
      })
      return true
    }

    // 2. 后台认证：登录
    if (pathname === '/api/admin/login' && method === 'POST') {
      const body = await readBody(req)
      const password = typeof body.password === 'string' ? body.password : ''
      const a = Buffer.from(password)
      const b = Buffer.from(ADMIN_PASSWORD)
      const ok = a.length === b.length && crypto.timingSafeEqual(a, b)
      if (!ok) {
        sendJson(res, 401, { ok: false, error: '管理密码错误，请重试。' })
        return true
      }
      const exp = Date.now() + SESSION_TTL_MS
      const token = signToken(exp)
      const maxAge = Math.floor(SESSION_TTL_MS / 1000)
      sendJson(
        res,
        200,
        { ok: true, token },
        {
          'Set-Cookie': `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`
        }
      )
      return true
    }

    // 3. 后台认证：退出登录
    if (pathname === '/api/admin/logout' && method === 'POST') {
      sendJson(
        res,
        200,
        { ok: true },
        {
          'Set-Cookie': `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
        }
      )
      return true
    }

    // 4. 后台认证：检查会话状态
    if (pathname === '/api/admin/me' && method === 'GET') {
      sendJson(res, 200, { ok: true, authenticated: isAuthed(req) })
      return true
    }

    // 以下所有 /api/admin/* 均需管理员登录态
    if (pathname.startsWith('/api/admin/')) {
      if (!isAuthed(req)) {
        sendJson(res, 401, { ok: false, error: '未登录或登录已过期，请重新登录。' })
        return true
      }

      // ===== CMS 内容管理接口 =====
      if (pathname === '/api/admin/cms/content' && method === 'GET') {
        const content = readCmsContent()
        sendJson(res, 200, { ok: true, ...content })
        return true
      }

      if (pathname === '/api/admin/cms/content' && method === 'PUT') {
        const body = await readBody(req, 2 * 1024 * 1024)
        const current = readCmsContent()
        const mode = body.mode === 'replace' ? 'replace' : 'merge'

        let nextOverrides = mode === 'replace' ? {} : { ...current.overrides }
        if (body.overrides && typeof body.overrides === 'object') {
          for (const [k, v] of Object.entries(body.overrides)) {
            if (typeof k !== 'string' || k.length > 160) continue
            if (v === null || v === undefined) {
              delete nextOverrides[k]
            } else if (typeof v === 'string') {
              nextOverrides[k] = v.slice(0, 10000)
            }
          }
        }
        nextOverrides = sanitizeOverrides(nextOverrides)

        let nextCollections = mode === 'replace' ? {} : { ...current.collections }
        if (body.collections && typeof body.collections === 'object') {
          for (const [k, v] of Object.entries(body.collections)) {
            if (v === null) {
              delete nextCollections[k]
            } else if (Array.isArray(v)) {
              nextCollections[k] = v.slice(0, 80)
            }
          }
        }
        nextCollections = sanitizeCollections(nextCollections)

        const next = {
          version: (current.version || 0) + 1,
          updatedAt: new Date().toISOString(),
          overrides: nextOverrides,
          collections: nextCollections
        }
        writeCmsContent(next)
        sendJson(res, 200, { ok: true, ...next })
        return true
      }

      if (pathname === '/api/admin/cms/reset' && method === 'POST') {
        const body = await readBody(req)
        const current = readCmsContent()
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
        writeCmsContent(next)
        sendJson(res, 200, { ok: true, ...next })
        return true
      }

      // ===== 媒体素材管理接口 =====
      if (pathname === '/api/admin/cms/media' && method === 'GET') {
        const items = readMediaIndex()
        sendJson(res, 200, { ok: true, items })
        return true
      }

      if (pathname === '/api/admin/cms/media' && method === 'POST') {
        const body = await readBody(req, 6 * 1024 * 1024)
        const contentType = cleanStr(body.contentType, 60).toLowerCase()
        const ext = ALLOWED_IMAGE_TYPES[contentType]
        if (!ext) {
          sendJson(res, 400, { ok: false, error: '仅支持 JPG、PNG、WebP、GIF 或 SVG 格式图片。' })
          return true
        }
        const rawB64 = typeof body.dataBase64 === 'string' ? body.dataBase64.replace(/^data:[^;]+;base64,/, '') : ''
        if (!rawB64) {
          sendJson(res, 400, { ok: false, error: '未收到图片文件内容。' })
          return true
        }
        const buf = Buffer.from(rawB64, 'base64')
        if (!buf.length || buf.length > MAX_IMAGE_BYTES) {
          sendJson(res, 413, { ok: false, error: '图片体积超过 4MB 限制，请压缩后再上传。' })
          return true
        }
        ensureStore()
        const id = makeMediaId(ext)
        fs.writeFileSync(path.join(UPLOADS_DIR, id), buf)
        const item = {
          id,
          url: `/api/media/${id}`,
          filename: cleanStr(body.filename, 120) || id,
          contentType,
          size: buf.length,
          createdAt: new Date().toISOString()
        }
        const list = readMediaIndex()
        list.unshift(item)
        writeMediaIndex(list)
        sendJson(res, 201, { ok: true, item })
        return true
      }

      const mediaDelMatch = pathname.match(/^\/api\/admin\/cms\/media\/([a-zA-Z0-9_.-]+)$/)
      if (mediaDelMatch && method === 'DELETE') {
        const id = mediaDelMatch[1]
        const list = readMediaIndex()
        const idx = list.findIndex((x) => x.id === id)
        if (idx === -1) {
          sendJson(res, 404, { ok: false, error: '未找到该媒体文件。' })
          return true
        }
        list.splice(idx, 1)
        writeMediaIndex(list)
        const fp = path.join(UPLOADS_DIR, id)
        if (fp.startsWith(UPLOADS_DIR) && fs.existsSync(fp)) {
          fs.unlinkSync(fp)
        }
        sendJson(res, 200, { ok: true, id })
        return true
      }

      // ===== 预约管理接口 =====
      // 5. 获取预约列表 + 统计
      if (pathname === '/api/admin/appointments' && method === 'GET') {
        const all = readRecords()
        const stats = computeStats(all)
        const status = url.searchParams.get('status') || ''
        const type = url.searchParams.get('type') || ''
        const q = (url.searchParams.get('q') || '').trim().toLowerCase()

        const items = all.filter((r) => {
          if (status && status !== 'all' && r.status !== status) return false
          if (type && type !== 'all' && r.type !== type) return false
          if (q) {
            const hay = [
              r.id,
              r.name,
              r.phone,
              r.company,
              r.role,
              r.type,
              ...(r.interests || []),
              r.note,
              r.remark
            ]
              .join(' ')
              .toLowerCase()
            if (!hay.includes(q)) return false
          }
          return true
        })

        sendJson(res, 200, { ok: true, stats, items })
        return true
      }

      // 6. 导出 CSV
      if (pathname === '/api/admin/appointments/export.csv' && method === 'GET') {
        const all = readRecords()
        const status = url.searchParams.get('status') || ''
        const filtered =
          status && status !== 'all' ? all.filter((r) => r.status === status) : all

        const header = [
          '预约编号',
          '提交时间',
          '跟进状态',
          '姓名',
          '联系电话',
          '单位/公司',
          '部门/职务',
          '咨询类型',
          '关注方向',
          '需求简述',
          '内部跟进备注'
        ]
        const lines = [header.map(csvCell).join(',')]
        for (const r of filtered) {
          lines.push(
            [
              r.id,
              formatDateTime(r.createdAt),
              STATUS_LABELS[r.status] || r.status,
              r.name,
              r.phone,
              r.company,
              r.role,
              r.type,
              (r.interests || []).join(' / '),
              r.note,
              r.remark
            ]
              .map(csvCell)
              .join(',')
          )
        }
        const csv = '\uFEFF' + lines.join('\r\n')
        const dateTag = formatDateTime(new Date().toISOString()).slice(0, 10)
        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="zfy-appointments-${dateTag}.csv"`,
          'Cache-Control': 'no-store'
        })
        res.end(csv)
        return true
      }

      // 7. 单条记录更新 / 删除：/api/admin/appointments/:id
      const match = pathname.match(/^\/api\/admin\/appointments\/([^/]+)$/)
      if (match) {
        const id = decodeURIComponent(match[1])
        const records = readRecords()
        const idx = records.findIndex((r) => r.id === id)
        if (idx === -1) {
          sendJson(res, 404, { ok: false, error: '未找到该预约记录。' })
          return true
        }

        if (method === 'PATCH') {
          const body = await readBody(req)
          const item = records[idx]
          if (body.status !== undefined) {
            if (!VALID_STATUSES.has(body.status)) {
              sendJson(res, 400, { ok: false, error: '无效的跟进状态。' })
              return true
            }
            item.status = body.status
          }
          if (body.remark !== undefined) {
            item.remark = cleanStr(String(body.remark), 2000)
          }
          item.updatedAt = new Date().toISOString()
          writeRecords(records)
          sendJson(res, 200, { ok: true, item })
          return true
        }

        if (method === 'DELETE') {
          records.splice(idx, 1)
          writeRecords(records)
          sendJson(res, 200, { ok: true, id })
          return true
        }
      }
    }

    sendJson(res, 404, { ok: false, error: '接口不存在。' })
    return true
  } catch (err) {
    if (err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { ok: false, error: '请求内容过大。' })
      return true
    }
    if (err.message === 'INVALID_JSON') {
      sendJson(res, 400, { ok: false, error: '请求格式错误（需为 JSON）。' })
      return true
    }
    console.error('[appointments-api]', err)
    sendJson(res, 500, { ok: false, error: '服务器内部错误，请稍后重试。' })
    return true
  }
}
