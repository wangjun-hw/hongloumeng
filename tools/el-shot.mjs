const CDP = 'http://127.0.0.1:9222'
const url = process.argv[2]
const selector = process.argv[3]
const out = process.argv[4]
const width = Number(process.argv[5] || 1440)
const height = Number(process.argv[6] || 1200)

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
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: width < 600 })
await send('Page.navigate', { url })
await sleep(2200)
await send('Runtime.evaluate', {
  expression: `document.querySelector('${selector}').scrollIntoView({block:'center'})`,
})
await sleep(800)
const rectRes = await send('Runtime.evaluate', {
  expression: `(() => { const r = document.querySelector('${selector}').getBoundingClientRect(); return {x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height}; })()`,
  returnByValue: true,
})
const r = rectRes.result.value
const shot = await send('Page.captureScreenshot', {
  format: 'png',
  captureBeyondViewport: true,
  clip: { x: r.x, y: r.y, width: r.w, height: r.h, scale: 1 },
})
const { writeFile } = await import('node:fs/promises')
await writeFile(out, Buffer.from(shot.data, 'base64'))
console.log(JSON.stringify({ out, rect: r }))
await fetch(`${CDP}/json/close/${target.id}`)
ws.close()
