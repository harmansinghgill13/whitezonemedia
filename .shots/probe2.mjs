// Minimal probe: report console exceptions + root state on the case study page.
import { spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PORT = 9477
const URL_ = process.argv[2] || 'http://localhost:5174/work/aravali-heights-brand-film'

const proc = spawn(CHROME, [
  '--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`,
  '--no-first-run', '--no-default-browser-check', '--window-size=1440,1000', 'about:blank',
], { stdio: 'ignore' })
const wait = (ms) => sleep(ms)
const getJson = async (p) => (await fetch(`http://127.0.0.1:${PORT}${p}`)).json()
let target = null
for (let i = 0; i < 60; i++) {
  try { target = (await getJson('/json/list')).find((t) => t.type === 'page'); if (target) break } catch {}
  await wait(300)
}
if (!target) { console.log('NO_TARGET — chrome did not expose a page'); proc.kill(); process.exit(1) }
const ws = new WebSocket(target.webSocketDebuggerUrl)
let id = 0
const pending = new Map()
const logs = []
const send = (m, p = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method: m, params: p })) })
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) }
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) {
    logs.push(`[${m.params.type}] ` + m.params.args.map((a) => a.value ?? a.description ?? '').join(' '))
  }
  if (m.method === 'Runtime.exceptionThrown') {
    const d = m.params.exceptionDetails
    logs.push('[exception] ' + (d.exception?.description || d.text) + ' @ ' + (d.url || '') + ':' + d.lineNumber)
  }
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
    logs.push('[log] ' + m.params.entry.text + ' ' + (m.params.entry.url || ''))
  }
}
const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (r?.exceptionDetails) return 'EVAL_ERR: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)
  return r?.result?.value ?? null
}
await new Promise((r) => { ws.onopen = r })
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable')
await send('Page.navigate', { url: URL_ })
await wait(5000)

console.log('URL:', await ev('location.pathname'))
console.log('readyState:', await ev('document.readyState'))
console.log('rootLen:', await ev("(document.getElementById('root')?.innerHTML || '').length"))
console.log('wzHeader:', await ev('!!document.querySelector(".wz-header")'))
console.log('wcsTitle:', await ev('!!document.querySelector(".wcs-title")'))
console.log('wcsBlock:', await ev('!!document.querySelector(".wcs-block")'))
console.log('oldHeaderEls:', await ev('document.querySelectorAll("header").length'))
console.log('--- console issues ---')
console.log(logs.length ? logs.slice(0, 12).join('\n') : 'none')
ws.close(); proc.kill(); process.exit(0)
