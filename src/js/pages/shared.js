/** 内页吸顶子导航：使用 IntersectionObserver 高亮当前板块 */
export function initSubnav() {
  const links = [...document.querySelectorAll('#subnav a')]
  if (!links.length) return
  const map = new Map()
  links.forEach((a) => {
    const t = document.querySelector(a.getAttribute('href'))
    if (t) map.set(t, a)
  })
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        const a = map.get(e.target)
        if (!a) return
        links.forEach((l) => l.classList.toggle('is-active', l === a))
      })
    },
    { rootMargin: '-25% 0px -60% 0px' }
  )
  map.forEach((_, el) => io.observe(el))
}
