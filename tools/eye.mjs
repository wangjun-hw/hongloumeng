/**
 * eye.mjs — 用 DOM 测量代替肉眼：把一页的版面事实打印出来。
 * 用法：node tools/eye.mjs <url> <width> [height]
 */
const CDP = 'http://127.0.0.1:9222'
const url = process.argv[2]
const width = Number(process.argv[3] || 1440)
const height = Number(process.argv[4] || 900)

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
await send('Log.enable')
await send('Emulation.setDeviceMetricsOverride', {
  width,
  height,
  deviceScaleFactor: 1,
  mobile: width < 700,
})
await send('Page.navigate', { url })
await sleep(2600)

const expr = `(() => {
  const vw = innerWidth, vh = innerHeight;
  const H = document.documentElement.scrollHeight;
  const txt = (el) => (el.innerText || '').replace(/\\s+/g, ' ').trim();
  const rect = (el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height) }; };

  const main = document.querySelector('main') || document.body;
  const sections = [...main.children].map((el) => ({
    cls: String(el.className || el.tagName).slice(0, 60),
    ...(({ top, h }) => ({ top, h })) (rect(el)),
    text: txt(el).length,
    media: el.querySelectorAll('svg,canvas,img,figure').length,
  }));

  const blocks = [...document.querySelectorAll('p,h1,h2,h3,h4,li,blockquote,figcaption,td,th,button,a')]
    .filter((el) => !el.closest('.binding,.tab-rail,.site-header,.search-overlay'))
    .map((el) => {
      const r = rect(el);
      const t = txt(el);
      return t.length ? { top: r.top, bottom: r.bottom, tag: el.tagName, n: t.length } : null;
    }).filter(Boolean);

  const media = [...document.querySelectorAll('svg,canvas,img,video,iframe')]
    .filter((el) => !el.closest('.binding,.tab-rail,.site-header,.search-overlay') && el.getBoundingClientRect().height > 24)
    .map((el) => rect(el));

  const spans = blocks.map((b) => [b.top, b.bottom]).concat(media.map((m) => [m.top, m.bottom]))
    .sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const s of spans) {
    const last = merged[merged.length - 1];
    if (last && s[0] <= last[1] + 8) last[1] = Math.max(last[1], s[1]);
    else merged.push([s[0], s[1]]);
  }
  const gaps = [];
  let prev = 0;
  for (const [a, b] of merged) { if (a - prev > 320) gaps.push({ from: prev, to: a, size: a - prev }); prev = Math.max(prev, b); }
  if (H - prev > 320) gaps.push({ from: prev, to: H, size: H - prev });

  const over = [...document.querySelectorAll('body *')]
    .filter((el) => !el.closest('.tab-rail,.binding'))
    .map((el) => ({ el, r: rect(el) }))
    .filter(({ r }) => r.right > document.documentElement.clientWidth + 1 || r.left < -1)
    .slice(0, 12)
    .map(({ el, r }) => ({ cls: String(el.className || el.tagName).slice(0, 46), left: r.left, right: r.right, w: r.w }));

  const parse = (c) => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(',').map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const bgOf = (el) => { let n = el; while (n) { const c = parse(getComputedStyle(n).backgroundColor); if (c && c.a > 0.5) return c; n = n.parentElement; } return { r: 255, g: 255, b: 255, a: 1 }; };
  const lowList = [...document.querySelectorAll('p,li,td,figcaption,h1,h2,h3,span')]
    .filter((el) => (el.innerText || '').trim().length > 6)
    .map((el) => {
      const st = getComputedStyle(el);
      const fg = parse(st.color);
      if (!fg) return null;
      const bg = bgOf(el);
      const L1 = lum(fg), L2 = lum(bg);
      const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      return { cls: String(el.className || el.tagName).slice(0, 44), ratio: Math.round(ratio * 100) / 100, color: st.color };
    })
    .filter(Boolean)
    .filter((x) => x.ratio < 3.2)
    .sort((a, b) => a.ratio - b.ratio)
    .slice(0, 12);
  const samples = [...document.querySelectorAll('p,li,td,figcaption')]
    .filter((el) => txt(el).length > 12 && el.getBoundingClientRect().height > 0)
    .slice(0, 60)
    .map((el) => {
      const st = getComputedStyle(el);
      const fg = parse(st.color); const bg = bgOf(el);
      if (!fg) return null;
      const L1 = lum(fg), L2 = lum(bg);
      const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      return { cls: String(el.className || el.tagName).slice(0, 34), ratio: Math.round(ratio * 100) / 100, size: st.fontSize, family: st.fontFamily.split(',')[0] };
    }).filter(Boolean);

  const worst = samples.slice().sort((a, b) => a.ratio - b.ratio).slice(0, 8);

  const tabs = [...document.querySelectorAll('.tab-rail .tab')].map((el) => ({ label: txt(el), ...(({ top, h, left, right }) => ({ top, h, left, right }))(rect(el)) }));

  const fonts = {};
  [...document.querySelectorAll('p,h1,h2,h3,li,span,a,button')].slice(0, 400).forEach((el) => {
    const f = getComputedStyle(el).fontFamily.split(',')[0].replace(/"/g, '');
    fonts[f] = (fonts[f] || 0) + 1;
  });

  const rounded = [...document.querySelectorAll('body *')]
    .filter((el) => !el.closest('.binding'))
    .filter((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius) > 0.5)
    .slice(0, 14)
    .map((el) => ({ cls: String(el.className || el.tagName).slice(0, 48), r: getComputedStyle(el).borderTopLeftRadius }));

  const gradients = [...document.querySelectorAll('body *')]
    .filter((el) => !el.closest('.binding'))
    .filter((el) => getComputedStyle(el).backgroundImage !== 'none')
    .slice(0, 14)
    .map((el) => ({ cls: String(el.className || el.tagName).slice(0, 48), img: getComputedStyle(el).backgroundImage.slice(0, 70) }));

  const darkBg = [...document.querySelectorAll('body *')]
    .filter((el) => !el.closest('.binding,.tab-rail,.site-header,.site-footer,.home-film,.film-cinema,.network,.characters-network'))
    .filter((el) => {
      const c = parse(getComputedStyle(el).backgroundColor)
      if (!c || c.a < 0.5) return false
      return lum(c) < 0.16
    })
    .slice(0, 16)
    .map((el) => ({ cls: String(el.className || el.tagName).slice(0, 44), bg: getComputedStyle(el).backgroundColor }))

  return {
    viewport: { vw, vh }, scrollH: H,
    docW: document.documentElement.scrollWidth,
    innerW: innerWidth,
    rounded, gradients, lowList, darkBg,
    sections, gaps,
    overflow: over,
    tabs,
    fonts,
    contrastLow: worst.filter((s) => s.ratio < 4.5),
    contrastSamples: samples.length,
    links: [...document.querySelectorAll('a[href]')].slice(0, 40).map((a) => a.getAttribute('href')),
    shell: (() => { const m = document.querySelector('.manual'); if (!m) return null; const r = rect(m); const st = getComputedStyle(m); return { bg: st.backgroundColor, top: r.top, left: r.left, w: r.w, h: r.h }; })(),
  };
})()`

const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true })
console.log(JSON.stringify(res.result.value, null, 2))
ws.close()
await fetch(`${CDP}/json/close/${target.id}`)
