import { createCmsController } from './admin-cms.js'

const STATUS_MAP = {
  pending: { label: '待跟进', cls: 'st-pending' },
  contacted: { label: '已联系', cls: 'st-contacted' },
  completed: { label: '已完成', cls: 'st-completed' },
  archived: { label: '已归档', cls: 'st-archived' }
}

const authView = document.getElementById('authView')
const appView = document.getElementById('appView')
const loginForm = document.getElementById('loginForm')
const loginErr = document.getElementById('loginErr')
const adminPwd = document.getElementById('adminPwd')

const mainNavTabs = document.getElementById('mainNavTabs')
const viewCms = document.getElementById('viewCms')
const viewMedia = document.getElementById('viewMedia')
const viewAppointments = document.getElementById('viewAppointments')
const navPendingBadge = document.getElementById('navPendingBadge')

const statTotal = document.getElementById('statTotal')
const statToday = document.getElementById('statToday')
const statPending = document.getElementById('statPending')
const statHandled = document.getElementById('statHandled')

const statusPills = document.getElementById('statusPills')
const typeFilter = document.getElementById('typeFilter')
const searchInput = document.getElementById('searchInput')
const resultCount = document.getElementById('resultCount')
const lastSync = document.getElementById('lastSync')
const tableBody = document.getElementById('tableBody')
const emptyState = document.getElementById('emptyState')

const detailModal = document.getElementById('detailModal')
const dlgId = document.getElementById('dlgId')
const dlgTitle = document.getElementById('dlgTitle')
const dlgTime = document.getElementById('dlgTime')
const dlgInfo = document.getElementById('dlgInfo')
const dlgNote = document.getElementById('dlgNote')
const dlgStatus = document.getElementById('dlgStatus')
const dlgRemark = document.getElementById('dlgRemark')
const dlgCallLink = document.getElementById('dlgCallLink')
const dlgCopyPhone = document.getElementById('dlgCopyPhone')
const dlgDeleteBtn = document.getElementById('dlgDeleteBtn')
const updateForm = document.getElementById('updateForm')
const toastEl = document.getElementById('toast')

const state = {
  tab: 'cms',
  status: 'all',
  type: 'all',
  q: '',
  items: [],
  activeItem: null
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function fmtTime(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso || '-'
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

let toastTimer
function showToast(msg) {
  toastEl.textContent = msg
  toastEl.classList.add('is-show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600)
}

function showAuth() {
  authView.hidden = false
  appView.hidden = true
  adminPwd?.focus()
}

function showApp() {
  authView.hidden = true
  appView.hidden = false
}

const cmsCtrl = createCmsController({
  showToast,
  onAuthExpired: () => {
    showAuth()
    showToast('登录已过期，请重新登录')
  }
})

function switchMainTab(tab) {
  state.tab = tab
  viewCms.hidden = tab !== 'cms'
  viewMedia.hidden = tab !== 'media'
  viewAppointments.hidden = tab !== 'appointments'
  mainNavTabs?.querySelectorAll('button[data-tab]').forEach((b) => {
    const active = b.dataset.tab === tab
    b.classList.toggle('is-active', active)
    b.setAttribute('aria-selected', String(active))
  })
  window.scrollTo({ top: 0 })
}

mainNavTabs?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-tab]')
  if (!btn) return
  switchMainTab(btn.dataset.tab)
})

async function bootApp() {
  showApp()
  const hashTab = window.location.hash.replace('#', '')
  if (hashTab === 'appointments' || hashTab === 'media' || hashTab === 'cms') {
    switchMainTab(hashTab)
  } else {
    switchMainTab('cms')
  }
  await Promise.all([cmsCtrl.loadAll(), loadList()])
}

async function checkAuth() {
  try {
    const res = await fetch('/api/admin/me', { credentials: 'same-origin' })
    const data = await res.json()
    if (data.authenticated) {
      await bootApp()
    } else {
      showAuth()
    }
  } catch {
    showAuth()
  }
}

