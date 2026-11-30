import { useState } from 'react'
import type { GardenSpot } from '../data/types'

type LabelPos = { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }

const LABEL_POS: Record<string, LabelPos> = {
  gate: { dx: 0, dy: -20, anchor: 'middle' },
  qujing: { dx: 16, dy: 5, anchor: 'start' },
  qinfangting: { dx: 18, dy: 5, anchor: 'start' },
  qinfangqiao: { dx: -16, dy: 5, anchor: 'end' },
  yihongyuan: { dx: 18, dy: 5, anchor: 'start' },
  xiaoxiangguan: { dx: -18, dy: 5, anchor: 'end' },
  hengwuyuan: { dx: 18, dy: 5, anchor: 'start' },
  daoxiangcun: { dx: -18, dy: 5, anchor: 'end' },
  qiushuangzhai: { dx: 18, dy: 5, anchor: 'start' },
  nuanxiangwu: { dx: 18, dy: 5, anchor: 'start' },
  ouxiangxie: { dx: -18, dy: 5, anchor: 'end' },
  luxuean: { dx: -18, dy: 5, anchor: 'end' },
  longcuian: { dx: 0, dy: -18, anchor: 'middle' },
  daguanlou: { dx: 0, dy: -26, anchor: 'middle' },
  hanfangge: { dx: -18, dy: -4, anchor: 'end' },
  zhuijingge: { dx: 18, dy: -4, anchor: 'start' },
  zilingzhou: { dx: -18, dy: 5, anchor: 'end' },
  xingyezhu: { dx: -18, dy: 5, anchor: 'end' },
  dicuiting: { dx: 18, dy: 5, anchor: 'start' },
  tubishanzhuang: { dx: 18, dy: 5, anchor: 'start' },
  aojingguan: { dx: 18, dy: 5, anchor: 'start' },
  huaxu: { dx: 18, dy: 5, anchor: 'start' },
  liuyezhu: { dx: -18, dy: 5, anchor: 'end' },
  fengyaoqiao: { dx: -18, dy: 5, anchor: 'end' },
  cuiyanqiao: { dx: 18, dy: 5, anchor: 'start' },
  qinfangzha: { dx: 18, dy: 5, anchor: 'start' },
}

function Glyph({ type }: { type: GardenSpot['type'] }) {
  switch (type) {
    case '院落':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-10 2 L-10 -4 L10 -4 L10 2" />
          <path d="M-13 -4 L0 -13 L13 -4" />
          <path d="M0 -4 v6" opacity=".6" />
        </g>
      )
    case '楼阁':
    case '厅堂':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-13 2 L-13 -4 L13 -4 L13 2" />
          <path d="M-16 -4 L0 -14 L16 -4" />
          <path d="M-7 -14 L0 -19 L7 -14" />
          <path d="M-4 2 v-6 M4 2 v-6" opacity=".6" />
        </g>
      )
    case '馆轩':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-11 3 L-11 -2 L11 -2 L11 3" />
          <path d="M-14 -2 L0 -11 L14 -2" />
          <path d="M-5 3 v-5 M5 3 v-5" opacity=".6" />
        </g>
      )
    case '亭榭':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-12 0 L0 -10 L12 0" />
          <path d="M-8 0 v6 M8 0 v6 M0 2 v4" />
          <path d="M-12 8 h24" opacity=".7" />
        </g>
      )
    case '桥闸':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-13 4 Q0 -4 13 4" />
          <path d="M-13 4 h26" opacity=".7" />
          <path d="M-8 4 v5 M8 4 v5" opacity=".5" />
        </g>
      )
    case '寺庵':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-10 3 L-10 -2 L10 -2 L10 3" />
          <path d="M-13 -2 L0 -10 L13 -2" />
          <path d="M0 -10 v-6 M-3 -13 h6" />
        </g>
      )
    case '田庄':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-11 3 L0 -8 L11 3" />
          <path d="M-6 3 v-5 h12 v5" opacity=".8" />
          <path d="M-14 7 h28" opacity=".5" />
        </g>
      )
    default:
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-12 5 L-4 -7 L1 0 L6 -9 L12 5 Z" />
        </g>
      )
  }
}

type GardenMapProps = {
  spots: GardenSpot[]
  activeId: string
  onSelect: (id: string) => void
}

