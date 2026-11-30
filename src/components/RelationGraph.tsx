import { useNavigate } from 'react-router-dom'
import { characters } from '../data/characters'
import type { Character } from '../data/types'

const W = 720
const H = 480
const CX = W / 2
const CY = H / 2

export function RelationGraph({ character }: { character: Character }) {
  const navigate = useNavigate()
  const relations = character.relations.slice(0, 7)
  const n = Math.max(relations.length, 1)

  const byName = (name: string) => characters.find((c) => c.name === name)

  const nodes = relations.map((rel, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n
    const rx = 238
    const ry = 148
    const x = CX + Math.cos(angle) * rx
    const y = CY + Math.sin(angle) * ry
    return { rel, x, y, target: byName(rel.name) }
  })

  return (
    <div className="relation-graph">
      <div className="relation-graph__head">
        <div>
          <p className="eyebrow">RELATIONS · 关系</p>
          <h2>一图见其人</h2>
        </div>
        <p className="small">点击相连人物，可继续展读其小传</p>
      </div>

      <div className="relation-graph__canvas">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${character.name}的人物关系图`}>
          <defs>
            <radialGradient id="rg-center" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#b23a2f" />
              <stop offset="100%" stopColor="#8f2621" />
            </radialGradient>
          </defs>

          <circle cx={CX} cy={CY} r="200" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.14" strokeDasharray="2 7" />
          <circle cx={CX} cy={CY} r="140" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.1" />

          {nodes.map((node, i) => {
            const mx = CX + (node.x - CX) * 0.55
            const my = CY + (node.y - CY) * 0.55
            return (
              <g key={`${node.rel.name}-${i}`}>
                <line
                  x1={CX}
                  y1={CY}
                  x2={node.x}
                  y2={node.y}
                  stroke="currentColor"
                  strokeWidth={node.target ? 1 : 0.8}
                  opacity={node.target ? 0.32 : 0.18}
                  strokeDasharray={node.target ? undefined : '3 4'}
                />
                <text
                  x={mx}
                  y={my - 6}
                  textAnchor="middle"
                  className="relation-graph__edge-label"
                >
                  {node.rel.label}
                </text>
              </g>
            )
          })}

          {/* 中心人物 */}
          <g className="relation-graph__center">
            <circle cx={CX} cy={CY} r="52" fill="url(#rg-center)" />
            <circle cx={CX} cy={CY} r="52" fill="none" stroke="rgba(255,245,225,.45)" strokeWidth="1" />
            <circle cx={CX} cy={CY} r="45" fill="none" stroke="rgba(255,245,225,.3)" strokeWidth="0.7" />
            <text x={CX} y={CY + 12} textAnchor="middle" className="relation-graph__center-char">
              {character.emblem ?? character.name.slice(0, 1)}
            </text>
            <text x={CX} y={CY + 82} textAnchor="middle" className="relation-graph__center-name">
              {character.name}
            </text>
          </g>

          {/* 关系人物 */}
          {nodes.map((node, i) => {
            const target = node.target
            const clickable = Boolean(target)
            return (
              <g
                key={`node-${node.rel.name}-${i}`}
                className={`relation-graph__node${clickable ? ' is-link' : ' is-plain'}`}
                transform={`translate(${node.x} ${node.y})`}
                role={clickable ? 'button' : undefined}
                tabIndex={clickable ? 0 : undefined}
                onClick={() => target && navigate(`/characters/${target.id}`)}
                onKeyDown={(e) => {
                  if (clickable && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault()
                    if (target) navigate(`/characters/${target.id}`)
                  }
                }}
                aria-label={target ? `${target.name}，${node.rel.label}` : `${node.rel.name}，${node.rel.label}`}
              >
                <circle r="30" className="relation-graph__node-bg" />
                <text y="5" textAnchor="middle" className="relation-graph__node-char">
                  {target?.emblem ?? node.rel.name.slice(0, 1)}
                </text>
                <text y="50" textAnchor="middle" className="relation-graph__node-name">
                  {node.rel.name}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