async function loadList() {
  const params = new URLSearchParams()
  if (state.status !== 'all') params.set('status', state.status)
  if (state.type !== 'all') params.set('type', state.type)
  if (state.q) params.set('q', state.q)

  const res = await fetch(`/api/admin/appointments?${params.toString()}`, {
    credentials: 'same-origin'
  })
  if (res.status === 401) {
    showAuth()
    return
  }
  const data = await res.json()
  if (!data.ok) {
    showToast(data.error || '加载预约列表失败')
    return
  }

  state.items = data.items || []
  const st = data.stats || {}
  statTotal.textContent = st.total ?? 0
  statToday.textContent = st.today ?? 0
  statPending.textContent = st.pending ?? 0
  statHandled.textContent = (st.contacted ?? 0) + (st.completed ?? 0)

  if (navPendingBadge) {
    const p = st.pending ?? 0
    navPendingBadge.textContent = String(p)
    navPendingBadge.hidden = p <= 0
  }

  resultCount.textContent = `当前筛选共 ${state.items.length} 条记录`
  lastSync.textContent = `更新于 ${fmtTime(new Date().toISOString())}`
  renderTable()
}

function renderTable() {
  if (!state.items.length) {
    tableBody.innerHTML = ''
    emptyState.hidden = false
    return
  }
  emptyState.hidden = true
  tableBody.innerHTML = state.items
    .map((item) => {
      const st = STATUS_MAP[item.status] || { label: item.status, cls: 'st-archived' }
      const tags = (item.interests || []).map((t) => `<span>${esc(t)}</span>`).join('')
      const remarkHtml = item.remark
        ? `<div class="cell-remark">跟进备注：${esc(item.remark)}</div>`
        : ''
      return `
        <tr>
          <td>
            <span class="cell-id">${esc(item.id)}</span>
            <span class="cell-time">${esc(fmtTime(item.createdAt))}</span>
          </td>
          <td>
            <div class="cell-name">${esc(item.name)}</div>
            ${item.role ? `<span class="cell-role">${esc(item.role)}</span>` : ''}
            <a class="cell-phone" href="tel:${esc(item.phone)}">${esc(item.phone)}</a>
          </td>
          <td>
            <div class="cell-company">${esc(item.company)}</div>
            <span class="cell-type">${esc(item.type)}</span>
          </td>
          <td>
            ${tags ? `<div class="cell-tags">${tags}</div>` : ''}
            <div class="cell-note">${esc(item.note || '（未填写具体需求简述）')}</div>
            ${remarkHtml}
          </td>
          <td><span class="status-badge ${st.cls}">${st.label}</span></td>
          <td>
            <div class="row-ops">
              <button class="op-btn" type="button" data-action="view" data-id="${esc(item.id)}">查看/跟进</button>
              <button class="op-btn is-del" type="button" data-action="delete" data-id="${esc(item.id)}">删除</button>
            </div>
          </td>
        </tr>
      `
    })
    .join('')
}

function openDetail(id) {
  const item = state.items.find((x) => x.id === id)
  if (!item) return
  state.activeItem = item
  dlgId.textContent = item.id
  dlgTitle.textContent = `${item.name} · ${item.company}`
  dlgTime.textContent = `提交时间：${fmtTime(item.createdAt)} · 来源：${item.source || '/contact.html'}`
  dlgInfo.innerHTML = `
    <div><span>联系人</span><b>${esc(item.name)}</b></div>
    <div><span>联系电话</span><b class="mono">${esc(item.phone)}</b></div>
    <div><span>单位 / 公司</span><b>${esc(item.company)}</b></div>
    <div><span>部门 / 职务</span><b>${esc(item.role || '未填写')}</b></div>
    <div><span>咨询类型</span><b>${esc(item.type)}</b></div>
    <div><span>最近更新</span><b class="mono">${esc(fmtTime(item.updatedAt))}</b></div>
    <div class="full"><span>关注方向</span><b>${esc((item.interests || []).join('、') || '未勾选')}</b></div>
  `
  dlgNote.textContent = item.note || '（客户未填写具体需求简述）'
  dlgStatus.value = item.status || 'pending'
  dlgRemark.value = item.remark || ''
  dlgCallLink.href = `tel:${item.phone}`
  detailModal.classList.add('is-open')
  detailModal.setAttribute('aria-hidden', 'false')
}

