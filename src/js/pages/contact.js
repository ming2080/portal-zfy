import { initCommon } from '../common.js'

initCommon()

const form = document.getElementById('contactForm')
const card = document.getElementById('formCard')
const err = document.getElementById('formErr')
const okSum = document.getElementById('okSummary')
const submitBtn = form?.querySelector('button[type="submit"]')

form?.addEventListener('submit', async (e) => {
  e.preventDefault()
  const name = form.name.value.trim()
  const phone = form.phone.value.trim()
  const company = form.company.value.trim()
  const role = form.role.value.trim()
  const type = form.type.value
  const note = form.note.value.trim()

  if (!name || !phone || !company) {
    err.textContent = '请填写您的姓名、联系电话与单位名称。'
    return
  }
  if (!/^[\d+\-\s()]{7,20}$/.test(phone)) {
    err.textContent = '请输入有效的联系电话。'
    return
  }

  err.textContent = ''
  const picks = [...form.querySelectorAll('input[name="interest"]:checked')].map((i) => i.value)
  const rawLabel = submitBtn?.textContent || '提交预约申请'
  if (submitBtn) {
    submitBtn.disabled = true
    submitBtn.textContent = '正在提交...'
  }

  try {
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        company,
        role,
        type,
        interests: picks,
        note,
        source: location.pathname
      })
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.ok) {
      err.textContent = data.error || '提交失败，请稍后重试或直接致电 139-6090-8352。'
      return
    }
    okSum.textContent = `${name} 您好，已收到来自「${company}」的咨询申请（编号：${data.id}${picks.length ? `，方向：${picks.join('、')}` : ''}）。福建中福云方案顾问将在 2 小时内致电 ${phone} 与您沟通。`
    card.classList.add('is-done')
  } catch {
    err.textContent = '网络连接异常，请稍后重试或直接致电 139-6090-8352。'
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false
      submitBtn.textContent = rawLabel
    }
  }
})

document.getElementById('resetBtn')?.addEventListener('click', () => {
  form.reset()
  card.classList.remove('is-done')
})

/* 清亮商务蓝 · 全国服务网络示意图（以福州总部为核心） */
const canvas = document.getElementById('netMap')
if (canvas) {
  const ctx = canvas.getContext('2d')
  const hq = { x: 0.68, y: 0.66, n: '福州总部' }
  const nodes = [
    { x: 0.66, y: 0.22, n: '环渤海 / 大连' },
    { x: 0.72, y: 0.44, n: '长三角 / 上海南京' },
    { x: 0.64, y: 0.78, n: '厦门 / 闽南' },
    { x: 0.50, y: 0.84, n: '珠三角 / 广州' },
    { x: 0.36, y: 0.46, n: '中西部省市' },
    { x: 0.26, y: 0.26, n: '北方智慧农牧' }
  ]
  let w = 0, h = 0, t = 0, visible = true
  const resize = () => {
    const r = canvas.parentElement.getBoundingClientRect()
    const dpr = Math.min(devicePixelRatio, 2)
    w = r.width; h = r.height
    canvas.width = w * dpr; canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  addEventListener('resize', resize)
  new IntersectionObserver(([e]) => { visible = e.isIntersecting }).observe(canvas)

  const frame = () => {
    requestAnimationFrame(frame)
    if (!visible || document.hidden) return
    t += 0.012
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(22,93,255,0.06)'; ctx.lineWidth = 1
    for (let x = 0; x < w; x += 26) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke() }
    for (let y = 0; y < h; y += 26) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke() }

    const hx = hq.x * w, hy = hq.y * h
    for (let k = 0; k < 2; k++) {
      const p = (t * 0.35 + k / 2) % 1
      ctx.beginPath(); ctx.arc(hx, hy, 10 + p * 80, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(22,93,255,${(1 - p) * 0.28})`; ctx.stroke()
    }
    nodes.forEach((n, i) => {
      const nx = n.x * w, ny = n.y * h
      const cx = (hx + nx) / 2 + (ny - hy) * 0.12
      const cy = (hy + ny) / 2 - (nx - hx) * 0.12
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(cx, cy, nx, ny)
      ctx.strokeStyle = 'rgba(22,93,255,0.22)'; ctx.lineWidth = 1.2; ctx.stroke()
      const u = (t * 0.4 + i * 0.16) % 1
      const px = (1 - u) * (1 - u) * hx + 2 * (1 - u) * u * cx + u * u * nx
      const py = (1 - u) * (1 - u) * hy + 2 * (1 - u) * u * cy + u * u * ny
      ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fillStyle = '#0ea5e9'; ctx.fill()
      ctx.beginPath(); ctx.arc(nx, ny, 3.5, 0, Math.PI * 2); ctx.fillStyle = '#165dff'; ctx.fill()
      ctx.font = '600 11px "PingFang SC","Microsoft YaHei",sans-serif'
      ctx.fillStyle = '#334e7b'
      ctx.fillText(n.n, nx + 7, ny + 4)
    })
    ctx.beginPath(); ctx.arc(hx, hy, 6, 0, Math.PI * 2); ctx.fillStyle = '#165dff'; ctx.fill()
    ctx.beginPath(); ctx.arc(hx, hy, 10, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(22,93,255,0.35)'; ctx.stroke()
    ctx.font = '700 12px "PingFang SC","Microsoft YaHei",sans-serif'
    ctx.fillStyle = '#0e254b'
    ctx.fillText('福州总部', hx + 12, hy + 4)
  }
  frame()
}
