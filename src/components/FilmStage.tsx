import { useEffect, useRef } from 'react'
import type { VideoScene } from '../data/types'

const DURATION = 18

type Particle = {
  kind: 'petal' | 'leaf' | 'snow' | 'firefly' | 'butterfly'
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  vr: number
  phase: number
  alpha: number
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function makeParticles(season: VideoScene['season']): Particle[] {
  if (season === '春') {
    return Array.from({ length: 46 }, () => ({
      kind: 'petal' as const,
      x: rand(0, 1),
      y: rand(-0.1, 1),
      vx: rand(-0.02, 0.01),
      vy: rand(0.035, 0.075),
      size: rand(2.5, 5.5),
      rot: rand(0, Math.PI * 2),
      vr: rand(-1.6, 1.6),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.35, 0.8),
    }))
  }
  if (season === '夏') {
    const fireflies: Particle[] = Array.from({ length: 14 }, () => ({
      kind: 'firefly',
      x: rand(0.1, 0.95),
      y: rand(0.45, 0.9),
      vx: rand(-0.008, 0.008),
      vy: rand(-0.01, 0.004),
      size: rand(1.2, 2.6),
      rot: 0,
      vr: 0,
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.3, 0.85),
    }))
    const butterflies: Particle[] = Array.from({ length: 7 }, () => ({
      kind: 'butterfly',
      x: rand(0.2, 0.85),
      y: rand(0.35, 0.72),
      vx: rand(-0.02, 0.02),
      vy: rand(-0.012, 0.012),
      size: rand(4, 7),
      rot: rand(-0.3, 0.3),
      vr: 0,
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.5, 0.9),
    }))
    return [...fireflies, ...butterflies]
  }
  if (season === '秋') {
    return Array.from({ length: 26 }, () => ({
      kind: 'leaf' as const,
      x: rand(0, 1),
      y: rand(-0.1, 1),
      vx: rand(-0.035, 0.02),
      vy: rand(0.03, 0.06),
      size: rand(2.5, 5),
      rot: rand(0, Math.PI * 2),
      vr: rand(-2.4, 2.4),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.4, 0.75),
    }))
  }
  return Array.from({ length: 110 }, () => ({
    kind: 'snow' as const,
    x: rand(0, 1),
    y: rand(-0.1, 1),
    vx: rand(-0.015, 0.015),
    vy: rand(0.025, 0.06),
    size: rand(0.8, 2.8),
    rot: 0,
    vr: 0,
    phase: rand(0, Math.PI * 2),
    alpha: rand(0.35, 0.9),
  }))
}

function updateParticles(ps: Particle[], dt: number) {
  for (const p of ps) {
    p.phase += dt
    p.rot += p.vr * dt
    p.x += p.vx * dt + Math.sin(p.phase * 1.4) * 0.008 * dt
    p.y += p.vy * dt
    if (p.y > 1.05) {
      p.y = -0.05
      p.x = Math.random()
    }
    if (p.x < -0.05) p.x = 1.05
    if (p.x > 1.05) p.x = -0.05
    if (p.kind === 'firefly') {
      p.x += Math.sin(p.phase * 0.9) * 0.01 * dt
      p.y += Math.cos(p.phase * 0.7) * 0.008 * dt
    }
    if (p.kind === 'butterfly') {
      p.x += Math.sin(p.phase * 1.1) * 0.03 * dt
      p.y += Math.cos(p.phase * 1.6) * 0.02 * dt
      if (p.x < 0.12) p.vx = Math.abs(p.vx)
      if (p.x > 0.9) p.vx = -Math.abs(p.vx)
      if (p.y < 0.3) p.vy = Math.abs(p.vy)
      if (p.y > 0.78) p.vy = -Math.abs(p.vy)
    }
  }
}

function sky(ctx: CanvasRenderingContext2D, w: number, h: number, colors: [string, string, string]) {
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, colors[0])
  g.addColorStop(0.62, colors[1])
  g.addColorStop(1, colors[2])
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

