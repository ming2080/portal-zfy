// 本地视觉自检：node scripts/shot.mjs <path> <out-prefix> [scrollStops...]
import puppeteer from 'puppeteer-core'
const [, , path = '/', prefix = 'shot', ...stops] = process.argv
const base = process.env.BASE || 'http://localhost:5188'
const outDir = process.env.OUT || '/tmp/shots'
import fs from 'node:fs'
fs.mkdirSync(outDir, { recursive: true })
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--window-size=1440,900']
})
const page = await browser.newPage()
await page.setViewport({ width: +(process.env.W || 1440), height: +(process.env.H || 900), deviceScaleFactor: 1 })
const errs = []
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(`[${m.type()}] ${m.text()}`) })
page.on('pageerror', (e) => errs.push('[pageerror] ' + e.message))
await page.goto(base + path, { waitUntil: 'networkidle0', timeout: 60000 })
await new Promise((r) => setTimeout(r, +(process.env.WAIT || 6500)))
await page.screenshot({ path: `${outDir}/${prefix}-0.jpg`, quality: 70 })
let i = 1
for (const s of stops) {
  await page.evaluate((y) => { window.scrollTo(0, y) }, +s)
  await new Promise((r) => setTimeout(r, 2200))
  await page.screenshot({ path: `${outDir}/${prefix}-${i++}.jpg`, quality: 70 })
}
const h = await page.evaluate(() => document.documentElement.scrollHeight)
console.log('scrollHeight', h)
console.log(errs.slice(0, 20).join('\n') || 'no console errors')
await browser.close()
