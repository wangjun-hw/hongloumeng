/**
 * surfaces.mjs — 列出仍带圆角/渐变/暗底的旧表面。
 * 用法：node tools/surfaces.mjs /artifacts /history ...
 */
const CDP = 'http://127.0.0.1:9222'
const routes = process.argv.slice(2).length ? process.argv.slice(2) : ['/']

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

const expr = `(() => {
  const parse = (c) => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(',').map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const cls = (el) => String(el.className || el.tagName).slice(0, 46);
  const skip = '.binding,.tab-rail,.site-header';
  const rounded = [...document.querySelectorAll('body *')].filter((el) => !el.closest(skip))
    .filter((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius) > 0.5).map(cls).slice(0, 20);
  const grads = [...document.querySelectorAll('body *')].filter((el) => !el.closest(skip))
    .filter((el) => getComputedStyle(el).backgroundImage !== 'none').map(cls).slice(0, 20);
  const dark = [...document.querySelectorAll('body *')].filter((el) => !el.closest(skip + ',.home-film,.film-cinema,.network,.characters-network,.featured-poem'))
    .filter((el) => { const c = parse(getComputedStyle(el).backgroundColor); return c && c.a > 0.5 && lum(c) < 0.16; })
    .map((el) => cls(el) + ' ' + getComputedStyle(el).backgroundColor).slice(0, 20);
  return { rounded: [...new Set(rounded)], grads: [...new Set(grads)], dark: [...new Set(dark)] };
})()`

for (const route of routes) {
  await send('Page.navigate', { url: `http://localhost:5188/#${route}` })
  await sleep(1600)
  const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true })
  const v = res.result.value || {}
  console.log(`\n== ${route}`)
  console.log('  round:', (v.rounded || []).join(' | ') || '-')
  console.log('  grad :', (v.grads || []).join(' | ') || '-')
  console.log('  dark :', (v.dark || []).join(' | ') || '-')
}
ws.close()
await fetch(`${CDP}/json/close/${target.id}`)