function moon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  glow: number,
) {
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, glow)
  g.addColorStop(0, color)
  g.addColorStop(0.25, color)
  g.addColorStop(1, 'rgba(255,240,210,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, glow, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

function mountains(
  ctx: CanvasRenderingContext2D,
  w: number,
  baseY: number,
  amp: number,
  color: string,
  offset: number,
  snow = false,
) {
  ctx.beginPath()
  ctx.moveTo(0, baseY)
  for (let x = 0; x <= w; x += Math.max(8, w / 120)) {
    const nx = x / w
    const y =
      baseY -
      Math.sin(nx * Math.PI * 2.2 + offset) * amp -
      Math.sin(nx * Math.PI * 5.3 + offset * 1.7) * amp * 0.35
    ctx.lineTo(x, y)
  }
  ctx.lineTo(w, baseY + 40)
  ctx.lineTo(0, baseY + 40)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()

  if (snow) {
    ctx.save()
    ctx.clip()
    ctx.strokeStyle = 'rgba(245,246,242,0.5)'
    ctx.lineWidth = 1.4
    for (let i = 0; i < 7; i += 1) {
      const y = baseY - amp * 0.7 + i * 5
      ctx.beginPath()
      ctx.moveTo(w * (0.12 + i * 0.11), y)
      ctx.quadraticCurveTo(w * 0.3, y - 6, w * (0.42 + i * 0.06), y + 2)
      ctx.stroke()
    }
    ctx.restore()
  }
}

function water(ctx: CanvasRenderingContext2D, w: number, h: number, top: number, color: string) {
  const g = ctx.createLinearGradient(0, top, 0, h)
  g.addColorStop(0, color)
  g.addColorStop(1, 'rgba(8,10,10,0.85)')
  ctx.fillStyle = g
  ctx.fillRect(0, top, w, h - top)

  ctx.strokeStyle = 'rgba(235,220,185,0.16)'
  ctx.lineWidth = 1
  for (let i = 0; i < 7; i += 1) {
    const y = top + 16 + i * ((h - top) / 9)
    const x = w * (0.25 + (i % 3) * 0.22)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + 30, y - 3, x + 68, y)
    ctx.stroke()
  }
}

function pavilion(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  color: string,
  roofSnow = false,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  ctx.fillStyle = color

  ctx.beginPath()
  ctx.moveTo(-64, 0)
  ctx.quadraticCurveTo(-28, -36, 0, -42)
  ctx.quadraticCurveTo(28, -36, 64, 0)
  ctx.quadraticCurveTo(28, -11, 0, -13)
  ctx.quadraticCurveTo(-28, -11, -64, 0)
  ctx.closePath()
  ctx.fill()

  ctx.fillRect(-48, 0, 96, 7)
  ctx.fillRect(-38, 7, 6, 42)
  ctx.fillRect(32, 7, 6, 42)
  ctx.fillRect(-2, 7, 4, 42)
  ctx.fillRect(-52, 49, 104, 5)

  if (roofSnow) {
    ctx.strokeStyle = 'rgba(245,246,242,0.72)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(-64, -1)
    ctx.quadraticCurveTo(-28, -37, 0, -43)
    ctx.quadraticCurveTo(28, -37, 64, -1)
    ctx.stroke()
  }
  ctx.restore()
}

