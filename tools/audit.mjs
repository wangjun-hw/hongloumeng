/**
 * audit.mjs 閳?闁劙銆夊ù瀣櫤閿涙碍铆閸氭垶瀛╅崙鎭掆偓浣衡敄濡楋絻鈧礁娓剧憴?濞撴劕褰夊▓瀣殌閵嗕礁顕В鏂垮閵嗕焦甯堕崚璺哄酱闁挎瑨顕ら妴? * 閻劍纭堕敍姝痮de tools/audit.mjs [width]
 */
const CDP = 'http://127.0.0.1:9222'
const width = Number(process.argv[2] || 1440)
const routes = [
  '/',
  '/chapters',
  '/chapters/1',
  '/characters',
  '/characters/lin-daiyu',
  '/garden',
  '/poetry',
  '/poetry/zanghua-yin',
  '/history',
  '/literature',
  '/literature/naming',
  '/artifacts',
  '/clothing',
  '/film',
]

const target = await (await fetch(`${CDP}/json/new?about:blank`, { method: 'PUT' })).json()
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((res, rej) => {
  ws.addEventListener('open', res)
  ws.addEventListener('error', rej)
})
let id = 0
const pending = new Map()
const errors = []
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data)
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id)
    pending.delete(msg.id)
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
  } else if (msg.method === 'Runtime.exceptionThrown') {
    errors.push((msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text || '').slice(0, 160))
  } else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
    errors.push((msg.params.entry.text || '').slice(0, 160))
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
await send('Log.enable')
await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 700 })

const probe = `(() => {
  const vw = document.documentElement.clientWidth;
  const H = document.documentElement.scrollHeight;
  const txt = (el) => (el.innerText || '').replace(/\\s+/g, ' ').trim();
  const rect = (el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY) }; };
  const blocks = [...document.querySelectorAll('p,h1,h2,h3,h4,li,blockquote,figcaption,td,th,button,a')]
    .filter((el) => !el.closest('.binding,.tab-rail,.site-header,.search-overlay'))
    .map((el) => { const r = rect(el); return txt(el).length ? [r.top, r.bottom] : null; }).filter(Boolean);
  const media = [...document.querySelectorAll('svg,canvas,img')]
    .filter((el) => !el.closest('.binding,.tab-rail,.site-header,.search-overlay') && el.getBoundingClientRect().height > 24)
    .map((el) => { const r = rect(el); return [r.top, r.bottom]; });
  const spans = blocks.concat(media).sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const s of spans) { const last = merged[merged.length - 1]; if (last && s[0] <= last[1] + 8) last[1] = Math.max(last[1], s[1]); else merged.push([s[0], s[1]]); }
  let gaps = 0, prev = 0, worst = 0;
  for (const [a, b] of merged) { if (a - prev > 400) { gaps++; worst = Math.max(worst, a - prev); } prev = Math.max(prev, b); }
  const inScroller = (el) => { let n = el.parentElement; while (n) { const s = getComputedStyle(n); if (s.overflowX === 'auto' || s.overflowX === 'scroll') return true; n = n.parentElement; } return false; };
  const over = [...document.querySelectorAll('body *')].filter((el) => !el.closest('.tab-rail,.binding') && !inScroller(el))
    .map((el) => el.getBoundingClientRect()).filter((r) => r.right > vw + 1 || r.left < -1).length;
  const rounded = [...document.querySelectorAll('body *')].filter((el) => !el.closest('.binding,.tab-rail'))
    .filter((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius) > 0.5).length;
  const grads = [...document.querySelectorAll('body *')].filter((el) => !el.closest('.binding,.tab-rail'))
    .filter((el) => getComputedStyle(el).backgroundImage !== 'none').length;
  const parse = (c) => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(',').map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const bgOf = (el) => { let n = el; while (n) { const c = parse(getComputedStyle(n).backgroundColor); if (c && c.a > 0.5) return c; n = n.parentElement; } return { r: 255, g: 255, b: 255, a: 1 }; };
  let low = 0, lowest = 9;
  [...document.querySelectorAll('p,li,td,figcaption')].filter((el) => txt(el).length > 12)
    .forEach((el) => { const fg = parse(getComputedStyle(el).color); if (!fg) return; const bg = bgOf(el); const L1 = lum(fg), L2 = lum(bg); const ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05); if (ratio < 4.5) low++; lowest = Math.min(lowest, ratio); });
  const main = document.querySelector('main');
  const shell = document.querySelector('.manual');
  return {
    vw, docW: document.documentElement.scrollWidth, H, over, rounded, grads, gaps, worst,
    low: Math.round(lowest * 100) / 100,
    leafTop: main ? Math.round(main.getBoundingClientRect().top) : null,
    board: shell ? getComputedStyle(shell).backgroundColor : null,
    h1: (document.querySelector('h1')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 40),
    kids: main ? [...main.children].length : 0,
  };
})()`

console.log(`width=${width}  ${'route'.padEnd(24)} overflow round grad gaps worst  low   board              h1`)
for (const route of routes) {
  errors.length = 0
  await send('Page.navigate', { url: `http://localhost:5188/#${route}` })
  await sleep(1800)
  const res = await send('Runtime.evaluate', { expression: probe, returnByValue: true })
  const v = res.result.value || {}
  const err = errors.length ? `  ERR: ${errors[0]}` : ''
  console.log(
    `${''.padEnd(9)}${route.padEnd(24)} ${String(v.over).padStart(3)}     ${String(v.rounded).padStart(3)}  ${String(v.grads).padStart(3)}  ${String(v.gaps).padStart(3)}  ${String(v.worst || 0).padStart(4)} ${String(v.low).padStart(5)}  ${String(v.docW)}/${String(v.vw)}  ${String(v.board).padEnd(18)} ${v.h1}${err}`,
  )
}
ws.close()
await fetch(`${CDP}/json/close/${target.id}`)



