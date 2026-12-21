/**
 * 福建中福云官网 · Cloudflare Pages Worker（高级模式 _worker.js）
 *
 * 与 server/appointments-api.mjs 及 netlify/functions/appointments.mjs 等价实现：
 *   GET    /api/cms/content                  公开读取官网 CMS 内容覆盖配置
 *   GET    /api/media/:id                    公开读取后台上传的配图
 *   POST   /api/appointments                 公开提交预约申请
 *   POST   /api/admin/login                  后台登录（Set-Cookie 会话）
 *   POST   /api/admin/logout                 退出登录
 *   GET    /api/admin/me                     登录态检查
 *   GET    /api/admin/cms/content            获取 CMS 配置（需登录）
 *   PUT    /api/admin/cms/content            保存/合并 CMS 配置（需登录）
 *   POST   /api/admin/cms/reset              重置页面或全站 CMS 配置（需登录）
 *   GET    /api/admin/cms/media              已上传媒体列表（需登录）
 *   POST   /api/admin/cms/media              上传配图（需登录）
 *   DELETE /api/admin/cms/media/:id          删除配图（需登录）
 *   GET    /api/admin/appointments           预约列表 + 统计（需登录）
 *   GET    /api/admin/appointments/export.csv 导出 CSV（需登录）
 *   PATCH  /api/admin/appointments/:id       更新状态/备注（需登录）
 *   DELETE /api/admin/appointments/:id       删除记录（需登录）
 * 其余请求透传静态资源（env.ASSETS）。
 *
 * 数据存 Cloudflare KV：绑定名 APPOINTMENTS_KV
 *   - records             预约记录 JSON 数组
 *   - cms:content         官网 CMS 配置 JSON 对象
 *   - cms:media:index     上传图片索引 JSON 数组
 *   - cms:media:<id>      上传图片二进制 + metadata.contentType
 */

const COOKIE_NAME = 'zfy_admin_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7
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

const enc = new TextEncoder()

function bytesToHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function bytesToBase64Url(buf) {
  let bin = ''
  for (const b of new Uint8Array(buf)) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function base64ToBytes(b64) {
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

async function sha256Hex(text) {
  return bytesToHex(await crypto.subtle.digest('SHA-256', enc.encode(text)))
}

async function hmacBase64Url(secret, text) {
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  )
  return bytesToBase64Url(await crypto.subtle.sign('HMAC', key, enc.encode(text)))
}

function timingSafeEqualStr(a, b) {
  const ba = enc.encode(a)
  const bb = enc.encode(b)
  if (ba.length !== bb.length) return false
  let diff = 0
  for (let i = 0; i < ba.length; i++) diff |= ba[i] ^ bb[i]
  return diff === 0
}

async function getAuthConfig(env) {
  const adminPassword = env.ADMIN_PASSWORD || 'zfy2026'
  const sessionSecret =
    env.ADMIN_SECRET || (await sha256Hex(`zfy-portal-session:${adminPassword}`))
  return { adminPassword, sessionSecret }
}

async function signToken(exp, secret) {
  const payload = `admin.${exp}`
  return `${payload}.${await hmacBase64Url(secret, payload)}`
}

async function verifyToken(token, secret) {
  if (!token || typeof token !== 'string') return false
  const parts = token.split('.')
  if (parts.length !== 3 || parts[0] !== 'admin') return false
  const exp = Number(parts[1])
  if (!Number.isFinite(exp) || Date.now() > exp) return false
  return timingSafeEqualStr(token, await signToken(exp, secret))
}

function parseCookies(req) {
  const header = req.headers.get('cookie') || ''
  const out = {}
  for (const part of header.split(';')) {
    const idx = part.indexOf('=')
    if (idx > 0) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim()
  }
  return out
}

async function isAuthed(req, secret) {
  const cookieVal = parseCookies(req)[COOKIE_NAME]
  if (cookieVal && (await verifyToken(cookieVal, secret))) return true
  const auth = req.headers.get('authorization') || ''
  if (auth.startsWith('Bearer ')) {
    if (await verifyToken(auth.slice(7).trim(), secret)) return true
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
  const rand = bytesToHex(crypto.getRandomValues(new Uint8Array(2))).toUpperCase()
  return `${prefix}${String(todayCount + 1).padStart(3, '0')}-${rand}`
}

function makeMediaId(ext) {
  const ts = Date.now().toString(36)
  const rand = bytesToHex(crypto.getRandomValues(new Uint8Array(4)))
  return `m_${ts}_${rand}${ext}`
}

function computeStats(records) {
  const localToday = formatDateTime(new Date().toISOString()).slice(0, 10)
  const stats = { total: records.length, today: 0, pending: 0, contacted: 0, completed: 0, archived: 0 }
  for (const r of records) {
    if (stats[r.status] !== undefined) stats[r.status] += 1
    if (formatDateTime(r.createdAt).slice(0, 10) === localToday) stats.today += 1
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

async function readRecords(env) {
  const data = await env.APPOINTMENTS_KV.get(RECORDS_KEY, { type: 'json' })
  return Array.isArray(data) ? data : []
}

async function writeRecords(env, records) {
  await env.APPOINTMENTS_KV.put(RECORDS_KEY, JSON.stringify(records))
}

async function readCmsContent(env) {
  const data = await env.APPOINTMENTS_KV.get(CMS_CONTENT_KEY, { type: 'json' })
  return {
    version: Number(data?.version) || 0,
    updatedAt: typeof data?.updatedAt === 'string' ? data.updatedAt : '',
    overrides: data?.overrides && typeof data.overrides === 'object' ? data.overrides : {},
    collections: data?.collections && typeof data.collections === 'object' ? data.collections : {}
  }
}

async function writeCmsContent(env, content) {
  await env.APPOINTMENTS_KV.put(CMS_CONTENT_KEY, JSON.stringify(content))
}

async function readMediaIndex(env) {
  const data = await env.APPOINTMENTS_KV.get(CMS_MEDIA_INDEX_KEY, { type: 'json' })
  return Array.isArray(data) ? data : []
}

async function writeMediaIndex(env, items) {
  await env.APPOINTMENTS_KV.put(CMS_MEDIA_INDEX_KEY, JSON.stringify(items))
}

async function handleApi(req, env) {
  const url = new URL(req.url)
  const pathname = url.pathname
  const method = req.method.toUpperCase()
  const { adminPassword, sessionSecret } = await getAuthConfig(env)

  // 0. 公开接口：获取官网动态 CMS 内容
  if (pathname === '/api/cms/content' && method === 'GET') {
    const content = await readCmsContent(env)
    return jsonResp(200, { ok: true, ...content }, { 'Cache-Control': 'no-cache' })
  }

  // 0b. 公开接口：读取已上传的配图
  const mediaGetMatch = pathname.match(/^\/api\/media\/([a-zA-Z0-9_.-]+)$/)
  if (mediaGetMatch && method === 'GET') {
    const id = mediaGetMatch[1]
    const res = await env.APPOINTMENTS_KV.getWithMetadata(`${CMS_MEDIA_PREFIX}${id}`, {
      type: 'arrayBuffer'
    })
    if (!res || !res.value) {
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
    return new Response(res.value, { status: 200, headers })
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

    const records = await readRecords(env)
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
      ip: req.headers.get('cf-connecting-ip') || '',
      createdAt: nowIso,
      updatedAt: nowIso
    }
    records.unshift(item)
    await writeRecords(env, records)
    return jsonResp(201, { ok: true, id: item.id, createdAt: item.createdAt })
  }

  // 2. 后台登录
  if (pathname === '/api/admin/login' && method === 'POST') {
    const body = await req.json().catch(() => ({}))
    const password = typeof body.password === 'string' ? body.password : ''
    if (!timingSafeEqualStr(password, adminPassword)) {
      return jsonResp(401, { ok: false, error: '管理密码错误，请重试。' })
    }
    const exp = Date.now() + SESSION_TTL_MS
    const token = await signToken(exp, sessionSecret)
    const maxAge = Math.floor(SESSION_TTL_MS / 1000)
    const secure = url.protocol === 'https:' ? '; Secure' : ''
    return jsonResp(200, { ok: true, token }, {
      'Set-Cookie': `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`
    })
  }

  // 3. 退出登录
  if (pathname === '/api/admin/logout' && method === 'POST') {
    return jsonResp(200, { ok: true }, {
      'Set-Cookie': `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
    })
  }

  // 4. 登录态检查
  if (pathname === '/api/admin/me' && method === 'GET') {
    return jsonResp(200, { ok: true, authenticated: await isAuthed(req, sessionSecret) })
  }

  // 以下所有 /api/admin/* 均需登录态
  if (pathname.startsWith('/api/admin/')) {
    if (!(await isAuthed(req, sessionSecret))) {
      return jsonResp(401, { ok: false, error: '未登录或登录已过期，请重新登录。' })
    }

    // ===== CMS 内容管理接口 =====
    if (pathname === '/api/admin/cms/content' && method === 'GET') {
      const content = await readCmsContent(env)
      return jsonResp(200, { ok: true, ...content })
    }

    if (pathname === '/api/admin/cms/content' && method === 'PUT') {
      const body = await req.json().catch(() => null)
      if (!body || typeof body !== 'object') {
        return jsonResp(400, { ok: false, error: '请求格式错误（需为 JSON）。' })
      }
      const current = await readCmsContent(env)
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
      await writeCmsContent(env, next)
      return jsonResp(200, { ok: true, ...next })
    }

    if (pathname === '/api/admin/cms/reset' && method === 'POST') {
      const body = await req.json().catch(() => ({}))
      const current = await readCmsContent(env)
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
      await writeCmsContent(env, next)
      return jsonResp(200, { ok: true, ...next })
    }

    // ===== 媒体素材管理接口 =====
    if (pathname === '/api/admin/cms/media' && method === 'GET') {
      const items = await readMediaIndex(env)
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
      const bytes = base64ToBytes(rawB64)
      if (!bytes.length || bytes.length > MAX_IMAGE_BYTES) {
        return jsonResp(413, { ok: false, error: '图片体积超过 4MB 限制，请压缩后再上传。' })
      }
      const id = makeMediaId(ext)
      await env.APPOINTMENTS_KV.put(`${CMS_MEDIA_PREFIX}${id}`, bytes.buffer, {
        metadata: { contentType }
      })
      const item = {
        id,
        url: `/api/media/${id}`,
        filename: cleanStr(body.filename, 120) || id,
        contentType,
        size: bytes.length,
        createdAt: new Date().toISOString()
      }
      const list = await readMediaIndex(env)
      list.unshift(item)
      await writeMediaIndex(env, list)
      return jsonResp(201, { ok: true, item })
    }

    const mediaDelMatch = pathname.match(/^\/api\/admin\/cms\/media\/([a-zA-Z0-9_.-]+)$/)
    if (mediaDelMatch && method === 'DELETE') {
      const id = mediaDelMatch[1]
      const list = await readMediaIndex(env)
      const idx = list.findIndex((x) => x.id === id)
      if (idx === -1) {
        return jsonResp(404, { ok: false, error: '未找到该媒体文件。' })
      }
      list.splice(idx, 1)
      await writeMediaIndex(env, list)
      await env.APPOINTMENTS_KV.delete(`${CMS_MEDIA_PREFIX}${id}`)
      return jsonResp(200, { ok: true, id })
    }

    // ===== 预约管理接口 =====
    // 5. 获取预约列表 + 统计
    if (pathname === '/api/admin/appointments' && method === 'GET') {
      const all = await readRecords(env)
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

    // 6. 导出 CSV
    if (pathname === '/api/admin/appointments/export.csv' && method === 'GET') {
      const all = await readRecords(env)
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

    // 7. 单条记录更新 / 删除
    const match = pathname.match(/^\/api\/admin\/appointments\/([^/]+)$/)
    if (match) {
      const id = decodeURIComponent(match[1])
      const records = await readRecords(env)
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
        await writeRecords(env, records)
        return jsonResp(200, { ok: true, item })
      }
      if (method === 'DELETE') {
        records.splice(idx, 1)
        await writeRecords(env, records)
        return jsonResp(200, { ok: true, id })
      }
    }
  }

  return jsonResp(404, { ok: false, error: '接口不存在。' })
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    const p = url.pathname
    if (
      p === '/api/appointments' ||
      p.startsWith('/api/admin/') ||
      p.startsWith('/api/cms/') ||
      p.startsWith('/api/media/')
    ) {
      try {
        return await handleApi(req, env)
      } catch (err) {
        console.error('[cloudflare/api]', err)
        return jsonResp(500, { ok: false, error: '服务器内部错误，请稍后重试。' })
      }
    }
    return env.ASSETS.fetch(req)
  }
}
