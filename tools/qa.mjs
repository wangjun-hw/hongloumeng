/* 页面体检：通过 Chrome DevTools Protocol 收集渲染指标、横向溢出、关键元素与截图 */
import { writeFile } from 'node:fs/promises'

const CDP = 'http://127.0.0.1:9222'
const BASE = 'http://127.0.0.1:5188'
const SHOTS = 'C:/Users/Administrator/workspace/hongloumeng/shots'

const ROUTES = [
  { path: '/', name: 'home', viewport: [1440, 1000] },
  { path: '/chapters', name: 'chapters', viewport: [1440, 1200] },
  { path: '/chapters/1', name: 'chapter-1', viewport: [1440, 1200] },
  { path: '/chapters/52', name: 'chapter-52', viewport: [1440, 1200] },
  { path: '/characters', name: 'characters', viewport: [1440, 1200] },
  { path: '/characters/lin-daiyu', name: 'character-daiyu', viewport: [1440, 1200] },
  { path: '/garden', name: 'garden', viewport: [1440, 1200] },
  { path: '/garden?spot=hengwuyuan', name: 'garden-spot', viewport: [1440, 1200] },
  { path: '/poetry', name: 'poetry', viewport: [1440, 1200] },
  { path: '/poetry/zanghua-yin', name: 'poem-zanghua', viewport: [1440, 1200] },
  { path: '/history', name: 'history', viewport: [1440, 1200] },
  { path: '/literature', name: 'literature', viewport: [1440, 1200] },
  { path: '/literature/naming', name: 'literature-naming', viewport: [1440, 1200] },
  { path: '/artifacts', name: 'artifacts', viewport: [1440, 1200] },
  { path: '/clothing', name: 'clothing', viewport: [1440, 1200] },
  { path: '/film', name: 'film', viewport: [1440, 1200] },
  { path: '/', name: 'home-mobile', viewport: [390, 844] },
  { path: '/characters/lin-daiyu', name: 'character-mobile', viewport: [390, 844] },
]

class Client {
  constructor(ws) {
    this.ws = ws
    this.id = 0
    this.pending = new Map()
    this.events = []
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data)
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id)
        this.pending.delete(msg.id)
        if (msg.error) reject(new Error(msg.error.message))
        else resolve(msg.result)
      } else if (msg.method) {
        this.events.push(msg)
      }
    })
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.id
      this.pending.set(id, { resolve, reject })
      this.ws.send(JSON.stringify({ id, method, params }))
    })
  }
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url)
    ws.addEventListener('open', () => resolve(new Client(ws)))
    ws.addEventListener('error', reject)
  })
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function newTarget() {
  const res = await fetch(`${CDP}/json/new?about:blank`, { method: 'PUT' })
  return res.json()
}

async function closeTarget(id) {
  await fetch(`${CDP}/json/close/${id}`).catch(() => {})
}

const METRICS = `(() => {
  const q = (s) => document.querySelectorAll(s).length
  const rect = (s) => {
    const el = document.querySelector(s)
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }
  }
  const style = (s, p) => {
    const el = document.querySelector(s)
    return el ? getComputedStyle(el)[p] : null
  }
  return {
    title: document.title,
    textLength: document.body.innerText.replace(/\\s/g, '').length,
    docHeight: document.documentElement.scrollHeight,
    viewport: { w: innerWidth, h: innerHeight },
    overflowX: document.documentElement.scrollWidth - innerWidth,
    counts: {
      navLinks: q('.nav__link'),
      chapterCards: q('.chapter-card'),
      charCards: q('.char-card'),
      poemCards: q('.poem-card'),
      gardenTiles: q('.garden-tile'),
      artifactCards: q('.artifact-card'),
      filmTabs: q('.film-tab'),
      h1: q('h1'),
    },
    rects: {
      header: rect('.site-header'),
      hero: rect('.hero'),
      heroTitle: rect('.hero__title'),
      pageHead: rect('.page-head'),
      pageTitle: rect('.page-head__title'),
      poemVertical: rect('.poem-vertical'),
      poemLine: rect('.poem-vertical__line'),
      gmap: rect('.gmap__svg'),
      filmFrame: rect('.film-frame'),
      filmCanvas: rect('.film-canvas'),
      chartBar: rect('.chapter-chart__bar'),
      timeline: rect('.timeline'),
    },
    flags: {
      bodyOverflowX: getComputedStyle(document.body).overflowX,
      heroTitleFont: style('.hero__title', 'fontFamily'),
      poemWritingMode: style('.poem-vertical', 'writingMode'),
      canvasBg: style('.film-canvas', 'backgroundColor'),
    },
  }
})()`

const report = []

for (const route of ROUTES) {
  const target = await newTarget()
  const client = await connect(target.webSocketDebuggerUrl)
  await client.send('Page.enable')
  await client.send('Runtime.enable')
  await client.send('Log.enable')
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: route.viewport[0],
    height: route.viewport[1],
    deviceScaleFactor: 1,
    mobile: route.viewport[0] < 600,
  })

  const errors = []
  const applyErrors = () => {
    for (const ev of client.events) {
      if (ev.method === 'Runtime.exceptionThrown') {
        errors.push('EXCEPTION: ' + (ev.params.exceptionDetails?.text ?? ''))
      }
      if (ev.method === 'Runtime.consoleAPICalled' && ev.params.type === 'error') {
        errors.push('CONSOLE: ' + ev.params.args.map((a) => a.value ?? a.description ?? '').join(' '))
      }
      if (ev.method === 'Log.entryAdded' && ev.params.entry.level === 'error') {
        errors.push('LOG: ' + ev.params.entry.text)
      }
    }
    client.events.length = 0
  }

  const url = `${BASE}/#${route.path}`
  await client.send('Page.navigate', { url })
  await sleep(route.name === 'film' ? 3000 : 1800)
  applyErrors()

  let metrics = null
  try {
    const res = await client.send('Runtime.evaluate', {
      expression: METRICS,
      returnByValue: true,
      awaitPromise: false,
    })
    metrics = res.result.value
  } catch (e) {
    errors.push('EVAL: ' + e.message)
  }

  let shot = null
  try {
    const res = await client.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
    })
    const file = `${SHOTS}/${route.name}.png`
    await writeFile(file, Buffer.from(res.data, 'base64'))
    shot = file
  } catch (e) {
    errors.push('SHOT: ' + e.message)
  }

  report.push({ route: route.path, name: route.name, metrics, errors, shot })
  await closeTarget(target.id)
  await client.ws.close()
}

await writeFile('C:/Users/Administrator/workspace/hongloumeng/shots/report.json', JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