export function GardenMap({ spots, activeId, onSelect }: GardenMapProps) {
  const [hoverId, setHoverId] = useState<string | null>(null)

  return (
    <div className="gmap">
      <div className="gmap__head">
        <div>
          <p className="gmap__title">大观园图</p>
          <p className="gmap__note">示意 · 依第十七回贾政游园描写意绘</p>
        </div>
        <div className="gmap__legend">
          <span>
            <i className="gmap__dot gmap__dot--place" /> 院落楼阁
          </span>
          <span>
            <i className="gmap__dot gmap__dot--water" /> 沁芳溪
          </span>
          <span>
            <i className="gmap__dot gmap__dot--active" /> 当前
          </span>
        </div>
      </div>

      <div className="gmap__scroll">
        <svg className="gmap__svg" viewBox="0 0 1000 1000" role="img" aria-label="大观园示意图">
        <defs>
          <pattern id="gmap-hatch" width="7" height="7" patternTransform="rotate(36)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="0.7" opacity="0.28" />
          </pattern>
          <radialGradient id="gmap-hillwash" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor="#6f654f" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#6f654f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 园墙 */}
        <path
          d="M 470 910 H 140 Q 90 910 90 860 V 150 Q 90 100 140 100 H 860 Q 910 100 910 150 V 860 Q 910 910 860 910 H 530"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          opacity="0.42"
        />
        <path
          d="M 470 910 H 148 Q 98 910 98 860 V 158 Q 98 108 148 108 H 852 Q 902 108 902 158 V 860 Q 902 910 852 910 H 530"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.22"
          strokeDasharray="2 6"
        />

        {/* 山峦 */}
        <ellipse cx="820" cy="520" rx="130" ry="110" fill="url(#gmap-hillwash)" />
        <g fill="none" stroke="currentColor" opacity="0.2">
          <path d="M 700 540 C 740 470 830 440 900 480 C 930 496 930 540 900 556 C 840 588 760 580 700 540 Z" />
          <path d="M 726 546 C 760 492 830 468 886 500" />
          <path d="M 756 556 C 790 514 840 496 880 516" />
          <path d="M 786 566 C 810 540 844 526 870 536" />
        </g>
        <g opacity="0.35" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M 790 588 l14 -18 l12 16 l10 -12 l16 20" />
        </g>

        {/* 稻香村田畦 */}
        <g stroke="currentColor" opacity="0.16" strokeWidth="1">
          <path d="M 120 520 l90 16 M 118 540 l96 18 M 120 560 l100 18 M 126 580 l100 18" />
        </g>

        {/* 水系 */}
        <path
          d="M 252 210 C 300 320 330 400 352 468 C 382 556 430 590 500 632 C 558 666 590 720 618 782 C 646 842 696 884 756 900"
          fill="none"
          stroke="#6f8578"
          strokeWidth="24"
          opacity="0.16"
          strokeLinecap="round"
        />
        <path
          d="M 252 210 C 300 320 330 400 352 468 C 382 556 430 590 500 632 C 558 666 590 720 618 782 C 646 842 696 884 756 900"
          fill="none"
          stroke="#6f8578"
          strokeWidth="1.6"
          opacity="0.55"
        />
        <g fill="none" stroke="#6f8578" strokeWidth="0.9" opacity="0.32">
          <path d="M 300 300 q 10 6 20 0 t 20 0" />
          <path d="M 340 400 q 10 6 20 0 t 20 0" />
          <path d="M 420 560 q 12 6 24 0 t 24 0" />
          <path d="M 520 680 q 12 6 24 0 t 24 0" />
          <path d="M 600 780 q 12 6 24 0 t 24 0" />
        </g>

        {/* 石径 */}
        <g fill="none" stroke="currentColor" strokeWidth="2" opacity="0.24" strokeDasharray="1 8" strokeLinecap="round">
          <path d="M 500 900 C 500 872 500 860 500 842" />
          <path d="M 500 820 C 500 760 500 700 500 652" />
          <path d="M 500 604 C 470 592 420 592 352 600" />
          <path d="M 512 616 C 570 626 620 636 668 642" />
          <path d="M 500 560 C 500 500 500 420 500 356" />
          <path d="M 500 300 C 540 278 580 252 610 238" />
          <path d="M 470 320 C 400 338 280 358 208 378" />
          <path d="M 530 360 C 640 372 720 376 766 380" />
          <path d="M 770 400 C 790 438 806 466 810 492" />
          <path d="M 500 640 C 480 680 462 708 448 728" />
          <path d="M 340 620 C 344 560 348 500 350 470" />
          <path d="M 240 360 C 254 322 266 292 276 274" />
          <path d="M 488 300 C 478 268 470 240 464 192" />
          <path d="M 640 240 C 680 234 706 232 724 232" />
          <path d="M 806 540 C 820 570 828 596 830 618" />
        </g>

        {/* 竹与柳 */}
        <g stroke="currentColor" strokeWidth="1.1" opacity="0.34" fill="none" strokeLinecap="round">
          {[0, 8, 16, 24, 32].map((dx, i) => (
            <g key={i} opacity={0.7 + (i % 3) * 0.1}>
              <path d={`M ${258 + dx} 646 v -34`} />
              <path d={`M ${254 + dx} 628 l 7 -5`} />
              <path d={`M ${258 + dx} 614 l 6 -5`} />
              <path d={`M ${262 + dx} 638 l 6 -4`} />
            </g>
          ))}
          {[0, 10, 20].map((dx, i) => (
            <g key={`w${i}`}>
              <path d={`M ${296 + dx} 706 v -28`} />
              <path d={`M ${296 + dx} 678 q -8 14 -10 26`} />
              <path d={`M ${300 + dx} 682 q 6 14 6 26`} />
            </g>
          ))}
        </g>

        {/* 花木点苔 */}
        <g fill="#9c2b25" opacity="0.28">
          {[
            [580, 430], [590, 438], [602, 424], [566, 438], [612, 440],
            [330, 300], [342, 292], [356, 306], [716, 280], [728, 272],
            [150, 300], [162, 310], [690, 560], [704, 570],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 3.2 : 2.2} />
          ))}
        </g>

        {/* 大观楼院落 */}
        <g transform="translate(500 330)">
          <rect x="-64" y="-26" width="128" height="52" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.22" strokeDasharray="3 4" />
          <path d="M-96 44 h192" stroke="currentColor" strokeWidth="1" opacity="0.16" />
        </g>

        {/* 景点 */}
        {spots.map((spot) => {
          const pos = LABEL_POS[spot.id] ?? { dx: 16, dy: 5, anchor: 'start' as const }
          const isActive = spot.id === activeId
          const isHover = spot.id === hoverId
          const x = spot.x * 10
          const y = spot.y * 10
          return (
            <g
              key={spot.id}
              transform={`translate(${x} ${y})`}
              className={`gmap-node${isActive ? ' is-active' : ''}${isHover ? ' is-hover' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`${spot.name}，${spot.type}`}
              aria-pressed={isActive}
              onClick={() => onSelect(spot.id)}
              onMouseEnter={() => setHoverId(spot.id)}
              onMouseLeave={() => setHoverId(null)}
              onFocus={() => setHoverId(spot.id)}
              onBlur={() => setHoverId(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(spot.id)
                }
              }}
            >
              <circle
                r={isActive ? 21 : isHover ? 17 : 13}
                className="gmap-node__halo"
                fill={isActive ? 'rgba(156,43,37,.12)' : 'rgba(239,230,210,.65)'}
              />
              <g transform={isActive ? 'scale(1.15)' : 'scale(1)'} className="gmap-node__glyph">
                <Glyph type={spot.type} />
              </g>
              <text
                x={pos.dx}
                y={pos.dy}
                textAnchor={pos.anchor}
                className="gmap-node__label"
              >
                {spot.name}
              </text>
              {isActive ? <circle r="3.4" className="gmap-node__core" /> : null}
            </g>
          )
        })}

        <text x="52" y="74" fill="currentColor" opacity="0.32" style={{ fontFamily: 'var(--font-kai)' }} fontSize="15" letterSpacing="6">
          大觀園
        </text>
        <text x="948" y="946" textAnchor="end" fill="currentColor" opacity="0.28" style={{ fontFamily: 'var(--font-kai)' }} fontSize="12" letterSpacing="2">
          依原文意绘 · 非实测比例
        </text>
        </svg>
      </div>
      <p className="gmap__swipe">左右滑动，查看全园</p>
    </div>
  )
}