function lady(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  color: string,
  hoe = true,
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  ctx.fillStyle = color
  ctx.strokeStyle = color
  ctx.lineWidth = 2.4
  ctx.lineCap = 'round'

  ctx.beginPath()
  ctx.moveTo(0, -58)
  ctx.quadraticCurveTo(-17, -36, -20, 0)
  ctx.lineTo(20, 0)
  ctx.quadraticCurveTo(17, -36, 0, -58)
  ctx.fill()

  ctx.beginPath()
  ctx.ellipse(0, -70, 8, 14, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.beginPath()
  ctx.arc(0, -92, 8, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(0, -101, 5, 0, Math.PI * 2)
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(4, -76)
  ctx.quadraticCurveTo(18, -62, 14, -40)
  ctx.stroke()

  if (hoe) {
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(14, -40)
    ctx.lineTo(42, -112)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(36, -108)
    ctx.lineTo(48, -104)
    ctx.lineTo(44, -96)
    ctx.closePath()
    ctx.fill()
  }

  ctx.beginPath()
  ctx.ellipse(-24, 2, 13, 7, -0.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function boat(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  ctx.fillStyle = 'rgba(8,9,10,0.88)'
  ctx.beginPath()
  ctx.moveTo(-46, 0)
  ctx.quadraticCurveTo(-20, 12, 46, 0)
  ctx.quadraticCurveTo(20, 9, -46, 0)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = 'rgba(8,9,10,0.9)'
  ctx.beginPath()
  ctx.ellipse(-8, -18, 7, 10, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(-8, -31, 5, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(12, -16, 6, 9, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(12, -27, 4.5, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = 'rgba(8,9,10,0.8)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(34, -56)
  ctx.lineTo(34, -2)
  ctx.stroke()
  ctx.restore()
}

function reeds(ctx: CanvasRenderingContext2D, w: number, h: number, color: string) {
  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = 1.5
  for (let i = 0; i < 26; i += 1) {
    const x = w * (0.02 + i * 0.013)
    const baseY = h * (0.86 + (i % 4) * 0.015)
    const topY = baseY - h * (0.1 + (i % 5) * 0.018)
    ctx.beginPath()
    ctx.moveTo(x, baseY)
    ctx.quadraticCurveTo(x + 6, (baseY + topY) / 2, x + 2, topY)
    ctx.stroke()
    ctx.beginPath()
    ctx.ellipse(x + 2, topY, 2.2, 6, -0.18, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function plumBranch(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.save()
  ctx.strokeStyle = 'rgba(24,20,16,0.85)'
  ctx.lineWidth = 5
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(-10, -10)
  ctx.bezierCurveTo(w * 0.08, h * 0.05, w * 0.13, h * 0.14, w * 0.2, h * 0.16)
  ctx.stroke()
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(w * 0.1, h * 0.1)
  ctx.quadraticCurveTo(w * 0.12, h * 0.2, w * 0.11, h * 0.24)
  ctx.stroke()

  const blossoms = [
    [0.05, 0.06], [0.08, 0.1], [0.11, 0.12], [0.15, 0.15], [0.19, 0.16],
    [0.09, 0.2], [0.12, 0.24], [0.16, 0.2], [0.21, 0.2],
  ]
  for (const [bx, by] of blossoms) {
    const x = w * bx
    const y = h * by
    ctx.fillStyle = 'rgba(176,64,54,0.9)'
    for (let k = 0; k < 5; k += 1) {
      const a = (k / 5) * Math.PI * 2
      ctx.beginPath()
      ctx.arc(x + Math.cos(a) * 3.2, y + Math.sin(a) * 3.2, 2.4, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = 'rgba(245,225,190,0.9)'
    ctx.beginPath()
    ctx.arc(x, y, 1.4, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function lotus(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = 'rgba(37,58,45,0.9)'
  ctx.beginPath()
  ctx.ellipse(0, 0, r, r * 0.55, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(28,45,35,0.95)'
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(r * 0.85, -r * 0.15)
  ctx.lineTo(r * 0.5, r * 0.4)
  ctx.closePath()
  ctx.fill()

  if (r > 20) {
    ctx.fillStyle = 'rgba(220,170,170,0.85)'
    for (let i = 0; i < 5; i += 1) {
      const a = -Math.PI / 2 + (i - 2) * 0.32
      ctx.beginPath()
      ctx.ellipse(Math.cos(a) * 5, -6 + Math.sin(a) * 4, 3.2, 8, a, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()
}

function birds(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.save()
  ctx.strokeStyle = color
  ctx.lineWidth = 2 * s
  ctx.lineCap = 'round'
  for (let i = 0; i < 5; i += 1) {
    const bx = x + i * 34 * s
    const by = y + Math.sin(i * 1.7) * 12 * s
    ctx.beginPath()
    ctx.moveTo(bx - 9 * s, by)
    ctx.quadraticCurveTo(bx - 4 * s, by - 6 * s, bx, by)
    ctx.quadraticCurveTo(bx + 4 * s, by - 6 * s, bx + 9 * s, by)
    ctx.stroke()
  }
  ctx.restore()
}

function renderScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  season: VideoScene['season'],
  t: number,
  particles: Particle[],
) {
  ctx.clearRect(0, 0, w, h)

  const scale = Math.max(0.7, Math.min(w / 1200, 1.6))

  if (season === '春') {
    sky(ctx, w, h, ['#241d1a', '#5e473b', '#c89a7e'])
    moon(ctx, w * 0.78, h * 0.24, h * 0.045, 'rgba(248,231,200,0.9)', h * 0.25)
    mountains(ctx, w, h * 0.63, h * 0.1, 'rgba(35,28,22,0.5)', 0.6)
    mountains(ctx, w, h * 0.71, h * 0.08, 'rgba(24,19,15,0.72)', 2.1)
    water(ctx, w, h, h * 0.74, 'rgba(52,40,32,0.5)')

    ctx.fillStyle = 'rgba(20,16,12,0.92)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    ctx.lineTo(0, h * 0.87)
    ctx.quadraticCurveTo(w * 0.25, h * 0.82, w * 0.5, h * 0.9)
    ctx.quadraticCurveTo(w * 0.75, h * 0.98, w, h * 0.93)
    ctx.lineTo(w, h)
    ctx.closePath()
    ctx.fill()

    lady(ctx, w * 0.27, h * 0.88, scale * 1.15, 'rgba(14,11,9,0.92)')
    pavilion(ctx, w * 0.82, h * 0.65, scale * 0.72, 'rgba(15,11,9,0.85)')

    ctx.save()
    ctx.strokeStyle = 'rgba(30,24,18,0.65)'
    ctx.lineWidth = 2
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath()
      ctx.moveTo(w * (0.72 + i * 0.04), 0)
      ctx.quadraticCurveTo(w * (0.7 + i * 0.03), h * 0.18, w * (0.76 + i * 0.035), h * 0.28)
      ctx.stroke()
    }
    ctx.restore()

    for (const p of particles) {
      if (p.kind !== 'petal') continue
      ctx.save()
      ctx.translate(p.x * w, p.y * h)
      ctx.rotate(p.rot)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = 'rgba(226,186,170,0.85)'
      ctx.beginPath()
      ctx.ellipse(0, 0, p.size * 1.5, p.size * 0.65, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  } else if (season === '夏') {
    sky(ctx, w, h, ['#1a2620', '#405c4d', '#9aad90'])
    mountains(ctx, w, h * 0.6, h * 0.09, 'rgba(24,38,30,0.5)', 1.2)
    mountains(ctx, w, h * 0.68, h * 0.06, 'rgba(17,28,22,0.72)', 3)
    water(ctx, w, h, h * 0.7, 'rgba(35,53,44,0.62)')

    pavilion(ctx, w * 0.79, h * 0.63, scale * 0.8, 'rgba(16,22,17,0.88)')

    const lotusSpots = [
      [0.14, 0.84, 0.05], [0.27, 0.9, 0.07], [0.38, 0.8, 0.045],
      [0.52, 0.88, 0.06], [0.64, 0.81, 0.04], [0.2, 0.75, 0.035],
    ]
    for (const [lx, ly, lr] of lotusSpots) {
      lotus(ctx, w * lx, h * ly, h * lr)
    }

    for (const p of particles) {
      if (p.kind === 'firefly') {
        const glow = ctx.createRadialGradient(p.x * w, p.y * h, 0, p.x * w, p.y * h, p.size * 7)
        glow.addColorStop(0, `rgba(240,220,150,${0.55 + Math.sin(p.phase * 2) * 0.3})`)
        glow.addColorStop(1, 'rgba(240,220,150,0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(p.x * w, p.y * h, p.size * 7, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = 'rgba(255,240,190,0.9)'
        ctx.beginPath()
        ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2)
        ctx.fill()
      } else if (p.kind === 'butterfly') {
        const flap = Math.abs(Math.sin(p.phase * 7))
        ctx.save()
        ctx.translate(p.x * w, p.y * h)
        ctx.rotate(p.rot)
        ctx.fillStyle = 'rgba(235,210,180,0.75)'
        ctx.beginPath()
        ctx.ellipse(-p.size * 0.9, 0, p.size * 1.2 * (0.4 + flap * 0.6), p.size * 0.8, -0.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.ellipse(p.size * 0.9, 0, p.size * 1.2 * (0.4 + flap * 0.6), p.size * 0.8, 0.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }
  } else if (season === '秋') {
    sky(ctx, w, h, ['#0e1420', '#222b3d', '#454655'])
    moon(ctx, w * 0.72, h * 0.2, h * 0.055, 'rgba(248,238,210,0.95)', h * 0.32)
    mountains(ctx, w, h * 0.6, h * 0.11, 'rgba(16,20,29,0.6)', 2.4)
    mountains(ctx, w, h * 0.69, h * 0.07, 'rgba(11,14,20,0.82)', 0.4)
    water(ctx, w, h, h * 0.72, 'rgba(30,36,52,0.6)')

    ctx.save()
    ctx.strokeStyle = 'rgba(240,232,205,0.28)'
    ctx.lineWidth = 1.4
    for (let i = 0; i < 8; i += 1) {
      ctx.beginPath()
      ctx.moveTo(w * (0.66 + i * 0.015), h * (0.74 + i * 0.022))
      ctx.quadraticCurveTo(w * (0.7 + i * 0.01), h * (0.76 + i * 0.022), w * (0.74 + i * 0.008), h * (0.74 + i * 0.022))
      ctx.stroke()
    }
    ctx.restore()

    reeds(ctx, w, h, 'rgba(10,12,17,0.85)')
    boat(ctx, w * 0.47, h * 0.86, scale * 1.05)
    birds(ctx, w * 0.42, h * 0.2 + Math.sin(t * 0.4) * 8, scale * 0.9, 'rgba(230,224,205,0.4)')

    for (const p of particles) {
      if (p.kind !== 'leaf') continue
      ctx.save()
      ctx.translate(p.x * w, p.y * h)
      ctx.rotate(p.rot)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = 'rgba(178,120,70,0.8)'
      ctx.beginPath()
      ctx.ellipse(0, 0, p.size * 1.3, p.size * 0.55, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  } else {
    sky(ctx, w, h, ['#2c3032', '#6a7072', '#c3c7c4'])
    moon(ctx, w * 0.24, h * 0.2, h * 0.04, 'rgba(240,240,235,0.55)', h * 0.2)
    mountains(ctx, w, h * 0.6, h * 0.1, 'rgba(44,50,50,0.55)', 1.4, true)
    mountains(ctx, w, h * 0.7, h * 0.07, 'rgba(31,36,36,0.72)', 3.4, true)

    ctx.fillStyle = 'rgba(225,228,225,0.72)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    ctx.lineTo(0, h * 0.86)
    ctx.quadraticCurveTo(w * 0.3, h * 0.8, w * 0.55, h * 0.9)
    ctx.quadraticCurveTo(w * 0.8, h * 0.98, w, h * 0.9)
    ctx.lineTo(w, h)
    ctx.closePath()
    ctx.fill()

    pavilion(ctx, w * 0.8, h * 0.64, scale * 0.78, 'rgba(20,22,22,0.88)', true)

    lady(ctx, w * 0.3, h * 0.9, scale * 1.05, 'rgba(120,40,36,0.85)', false)
    ctx.save()
    ctx.fillStyle = 'rgba(150,52,45,0.55)'
    ctx.beginPath()
    ctx.moveTo(w * 0.3, h * 0.79)
    ctx.quadraticCurveTo(w * 0.26, h * 0.86, w * 0.25, h * 0.9)
    ctx.lineTo(w * 0.35, h * 0.9)
    ctx.quadraticCurveTo(w * 0.34, h * 0.85, w * 0.3, h * 0.79)
    ctx.closePath()
    ctx.fill()
    ctx.restore()

    plumBranch(ctx, w, h)

    for (const p of particles) {
      if (p.kind !== 'snow') continue
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = 'rgba(248,248,244,0.9)'
      ctx.beginPath()
      ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }

  const vignette = ctx.createRadialGradient(w / 2, h * 0.5, h * 0.25, w / 2, h * 0.5, h * 0.95)
  vignette.addColorStop(0, 'rgba(0,0,0,0)')
  vignette.addColorStop(1, 'rgba(5,4,3,0.55)')
  ctx.fillStyle = vignette
  ctx.fillRect(0, 0, w, h)
}

type FilmStageProps = {
  scene: VideoScene
  playing: boolean
  restartKey: number
  onEnd: () => void
  onProgress: (progress: number) => void
}

export function FilmStage({ scene, playing, restartKey, onEnd, onProgress }: FilmStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const tRef = useRef(0)
  const playingRef = useRef(playing)
  const sceneRef = useRef(scene)
  const onEndRef = useRef(onEnd)
  const onProgressRef = useRef(onProgress)
  const particlesRef = useRef<Particle[]>(makeParticles(scene.season))

  playingRef.current = playing
  sceneRef.current = scene
  onEndRef.current = onEnd
  onProgressRef.current = onProgress

  useEffect(() => {
    tRef.current = 0
    particlesRef.current = makeParticles(scene.season)
    onProgressRef.current(0)
  }, [scene.id, scene.season, restartKey])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let last = performance.now()
    let progressAt = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now

      if (playingRef.current) {
        tRef.current += dt
        if (tRef.current >= DURATION) {
          tRef.current = 0
          onEndRef.current()
        }
      }

      updateParticles(particlesRef.current, dt)
      const rect = canvas.getBoundingClientRect()
      renderScene(
        ctx,
        rect.width,
        rect.height,
        sceneRef.current.season,
        tRef.current,
        particlesRef.current,
      )

      if (now - progressAt > 120) {
        onProgressRef.current(Math.min(tRef.current / DURATION, 1))
        progressAt = now
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="film-canvas" aria-label="四时水墨动画" />
}
