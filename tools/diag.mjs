const CDP = 'http://127.0.0.1:9222'
const url = process.argv[2]
const width = Number(process.argv[3] || 1440)

const target = await (await fetch(`${CDP}/json/new?about:blank`, { method: 'PUT' })).json()
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((res, rej) => {
  ws.addEventListener('open', res)
  ws.addEventListener('error', rej)
})
let id = 0
const pending = new Map()
const events = []
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data)
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id)
    pending.delete(msg.id)
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
  } else if (msg.method) events.push(msg)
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
  height: 1200,
  deviceScaleFactor: 1,
  mobile: width < 600,
})
await send('Page.navigate', { url })
await sleep(2500)

const expr = `(() => {
  const out = []
  const vw = innerWidth
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect()
    if (r.width === 0 && r.height === 0) continue
    if (r.right > vw + 2 || r.left < -2 || el.scrollWidth > el.clientWidth + 4) {
      out.push({
        tag: el.tagName,
        cls: (el.className && typeof el.className === 'string') ? el.className.slice(0, 60) : '',
        left: Math.round(r.left),
        right: Math.round(r.right),
        w: Math.round(r.width),
        sw: el.scrollWidth,
        cw: el.clientWidth,
        text: (el.innerText || '').replace(/\\s+/g, ' ').slice(0, 30),
      })
    }
    if (out.length > 40) break
  }
  const cs = (s, p) => { const el = document.querySelector(s); return el ? getComputedStyle(el)[p] : null }
  return {
    title: document.title,
    charset: document.characterSet,
    h1: document.querySelector('h1')?.innerText,
    docW: document.documentElement.scrollWidth,
    bodyW: document.body.scrollWidth,
    innerWidth: vw,
    scrollY,
    overflowing: out,
    styles: {
      vertical: {
        writingMode: cs('.poem-vertical', 'writingMode'),
        overflowX: cs('.poem-vertical', 'overflowX'),
        width: cs('.poem-vertical', 'width'),
        height: cs('.poem-vertical', 'height'),
        scrollWidth: document.querySelector('.poem-vertical')?.scrollWidth,
        clientWidth: document.querySelector('.poem-vertical')?.clientWidth,
      },
    },
  }
})()`

const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true })
console.log(JSON.stringify(res.result.value, null, 2))
const errors = events
  .filter((e) => e.method === 'Runtime.exceptionThrown' || (e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error') || (e.method === 'Log.entryAdded' && e.params.entry.level === 'error'))
  .map((e) => e.params?.exceptionDetails?.exception?.description || e.params?.args?.map((a) => a.value ?? a.description).join(' ') || e.params?.entry?.text)
console.log('ERRORS:', JSON.stringify(errors, null, 2))
await fetch(`${CDP}/json/close/${target.id}`)
ws.close()