function closeDetail() {
  detailModal.classList.remove('is-open')
  detailModal.setAttribute('aria-hidden', 'true')
  state.activeItem = null
}

async function deleteRecord(id) {
  if (!confirm(`确定删除预约记录 ${id} 吗？删除后不可恢复。`)) return
  const res = await fetch(`/api/admin/appointments/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    credentials: 'same-origin'
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.ok) {
    showToast(data.error || '删除失败')
    return
  }
  if (state.activeItem?.id === id) closeDetail()
  showToast('已删除该预约记录')
  await loadList()
}

/* 登录 */
loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault()
  loginErr.textContent = ''
  const password = adminPwd.value
  if (!password) {
    loginErr.textContent = '请输入管理员密码。'
    return
  }
  const btn = loginForm.querySelector('button[type="submit"]')
  btn.disabled = true
  try {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ password })
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.ok) {
      loginErr.textContent = data.error || '登录失败，请检查密码。'
      return
    }
    adminPwd.value = ''
    await bootApp()
    showToast('欢迎回来，已进入官网管理中心')
  } catch {
    loginErr.textContent = '无法连接到后端服务，请确认服务已启动。'
  } finally {
    btn.disabled = false
  }
})

/* 退出 */
document.getElementById('logoutBtn')?.addEventListener('click', async () => {
  if (cmsCtrl.hasUnsavedChanges() && !confirm('您还有未保存的官网内容修改，确定退出登录吗？')) return
  await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' })
  showAuth()
  showToast('已安全退出登录')
})

/* 刷新与导出 */
document.getElementById('refreshBtn')?.addEventListener('click', async () => {
  await loadList()
  showToast('预约数据已刷新')
})

document.getElementById('exportBtn')?.addEventListener('click', () => {
  const qs = state.status !== 'all' ? `?status=${encodeURIComponent(state.status)}` : ''
  window.location.href = `/api/admin/appointments/export.csv${qs}`
})

/* 筛选交互 */
statusPills?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-status]')
  if (!btn) return
  statusPills.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'))
  btn.classList.add('is-active')
  state.status = btn.dataset.status
  loadList()
})

typeFilter?.addEventListener('change', () => {
  state.type = typeFilter.value
  loadList()
})

let searchTimer
searchInput?.addEventListener('input', () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    state.q = searchInput.value.trim()
    loadList()
  }, 220)
})

/* 表格行操作 */
tableBody?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]')
  if (!btn) return
  const { action, id } = btn.dataset
  if (action === 'view') openDetail(id)
  if (action === 'delete') deleteRecord(id)
})

/* 详情弹窗交互 */
document.getElementById('closeModalBtn')?.addEventListener('click', closeDetail)
document.getElementById('dlgCancelBtn')?.addEventListener('click', closeDetail)
detailModal?.addEventListener('click', (e) => {
  if (e.target === detailModal) closeDetail()
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && detailModal.classList.contains('is-open')) closeDetail()
})

dlgCopyPhone?.addEventListener('click', async () => {
  if (!state.activeItem) return
  try {
    await navigator.clipboard.writeText(state.activeItem.phone)
    showToast(`已复制号码：${state.activeItem.phone}`)
  } catch {
    showToast(state.activeItem.phone)
  }
})

dlgDeleteBtn?.addEventListener('click', () => {
  if (state.activeItem) deleteRecord(state.activeItem.id)
})

updateForm?.addEventListener('submit', async (e) => {
  e.preventDefault()
  if (!state.activeItem) return
  const saveBtn = document.getElementById('dlgSaveBtn')
  saveBtn.disabled = true
  try {
    const res = await fetch(`/api/admin/appointments/${encodeURIComponent(state.activeItem.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        status: dlgStatus.value,
        remark: dlgRemark.value
      })
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.ok) {
      showToast(data.error || '保存失败')
      return
    }
    closeDetail()
    showToast('跟进信息已保存')
    await loadList()
  } finally {
    saveBtn.disabled = false
  }
})

window.addEventListener('beforeunload', (e) => {
  if (cmsCtrl.hasUnsavedChanges()) {
    e.preventDefault()
    e.returnValue = ''
  }
})

checkAuth()
