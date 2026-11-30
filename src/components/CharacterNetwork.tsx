import { useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
} from 'd3-force'
import type { SimulationNodeDatum } from 'd3-force'
import { characters } from '../data/characters'
import type { Character, Family } from '../data/types'

const W = 1400
const H = 900

const FAMILY_META: Record<
  Family,
  { name: string; color: string; center: [number, number] }
> = {
  贾: { name: '贾府', color: '#c65c4d', center: [700, 420] },
  史: { name: '史家', color: '#7fa896', center: [290, 220] },
  王: { name: '王家', color: '#d0aa6a', center: [1120, 240] },
  薛: { name: '薛家', color: '#b58aa8', center: [1120, 650] },
  其他: { name: '其他', color: '#a99a82', center: [330, 640] },
}

const FAMILY_ORDER: Family[] = ['贾', '史', '王', '薛', '其他']

type NetNode = SimulationNodeDatum & {
  id: string
  name: string
  family: Family
  role: string
  emblem: string
  degree: number
  r: number
  character: Character
}

type NetLink = {
  source: string | NetNode
  target: string | NetNode
  labels: string[]
  sameFamily: boolean
}

type View = { k: number; x: number; y: number }

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

function buildNetwork() {
  const byName = new Map(characters.map((c) => [c.name, c]))
  const linkMap = new Map<string, { source: string; target: string; labels: Set<string>; sameFamily: boolean }>()

  for (const c of characters) {
    for (const rel of c.relations) {
      const target = byName.get(rel.name)
      if (!target || target.id === c.id) continue
      const [a, b] = [c.id, target.id].sort()
      const key = `${a}|${b}`
      const existing = linkMap.get(key)
      if (existing) {
        existing.labels.add(rel.label)
      } else {
        linkMap.set(key, {
          source: a,
          target: b,
          labels: new Set([rel.label]),
          sameFamily: c.family === target.family,
        })
      }
    }
  }

  const links: NetLink[] = [...linkMap.values()].map((l) => ({
    source: l.source,
    target: l.target,
    labels: [...l.labels],
    sameFamily: l.sameFamily,
  }))

  const degree = new Map<string, number>()
  const bump = (id: string) => degree.set(id, (degree.get(id) ?? 0) + 1)
  for (const l of links) {
    bump(l.source as string)
    bump(l.target as string)
  }

  const groups = new Map<Family, Character[]>()
  for (const c of characters) {
    if (!groups.has(c.family)) groups.set(c.family, [])
    groups.get(c.family)!.push(c)
  }

  const nodes: NetNode[] = []
  for (const family of FAMILY_ORDER) {
    const group = groups.get(family) ?? []
    const [cx, cy] = FAMILY_META[family].center
    group.forEach((c, i) => {
      const angle = (i / Math.max(group.length, 1)) * Math.PI * 2 + (family === '贾' ? 0.4 : 1.1)
      const radius = group.length <= 2 ? 55 + i * 92 : 48 + Math.sqrt(i / group.length) * 142
      const jitter = Math.sin((i + 1) * 12.9898) * 5
      nodes.push({
        id: c.id,
        name: c.name,
        family: c.family,
        role: c.role,
        emblem: c.emblem ?? c.name.slice(0, 1),
        degree: degree.get(c.id) ?? 0,
        r: 12 + Math.min(12, Math.sqrt(degree.get(c.id) ?? 0) * 3.4),
        character: c,
        x: cx + Math.cos(angle) * radius + jitter,
        y: cy + Math.sin(angle) * radius * 0.82 + Math.cos(i * 3.7) * 4,
      })
    })
  }

  const sim = forceSimulation<NetNode>(nodes)
    .force(
      'link',
      forceLink<NetNode, NetLink>(links)
        .id((d) => d.id)
        .distance((l) => (l.sameFamily ? 88 : 174))
        .strength((l) => (l.sameFamily ? 0.3 : 0.05)),
    )
    .force('charge', forceManyBody<NetNode>().strength(-190).distanceMax(700))
    .force('collide', forceCollide<NetNode>((d) => d.r + 14).iterations(2))
    .force('x', forceX<NetNode>((d) => FAMILY_META[d.family].center[0]).strength(0.098))
    .force('y', forceY<NetNode>((d) => FAMILY_META[d.family].center[1]).strength(0.098))
    .stop()

  for (let i = 0; i < 700; i += 1) sim.tick()

  // 冷却后再做两两碰撞校正，避免节点或名字重叠
  for (let iter = 0; iter < 36; iter += 1) {
    let moved = false
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i]
        const b = nodes[j]
        const ax = a.x ?? 0
        const ay = a.y ?? 0
        const bx = b.x ?? 0
        const by = b.y ?? 0
        let dx = bx - ax
        let dy = by - ay
        let dist = Math.hypot(dx, dy)
        const minDist = a.r + b.r + 12
        if (dist < minDist) {
          if (dist < 0.01) {
            dx = (j % 2 === 0 ? 1 : -1) * 0.8
            dy = (i % 2 === 0 ? 1 : -1) * 0.8
            dist = 1.13
          }
          const push = (minDist - dist) / 2
          const nx = dx / dist
          const ny = dy / dist
          a.x = ax - nx * push
          a.y = ay - ny * push
          b.x = bx + nx * push
          b.y = by + ny * push
          moved = true
        }
      }
    }
    nodes.forEach((n) => {
      n.x = clamp(n.x ?? 0, 80, W - 80)
      n.y = clamp(n.y ?? 0, 80, H - 90)
    })
    if (!moved) break
  }

  // 将整体布局归一化到画布中部，避免右侧或底部大片留白
  const xs = nodes.map((n) => n.x ?? 0)
  const ys = nodes.map((n) => n.y ?? 0)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const centerX = (minX + maxX) / 2
  const centerY = (minY + maxY) / 2
  const scaleX = Math.min(1.65, 1180 / Math.max(maxX - minX, 1))
  const scaleY = Math.min(1.55, 690 / Math.max(maxY - minY, 1))
  nodes.forEach((n) => {
    n.x = clamp(W / 2 + ((n.x ?? 0) - centerX) * scaleX, 80, W - 80)
    n.y = clamp(H / 2 + ((n.y ?? 0) - centerY) * scaleY, 80, H - 90)
  })

  const familyCenters = {} as Record<Family, [number, number]>
  for (const family of FAMILY_ORDER) {
    const group = nodes.filter((n) => n.family === family)
    familyCenters[family] = [
      group.reduce((s, n) => s + (n.x ?? 0), 0) / Math.max(group.length, 1),
      group.reduce((s, n) => s + (n.y ?? 0), 0) / Math.max(group.length, 1),
    ]
  }

  return { nodes, links, familyCenters }
}

