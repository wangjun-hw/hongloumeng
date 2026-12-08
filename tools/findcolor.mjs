/**
 * findcolor.mjs — 谁在用这个颜色？
 * 用法：node tools/findcolor.mjs <route> <hex> [hex2...]
 */
const CDP = 'http://127.0.0.1:9222'
const route = process.argv[2] || '/'
const targets = process.argv.slice(3).map((h) => h.toLowerCase())

const target = await (await fetch(`${CDP}/json/new?about:blank`, { method: 'PUT' })).json()
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((res, rej) => {
  ws.addEventListener('open', res)
  ws.addEventListener('error', rej)
})
let id = 0
const pending = new Map()
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data)
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id)
    pending.delete(msg.id)
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
  }
})
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const mid = ++id
    pending.set(mid, { resolve, reject })
    ws.send(JSON.stringify({ id: mid, method, params }))
  })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: `http://localhost:5188/#${route}` })
await sleep(1800)

const expr = `(() => {
  const hex = (c) => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return ''; const p = m[1].split(',').map(Number); const a = p[3] ?? 1; return '#' + p.slice(0,3).map((v) => v.toString(16).padStart(2,'0')).join('') + (a < 1 ? '@' + a.toFixed(2) : ''); };
  const out = [];
  document.querySelectorAll('body *').forEach((el) => {
    const st = getComputedStyle(el);
    const c = hex(st.color);
    if (${JSON.stringify(targets)}.some((t) => c.startsWith(t))) {
      out.push({ cls: String(el.className || el.tagName).slice(0, 40), tag: el.tagName, color: c, text: (el.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 24), bg: hex(getComputedStyle(el).backgroundColor) });
    }
  });
  return out.slice(0, 12);
})()`
const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true })
console.log(JSON.stringify(res.result.value, null, 2))
ws.close()
await fetch(`${CDP}/json/close/${target.id}`)
