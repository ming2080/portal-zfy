/**
 * 福建中福云官网 · Cloudflare Pages Worker（高级模式 _worker.js）
 *
 * 与 netlify/functions/appointments.mjs 等价实现，接口与行为保持一致：
 *   POST   /api/appointments                 公开提交预约申请
 *   POST   /api/admin/login                  后台登录（Set-Cookie 会话）
 *   POST   /api/admin/logout                 退出登录
 *   GET    /api/admin/me                     登录态检查
 *   GET    /api/admin/appointments           预约列表 + 统计（需登录）
 *   GET    /api/admin/appointments/export.csv 导出 CSV（需登录）
 *   PATCH  /api/admin/appointments/:id       更新状态/备注（需登录）
 *   DELETE /api/admin/appointments/:id       删除记录（需登录）
 * 其余请求透传静态资源（env.ASSETS）。
 *
 * 数据存 Cloudflare KV：绑定名 APPOINTMENTS_KV，键 records（JSON 数组）。
 * 环境变量（可选）：ADMIN_PASSWORD、ADMIN_SECRET；未设置时与 Netlify 版
 * 相同的默认口径。生产环境建议在 Pages 项目设置中配置 ADMIN_PASSWORD。
 *
 * 构建时由 vite.config.js 的 cloudflareWorker 插件复制为 dist/_worker.js。
 */

const COOKIE_NAME = 'zfy_admin_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7
const RECORDS_KEY = 'records'

const VALID_STATUSES = new Set(['pending', 'contacted', 'completed', 'archived'])
const STATUS_LABELS = {
  pending: '待跟进',
  contacted: '已联系',
  completed: '已完成',
  archived: '已归档'
}

const enc = new TextEncoder()

function bytesToHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function bytesToBase64Url(buf) {
  let bin = ''
  for (const b of new Uint8Array(buf)) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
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

function computeStats(records) {
  const localToday = formatDateTime(new Date().toISOString()).slice(0, 10)
  const stats = { total: records.length, today: 0, pending: 0, contacted: 0, completed: 0, archived: 0 }
  for (const r of records) {
    if (stats[r.status] !== undefined) stats[r.status] += 1
    if (formatDateTime(r.createdAt).slice(0, 10) === localToday) stats.today += 1
  }
  return stats
}

async function readRecords(env) {
  const data = await env.APPOINTMENTS_KV.get(RECORDS_KEY, { type: 'json' })
  return Array.isArray(data) ? data : []
}

async function writeRecords(env, records) {
  await env.APPOINTMENTS_KV.put(RECORDS_KEY, JSON.stringify(records))
}

async function handleApi(req, env) {
  const url = new URL(req.url)
  const pathname = url.pathname
  const method = req.method.toUpperCase()
  const { adminPassword, sessionSecret } = await getAuthConfig(env)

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
    if (url.pathname === '/api/appointments' || url.pathname.startsWith('/api/admin/')) {
      try {
        return await handleApi(req, env)
      } catch (err) {
        console.error('[cloudflare/appointments]', err)
        return jsonResp(500, { ok: false, error: '服务器内部错误，请稍后重试。' })
      }
    }
    return env.ASSETS.fetch(req)
  }
}
