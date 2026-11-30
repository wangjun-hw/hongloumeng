const CDP = 'http://127.0.0.1:9222'
const BASE = 'http://127.0.0.1:5188'

const CASES = [
  ['/#/', 320],
  ['/#/', 768],
  ['/#/', 1024],
  ['/#/', 1280],
  ['/#/chapters', 768],
  ['/#/characters', 320],
  ['/#/characters', 768],
  ['/#/characters/lin-daiyu', 320],
  ['/#/garden', 320],
  ['/#/garden', 768],
  ['/#/poetry', 320],
  ['/#/poetry/zanghua-yin', 320],
  ['/#/poetry/zanghua-yin', 768],
  ['/#/history', 320],
  ['/#/literature/naming', 320],
  ['/#/artifacts', 320],
  ['/#/clothing', 320],
  ['/#/film', 320],
]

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

await send('Runtime.enable')
await send('Page.enable')

const results = []
for (const [path, width] of CASES) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 })
  await send('Page.navigate', { url: BASE + path })
  await sleep(1200)
  const res = await send('Runtime.evaluate', {
    expression: `(() => {
      const w = innerWidth
      const bad = [...document.querySelectorAll('body *')].map(el => {
        const r = el.getBoundingClientRect()
        return { tag: el.tagName, cls: String(el.className).slice(0, 40), right: Math.round(r.right), left: Math.round(r.left) }
      }).filter(x => x.right > w + 4 || x.left < -4).slice(0, 5)
      return {
        docW: document.documentElement.scrollWidth,
        bodyW: document.body.scrollWidth,
        innerW: w,
        overflow: document.documentElement.scrollWidth - w,
        bad,
      }
    })()`,
    returnByValue: true,
  })
  results.push({ path, width, ...res.result.value })
}

console.log(JSON.stringify(results, null, 2))
await fetch(`${CDP}/json/close/${target.id}`)
ws.close()