function endNode(end: string | NetNode, byId: Map<string, NetNode>) {
  return typeof end === 'string' ? byId.get(end) : end
}

function initialView(): View {
  if (typeof window !== 'undefined' && window.innerWidth < 720) {
    const k = 2.4
    return { k, x: W / 2 - (W / 2) * k, y: H / 2 - (H / 2) * k }
  }
  return { k: 1, x: 0, y: 0 }
}

export function CharacterNetwork() {
  const { nodes, links, familyCenters } = useMemo(buildNetwork, [])
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes])
  const [family, setFamily] = useState<'全部' | Family>('全部')
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [view, setView] = useState<View>(initialView)
  const [dragging, setDragging] = useState(false)
  const svgRef = useRef<SVGSVGElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null)

  const activeId = hovered ?? selected
  const activeChar = activeId ? characters.find((c) => c.id === activeId) : undefined

  const neighbors = useMemo(() => {
    const set = new Set<string>()
    if (!activeId) return set
    for (const l of links) {
      const s = endNode(l.source, byId)
      const t = endNode(l.target, byId)
      if (!s || !t) continue
      if (s.id === activeId) set.add(t.id)
      if (t.id === activeId) set.add(s.id)
    }
    return set
  }, [activeId, links, byId])

  const counts = useMemo(() => {
    const map: Record<string, number> = { 全部: characters.length }
    for (const f of FAMILY_ORDER) map[f] = characters.filter((c) => c.family === f).length
    return map
  }, [])

  const dimmed = (n: NetNode) => {
    if (family !== '全部' && n.family !== family) return true
    if (activeId && n.id !== activeId && !neighbors.has(n.id)) return true
    return false
  }

  const edgeDimmed = (l: NetLink) => {
    const s = endNode(l.source, byId)
    const t = endNode(l.target, byId)
    if (!s || !t) return true
    if (family !== '全部' && s.family !== family && t.family !== family) return true
    if (activeId && s.id !== activeId && t.id !== activeId) return true
    return false
  }

  const zoomBy = (factor: number) => {
    setView((v) => {
      const k = clamp(v.k * factor, 0.65, 3.4)
      const cx = W / 2
      const cy = H / 2
      return {
        k,
        x: cx - (cx - v.x) * (k / v.k),
        y: cy - (cy - v.y) * (k / v.k),
      }
    })
  }

  const resetView = () => setView(initialView())

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const rect = svg.getBoundingClientRect()
      const px = ((e.clientX - rect.left) / rect.width) * W
      const py = ((e.clientY - rect.top) / rect.height) * H
      setView((v) => {
        const factor = e.deltaY < 0 ? 1.12 : 0.89
        const k = clamp(v.k * factor, 0.65, 3.4)
        return {
          k,
          x: px - (px - v.x) * (k / v.k),
          y: py - (py - v.y) * (k / v.k),
        }
      })
    }
    svg.addEventListener('wheel', onWheel, { passive: false })
    return () => svg.removeEventListener('wheel', onWheel)
  }, [])

  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    if ((e.target as Element).closest('.network__node')) return
    dragRef.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y }
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    setSelected(null)
  }

  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current
    const svg = svgRef.current
    if (!drag || !svg) return
    const rect = svg.getBoundingClientRect()
    const dx = ((e.clientX - drag.x) / rect.width) * W
    const dy = ((e.clientY - drag.y) / rect.height) * H
    setView((v) => ({ ...v, x: drag.vx + dx, y: drag.vy + dy }))
  }

  const endDrag = (e: ReactPointerEvent<SVGSVGElement>) => {
    dragRef.current = null
    setDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const toggleFullscreen = async () => {
    const el = stageRef.current
    if (!el) return
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await el.requestFullscreen()
    } catch {
      /* 忽略不支持全屏的浏览器 */
    }
  }

  const familyNodes = family === '全部' ? characters : characters.filter((c) => c.family === family)

  return (
    <div className="network">
      <div className="network__toolbar">
        <div className="network__filters">
          {(['全部', ...FAMILY_ORDER] as const).map((f) => (
            <button
              key={f}
              type="button"
              className={`network__chip${family === f ? ' is-active' : ''}`}
              onClick={() => {
                setFamily(f)
                setSelected(null)
                setHovered(null)
              }}
            >
              {f === '全部' ? '全部' : FAMILY_META[f].name}
              <span>{counts[f] ?? 0}</span>
            </button>
          ))}
        </div>

        <div className="network__tools">
          <button type="button" onClick={() => zoomBy(1.2)} aria-label="放大">
            +
          </button>
          <button type="button" onClick={() => zoomBy(0.84)} aria-label="缩小">
            −
          </button>
          <button type="button" className="network__tool-text" onClick={resetView}>
            重置
          </button>
          <button type="button" className="network__tool-text" onClick={toggleFullscreen}>
            全屏
          </button>
        </div>
      </div>

      <div className="network__stage" ref={stageRef}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className={`network__svg${dragging ? ' is-dragging' : ''}`}
          role="img"
          aria-label="红楼梦五十位人物关系总图"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
        >
          <defs>
            <radialGradient id="network-bg" cx="50%" cy="46%" r="66%">
              <stop offset="0%" stopColor="#2a221a" />
              <stop offset="62%" stopColor="#1b1611" />
              <stop offset="100%" stopColor="#12100c" />
            </radialGradient>
            <filter id="network-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>

          <rect width={W} height={H} fill="url(#network-bg)" />

          <g className="network__orbits" fill="none" stroke="#f0e7d5" strokeWidth="0.8">
            {[150, 255, 360, 465].map((r) => (
              <circle key={r} cx={W / 2} cy={H / 2} r={r} opacity="0.045" />
            ))}
            <path d={`M${W / 2} 70 V${H - 70} M70 ${H / 2} H${W - 70}`} opacity="0.03" />
          </g>

          <g
            className="network__graph"
            transform={`translate(${view.x} ${view.y}) scale(${view.k})`}
          >
            {FAMILY_ORDER.map((f) => (
              <text
                key={f}
                x={familyCenters[f][0]}
                y={familyCenters[f][1]}
                className="network__family-label"
                textAnchor="middle"
              >
                {FAMILY_META[f].name}
              </text>
            ))}

            <g className="network__edges">
              {links.map((l, i) => {
                const s = endNode(l.source, byId)
                const t = endNode(l.target, byId)
                if (!s || !t) return null
                const sx = s.x ?? 0
                const sy = s.y ?? 0
                const tx = t.x ?? 0
                const ty = t.y ?? 0
                const mx = (sx + tx) / 2 - (ty - sy) * 0.11
                const my = (sy + ty) / 2 + (tx - sx) * 0.11
                const dim = edgeDimmed(l)
                const hot = activeId && (s.id === activeId || t.id === activeId)
                return (
                  <path
                    key={`${s.id}-${t.id}-${i}`}
                    d={`M${sx} ${sy} Q${mx} ${my} ${tx} ${ty}`}
                    fill="none"
                    stroke={hot ? '#d8b25a' : FAMILY_META[s.family].color}
                    strokeWidth={hot ? 2.2 : 0.9}
                    opacity={dim ? 0.04 : hot ? 0.9 : 0.17}
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })}
            </g>

            <g className="network__nodes">
              {nodes.map((n) => {
                const dim = dimmed(n)
                const hot = n.id === activeId
                const labelAbove = (n.y ?? 0) > H - 110
                const color = FAMILY_META[n.family].color
                return (
                  <g
                    key={n.id}
                    transform={`translate(${n.x ?? 0} ${n.y ?? 0})`}
                    className={`network__node${dim ? ' is-dim' : ''}${hot ? ' is-active' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${n.name}，${FAMILY_META[n.family].name}，${n.character.relations.length} 条关系`}
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected(n.id)
                    }}
                    onMouseEnter={() => setHovered(n.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(n.id)}
                    onBlur={() => setHovered(null)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelected(n.id)
                      }
                    }}
                  >
                    {hot ? <circle r={n.r + 9} className="network__node-ring" /> : null}
                    <circle r={n.r} fill={color} className="network__node-dot" />
                    <text className="network__node-emblem" y={Math.min(5, n.r * 0.34)} fontSize={Math.min(13, n.r * 0.62)}>
                      {n.emblem}
                    </text>
                    <text
                      className="network__node-label"
                      y={labelAbove ? -(n.r + 9) : n.r + 17}
                      textAnchor="middle"
                    >
                      {n.name}
                    </text>
                  </g>
                )
              })}
            </g>
          </g>
        </svg>

        <div className="network__legend" aria-hidden="true">
          {FAMILY_ORDER.map((f) => (
            <span key={f}>
              <i style={{ background: FAMILY_META[f].color }} />
              {FAMILY_META[f].name}
            </span>
          ))}
        </div>

        <div className="network__hint">
          拖动平移 · 滚轮缩放 · 点击人物查看关系
        </div>
      </div>

      <div className="network__detail">
        {activeChar ? (
          <div className="network__profile">
            <div className="network__profile-main">
              <span
                className="network__profile-emblem"
                style={{ background: FAMILY_META[activeChar.family].color }}
              >
                {activeChar.emblem ?? activeChar.name.slice(0, 1)}
              </span>
              <div>
                <p className="network__profile-kicker">
                  {FAMILY_META[activeChar.family].name} · {activeChar.rank ?? '不在册'}
                </p>
                <h3>{activeChar.name}</h3>
                <p className="network__profile-role">{activeChar.role}</p>
                <div className="network__profile-actions">
                  <Link to={`/characters/${activeChar.id}`}>
                    展读人物小传 →
                  </Link>
                  <button type="button" onClick={() => setSelected(null)}>
                    取消选中
                  </button>
                </div>
              </div>
            </div>

            <div className="network__relations">
              <p className="network__relations-title">
                直接关系 · {activeChar.relations.length} 条
              </p>
              <ul>
                {activeChar.relations.map((rel) => {
                  const target = characters.find((c) => c.name === rel.name)
                  return (
                    <li key={`${rel.name}-${rel.label}`}>
                      <span>{rel.label}</span>
                      {target ? (
                        <button type="button" onClick={() => setSelected(target.id)}>
                          {rel.name}
                        </button>
                      ) : (
                        <em>{rel.name}</em>
                      )}
                    </li>
                  )
                })}
              </ul>
              <p className="network__relations-note">
                图中仅收五十位核心人物；未单列小传的关联人物以浅色文字列出。
              </p>
            </div>
          </div>
        ) : (
          <div className="network__empty">
            <div>
              <p className="network__empty-title">五十人，一张图</p>
              <p>
                以家族为经、以亲缘与情缘为纬，涵盖贾、史、王、薛四大家族与本卷其他人物。
                悬停高亮其直接关系，点击可展读人物小传。图中仅收五十位核心人物；
                贾敏、林如海等未单列小传的关联人物，在该人物详情中列出。
              </p>
            </div>
            <div className="network__stats">
              <div>
                <strong>{characters.length}</strong>
                <span>位人物</span>
              </div>
              <div>
                <strong>{links.length}</strong>
                <span>条关系</span>
              </div>
              <div>
                <strong>{familyNodes.length}</strong>
                <span>{family === '全部' ? '全部人物' : `${FAMILY_META[family].name}人物`}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
