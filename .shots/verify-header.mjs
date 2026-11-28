// Verify: case-study uses wz-header (not old Header), story blocks are 2-col
// on desktop / 1-col on mobile, and Home's header is unchanged.
import { spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PORT = 9455
const BASE = 'http://localhost:5174/'
const CASE = BASE + 'work/aravali-heights-brand-film'

const proc = spawn(CHROME, [
  '--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`,
  '--no-first-run', '--no-default-browser-check', '--window-size=1440,1000', 'about:blank',
], { stdio: 'ignore' })
const wait = (ms) => sleep(ms)
const getJson = async (p) => (await fetch(`http://127.0.0.1:${PORT}${p}`)).json()
let target = null
for (let i = 0; i < 40; i++) {
  try { target = (await getJson('/json/list')).find((t) => t.type === 'page'); if (target) break } catch {}
  await wait(300)
}
if (!target) { console.log('NO_TARGET'); proc.kill(); process.exit(1) }
const ws = new WebSocket(target.webSocketDebuggerUrl)
let id = 0
const pending = new Map()
const errors = []
const send = (m, p = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method: m, params: p })) })
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text)
}
const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  return r?.result?.value ?? null
}
const setW = async (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 })
await new Promise((r) => { ws.onopen = r })
await send('Runtime.enable'); await send('Page.enable')

async function pollFor(sel, tries = 15) {
  for (let i = 0; i < tries; i++) { await wait(400); if (await ev(`!!document.querySelector(${JSON.stringify(sel)})`)) return true }
  return false
}

let failures = 0
const check = (label, pass, detail = '') => {
  if (!pass) failures++
  console.log(`${pass ? 'PASS' : 'FAIL'} ${label}${detail ? ' — ' + detail : ''}`)
}

// ---------- DESKTOP ----------
await setW(1440, 1000)

await send('Page.navigate', { url: CASE })
await pollFor('.wcs-title')

const csHeader = await ev(`JSON.stringify({
  wzHeader: !!document.querySelector('.wz-header'),
  wordmark: !!document.querySelector('.wz-wordmark img'),
  navLinks: document.querySelectorAll('.wz-nav a').length,
  cta: !!document.querySelector('.wz-header-cta'),
  // the OLD header component should be gone from this page
  oldHeader: !!document.querySelector('.header, header.site-header, .main-header'),
  navHref0: document.querySelector('.wz-nav a')?.getAttribute('href'),
})`)
const ch = JSON.parse(csHeader)
check('case study shows homepage navbar', ch.wzHeader && ch.wordmark && ch.navLinks === 4 && ch.cta, csHeader)
check('case study no longer uses old Header', ch.oldHeader === false)
// off-home, anchors must be prefixed so they navigate back to Home
check('nav anchors prefixed off-home', ch.navHref0 === '/#about', `href=${ch.navHref0}`)

// two-column story blocks on desktop
const layout = await ev(`(() => {
  const b = document.querySelector('.wcs-block')
  if (!b) return 'none'
  const s = getComputedStyle(b)
  const cols = s.gridTemplateColumns.split(' ').length
  const label = b.querySelector('.wcs-block-label').getBoundingClientRect()
  const body = b.querySelector('.wcs-block-body').getBoundingClientRect()
  return JSON.stringify({ cols, sameRow: Math.abs(label.top - body.top) < 40, labelLeft: label.left < body.left })
})()`)
const L = JSON.parse(layout)
check('desktop story blocks are 2-column', L.cols === 2, layout)
check('desktop heading left of description', L.labelLeft && L.sameRow, layout)

// ---------- MOBILE ----------
await setW(390, 844)
await send('Page.navigate', { url: CASE })
await pollFor('.wcs-title')

const mob = await ev(`(() => {
  const b = document.querySelector('.wcs-block')
  const s = getComputedStyle(b)
  const cols = s.gridTemplateColumns.split(' ').length
  const label = b.querySelector('.wcs-block-label').getBoundingClientRect()
  const body = b.querySelector('.wcs-block-body').getBoundingClientRect()
  const hdr = document.querySelector('.wz-header')
  const toggle = document.querySelector('.wz-menu-toggle')
  return JSON.stringify({
    cols, stacked: body.top > label.bottom - 5,
    header: !!hdr,
    toggleVisible: toggle ? getComputedStyle(toggle).display !== 'none' : false,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  })
})()`)
const M = JSON.parse(mob)
check('mobile story blocks stack to 1 column', M.cols === 1 && M.stacked, mob)
check('mobile shows homepage navbar + menu toggle', M.header && M.toggleVisible, mob)
check('mobile no horizontal overflow', M.overflow === false, mob)

// ---------- HOME REGRESSION ----------
await setW(1440, 1000)
await send('Page.navigate', { url: BASE })
await pollFor('.wz-hero-title')
const home = await ev(`(() => {
  const nav = document.querySelector('.wz-nav a')
  return JSON.stringify({
    header: !!document.querySelector('.wz-header'),
    wordmark: !!document.querySelector('.wz-wordmark img'),
    navLinks: document.querySelectorAll('.wz-nav a').length,
    cta: !!document.querySelector('.wz-header-cta'),
    avail: !!document.querySelector('.wz-availability'),
    menuBtn: !!document.querySelector('.wz-menu-toggle'),
    navHref0: nav?.getAttribute('href'),
    tiles: document.querySelectorAll('.wz-work-card').length,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  })
})()`)
const H = JSON.parse(home)
check('home header unchanged', H.header && H.wordmark && H.navLinks === 4 && H.cta && H.avail && H.menuBtn, home)
check('home nav anchors stay in-page', H.navHref0 === '#about', `href=${H.navHref0}`)
check('home work tiles still render', H.tiles === 7, home)
check('home no horizontal overflow', H.overflow === false, home)

check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '))

console.log(failures === 0 ? '\nALL PASS' : `\nFAILURES: ${failures}`)
ws.close(); proc.kill(); process.exit(failures === 0 ? 0 : 1)
