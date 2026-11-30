import { useId } from 'react'
import type { Artifact } from '../data/types'

type Shape =
  | 'teacup'
  | 'jadecup'
  | 'teacaddy'
  | 'teabowl'
  | 'ewer'
  | 'winecups'
  | 'nestcups'
  | 'winejar'
  | 'screen'
  | 'clock'
  | 'mirror'
  | 'twinvase'
  | 'flowervase'
  | 'plate'
  | 'inkstone'
  | 'brushpot'
  | 'album'
  | 'shelf'
  | 'snuffbottle'
  | 'watch'
  | 'lacquerstand'
  | 'spherelantern'
  | 'panellantern'
  | 'floorlantern'
  | 'necklace'
  | 'chair'
  | 'rug'
  | 'mat'
  | 'kite'

type ArtifactConfig = {
  shape: Shape
  colors: [string, string, string]
  accent2?: string
  porcelain?: boolean
  crackle?: boolean
  scale?: number
}

const ART: Record<string, ArtifactConfig> = {
  'chengyao-wucai-xiaogaizhong': {
    shape: 'teacup',
    colors: ['#f8f2e3', '#d8c7a8', '#b45a4a'],
    accent2: '#5f7a5e',
    porcelain: true,
    scale: 1.36,
  },
  lvyudou: { shape: 'jadecup', colors: ['#7fae8b', '#3f6b52', '#d8c79a'], scale: 1.34 },
  'guanyao-tuotai-tianbai-gaiwan': {
    shape: 'teacup',
    colors: ['#f8f4e8', '#cfd6cf', '#7f9aa8'],
    crackle: true,
    porcelain: true,
    scale: 1.3,
  },
  chalian: { shape: 'teacaddy', colors: ['#3a2a20', '#1c130e', '#c9a24b'], scale: 1.24 },
  fenglucha: { shape: 'teabowl', colors: ['#f4ecda', '#c9b99a', '#b4532d'], scale: 1.34 },
  'wuyin-yangzan-zizhenhu': { shape: 'ewer', colors: ['#55595c', '#24282a', '#c9a24b'], scale: 1.26 },
  'shijin-falang-bei': { shape: 'winecups', colors: ['#b03a3a', '#1f3f5a', '#c9a24b'], accent2: '#4f7a5e', scale: 1.22 },
  'huangyang-tao-bei': { shape: 'nestcups', colors: ['#a97b4b', '#6f4a28', '#d8b25a'], scale: 1.26 },
  'hehuanhua-jiu': { shape: 'winejar', colors: ['#8c3a3a', '#5a1f1f', '#d8b25a'], scale: 1.22 },
  'boli-kangping': { shape: 'screen', colors: ['#6b4a2f', '#3d2918', '#a9c7bf'], scale: 1.02 },
  zimingzhong: { shape: 'clock', colors: ['#6b4a2f', '#3d2918', '#c9a24b'], scale: 1.0 },
  chuangyijing: { shape: 'mirror', colors: ['#6b4a2f', '#3d2918', '#c9d3cc'], scale: 1.0 },
  'lianzhu-ping': { shape: 'twinvase', colors: ['#e8e0d0', '#b9c8cc', '#3f5a6b'], scale: 1.22 },
  'ruyao-huanang': { shape: 'flowervase', colors: ['#9fb8a8', '#6f8f7f', '#d8b25a'], crackle: true, scale: 1.22 },
  'chansi-bai-manao-diezi': { shape: 'plate', colors: ['#f2ece0', '#c9b8a0', '#8c6a4a'], scale: 1.34 },
  'tuding-ping': { shape: 'flowervase', colors: ['#e6d8bd', '#b9a37c', '#6b5a3a'], scale: 1.24 },
  baoyan: { shape: 'inkstone', colors: ['#3a3530', '#1d1a17', '#c9a24b'], scale: 1.24 },
  bihai: { shape: 'brushpot', colors: ['#e8e0d0', '#3f5a6b', '#c9a24b'], scale: 1.24 },
  'mingren-fatie': { shape: 'album', colors: ['#e8dcc4', '#b9a37c', '#3a2f25'], scale: 1.2 },
  'shijin-gezi': { shape: 'shelf', colors: ['#5a3d28', '#332114', '#c9a24b'], scale: 1.04 },
  'jinxing-boli-biyanhe': { shape: 'snuffbottle', colors: ['#d8d2c2', '#8c6a4a', '#c9a24b'], scale: 1.36 },
  huaibiao: { shape: 'watch', colors: ['#c9a24b', '#8a6a2a', '#f4ecda'], scale: 1.3 },
  'yangqi-jia': { shape: 'lacquerstand', colors: ['#2a1d16', '#140d09', '#c9a24b'], scale: 1.04 },
  'boli-xiuqiudeng': { shape: 'spherelantern', colors: ['#d9b25a', '#8a6a2a', '#f0e0b8'], scale: 1.24 },
  'mingwa-deng': { shape: 'panellantern', colors: ['#d9b25a', '#8a6a2a', '#f0e0b8'], scale: 1.2 },
  'chuo-deng': { shape: 'floorlantern', colors: ['#8a3a2a', '#5a1f16', '#d9b25a'], scale: 1.04 },
  'huiwen-yingluo': { shape: 'necklace', colors: ['#d9b25a', '#8a6a2a', '#e8dcc4'], scale: 1.2 },
  'tanmo-yifu': { shape: 'chair', colors: ['#6b4a2f', '#332114', '#3a3a3a'], scale: 1.04 },
  'xinghong-yangtan': { shape: 'rug', colors: ['#9c2f2a', '#6a1c18', '#d8b25a'], scale: 1.08 },
  'furong-dian': { shape: 'mat', colors: ['#c9b184', '#8a7248', '#b45a6a'], scale: 1.14 },
  fengzheng: { shape: 'kite', colors: ['#b45a6a', '#6f3a4a', '#d8b25a'], scale: 1.16 },
}

const SEAL: Record<string, string> = {
  茶器: '茶',
  酒器: '酒',
  陈设: '设',
  文房: '文',
  西洋器物: '洋',
  灯具: '灯',
  织物陈设: '织',
  杂项: '玩',
}

function Floral({ color, color2 }: { color: string; color2: string }) {
  return (
    <g opacity="0.8">
      <g transform="translate(178 196)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse key={deg} cx="0" cy="-4.4" rx="2.8" ry="4.2" fill={color} transform={`rotate(${deg})`} />
        ))}
        <circle r="1.8" fill={color2} />
      </g>
      <g transform="translate(222 212) scale(0.8)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-4.2" rx="2.6" ry="4" fill={color2} transform={`rotate(${deg})`} />
        ))}
        <circle r="1.6" fill={color} />
      </g>
    </g>
  )
}

function ArtScene({ cfg, uid }: { cfg: ArtifactConfig; uid: string }) {
  const [base, dark, accent] = cfg.colors
  const accent2 = cfg.accent2 ?? '#5f7a5e'
  const ink = '#3a2f25'
  const mainFill = `url(#main-${uid})`
  const metalFill = `url(#metal-${uid})`

  const crackle = cfg.crackle ? (
    <g stroke={ink} strokeWidth="0.6" fill="none" opacity="0.35">
      <path d="M158 188 l12 10 l-4 12 M182 178 l9 14 l14 4 M214 190 l-8 16 l6 10 M234 206 l10 8 M170 224 l14 6" />
    </g>
  ) : null

  if (cfg.shape === 'teacup') {
    return (
      <g>
        <ellipse cx="200" cy="286" rx="108" ry="12" fill="#3a2f25" opacity="0.07" />
        <ellipse cx="200" cy="254" rx="98" ry="20" fill={mainFill} stroke={ink} strokeWidth="1.4" />
        <ellipse cx="200" cy="250" rx="80" ry="14" fill={dark} opacity="0.18" />
        <path d="M154 168 Q154 238 200 246 Q246 238 246 168 Z" fill={mainFill} stroke={ink} strokeWidth="1.5" />
        <ellipse cx="200" cy="168" rx="46" ry="11" fill={base} stroke={ink} strokeWidth="1.2" />
        <ellipse cx="200" cy="170" rx="38" ry="7" fill={dark} opacity="0.14" />
        <path d="M154 168 Q200 158 246 168" stroke={accent} strokeWidth="2.4" fill="none" opacity="0.75" />
        <ellipse cx="200" cy="158" rx="42" ry="10" fill={mainFill} stroke={ink} strokeWidth="1.3" />
        <path d="M158 158 Q200 136 242 158 Q200 174 158 158 Z" fill={mainFill} stroke={ink} strokeWidth="1.3" />
        <ellipse cx="200" cy="144" rx="6" ry="5" fill={accent} />
        <path d="M194 138 Q200 128 206 138" stroke={accent} strokeWidth="1.4" fill="none" />
        <Floral color={accent} color2={accent2} />
        <path d="M158 202 Q200 218 242 202" stroke={accent} strokeWidth="2.6" fill="none" opacity="0.55" />
        <path d="M160 224 Q200 238 240 224" stroke={accent2} strokeWidth="1.4" fill="none" opacity="0.45" />
        <g fill={accent2} opacity="0.7">
          <circle cx="182" cy="154" r="2.2" />
          <circle cx="206" cy="150" r="1.8" />
          <circle cx="220" cy="156" r="2" />
        </g>
        {crackle}
        <path d="M162 180 Q164 218 190 234" stroke="#fff" strokeWidth="4" fill="none" opacity="0.22" />
        <path d="M178 112 q -6 -18 4 -30 M198 108 q 8 -20 -2 -34 M218 114 q -4 -16 6 -28" stroke="#7a6c5a" strokeWidth="1.3" fill="none" opacity="0.35" />
      </g>
    )
  }

  if (cfg.shape === 'jadecup') {
    return (
      <g>
        <ellipse cx="200" cy="282" rx="86" ry="11" fill="#3a2f25" opacity="0.07" />
        <path d="M138 158 Q138 232 200 246 Q262 232 262 158 Z" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <ellipse cx="200" cy="158" rx="62" ry="15" fill={base} stroke={ink} strokeWidth="1.3" />
        <ellipse cx="200" cy="160" rx="52" ry="10" fill={dark} opacity="0.2" />
        <path d="M142 166 Q200 186 258 166" stroke={accent} strokeWidth="2" fill="none" opacity="0.7" />
        <path d="M160 176 q -4 24 8 38 M240 176 q 4 24 -8 38" stroke={accent} strokeWidth="1" fill="none" opacity="0.35" />
        <path d="M196 176 q -10 22 0 42 q 10 -20 0 -42" stroke={accent} strokeWidth="1" fill="none" opacity="0.4" />
        <path d="M154 172 Q160 214 186 232" stroke="#fff" strokeWidth="5" fill="none" opacity="0.2" />
        <path d="M156 248 L 244 248 L 256 262 L 144 262 Z" fill={accent} opacity="0.65" />
      </g>
    )
  }

  if (cfg.shape === 'teacaddy') {
    return (
      <g>
        <ellipse cx="200" cy="286" rx="104" ry="12" fill="#3a2f25" opacity="0.07" />
        <rect x="122" y="146" width="156" height="122" rx="8" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <rect x="114" y="122" width="172" height="34" rx="6" fill={base} stroke={ink} strokeWidth="1.5" />
        <rect x="126" y="156" width="148" height="4" fill={accent} opacity="0.5" />
        <rect x="126" y="236" width="148" height="4" fill={accent} opacity="0.5" />
        <path d="M174 158 V 224 M226 158 V 224" stroke={accent} strokeWidth="0.9" opacity="0.4" />
        <g fill={accent} opacity="0.75">
          <circle cx="200" cy="188" r="3" />
          <path d="M200 204 q 8 -8 16 0 q -8 8 -16 0" />
          <path d="M200 204 q -8 -8 -16 0 q 8 8 16 0" />
        </g>
        <rect x="188" y="176" width="24" height="16" rx="3" fill="none" stroke={accent} strokeWidth="1.4" />
        <path d="M200 122 V 112" stroke={accent} strokeWidth="2" />
        <circle cx="200" cy="108" r="4" fill={accent} />
        {[
          [256, 258], [270, 246], [284, 262], [268, 270],
        ].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="7" ry="2.6" fill={accent2} opacity="0.55" transform={`rotate(${i * 32} ${x} ${y})`} />
        ))}
      </g>
    )
  }

  if (cfg.shape === 'teabowl') {
    return (
      <g>
        <ellipse cx="200" cy="284" rx="100" ry="11" fill="#3a2f25" opacity="0.07" />
        <ellipse cx="200" cy="250" rx="92" ry="18" fill={mainFill} stroke={ink} strokeWidth="1.3" />
        <path d="M132 184 Q200 276 268 184 Z" fill={mainFill} stroke={ink} strokeWidth="1.5" />
        <ellipse cx="200" cy="184" rx="68" ry="18" fill="#b4622e" opacity="0.8" />
        <ellipse cx="200" cy="184" rx="62" ry="14" fill="#d08a45" opacity="0.7" />
        <path d="M200 186 q 12 -12 24 0 q -12 12 -24 0" fill={accent} opacity="0.9" />
        <path d="M200 186 l 0 14" stroke={accent} strokeWidth="1" />
        <path d="M156 192 Q162 228 190 246" stroke="#fff" strokeWidth="4" fill="none" opacity="0.22" />
        {[
          [174, 142], [200, 128], [226, 146],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y} q -6 -16 4 -28`} stroke="#7a6c5a" strokeWidth="1.2" fill="none" opacity="0.28" />
        ))}
      </g>
    )
  }

  if (cfg.shape === 'ewer') {
    return (
      <g>
        <ellipse cx="200" cy="288" rx="104" ry="12" fill="#3a2f25" opacity="0.07" />
        <ellipse cx="200" cy="276" rx="86" ry="12" fill={metalFill} stroke={ink} strokeWidth="1.3" />
        <path d="M156 152 Q140 186 146 232 Q152 268 200 272 Q248 268 254 232 Q260 186 244 152 Z" fill={metalFill} stroke={ink} strokeWidth="1.6" />
        <path d="M156 152 Q200 138 244 152" fill={metalFill} stroke={ink} strokeWidth="1.3" />
        <ellipse cx="200" cy="148" rx="34" ry="9" fill={base} stroke={ink} strokeWidth="1.2" />
        <path d="M236 140 Q278 124 286 78 L 272 74 Q262 114 228 128 Z" fill={metalFill} stroke={ink} strokeWidth="1.4" />
        <path d="M160 158 Q126 174 126 214 Q126 244 152 250" stroke={ink} strokeWidth="7" fill="none" opacity="0.8" />
        <path d="M160 158 Q130 176 130 212 Q130 238 152 244" stroke={accent} strokeWidth="3" fill="none" opacity="0.7" />
        <circle cx="200" cy="148" r="4" fill={accent} />
        <path d="M200 144 V 132 Q208 126 214 132" stroke={accent} strokeWidth="2" fill="none" />
        <g stroke={accent} strokeWidth="0.9" fill="none" opacity="0.55">
          <path d="M168 186 q 18 -12 32 0 q 16 10 30 0" />
          <path d="M166 212 q 18 -12 32 0 q 16 10 30 0" />
          <path d="M168 238 q 16 -10 30 0 q 14 8 28 0" />
        </g>
        <path d="M172 176 Q176 216 198 254" stroke="#fff" strokeWidth="4" fill="none" opacity="0.1" />
      </g>
    )
  }

  if (cfg.shape === 'winecups') {
    const cups = [base, accent, accent2, dark, '#c9a24b']
    return (
      <g>
        <ellipse cx="200" cy="282" rx="118" ry="13" fill="#3a2f25" opacity="0.07" />
        <ellipse cx="200" cy="258" rx="118" ry="22" fill={metalFill} stroke={ink} strokeWidth="1.3" />
        <ellipse cx="200" cy="254" rx="100" ry="15" fill={dark} opacity="0.18" />
        {cups.map((c, i) => {
          const x = 132 + i * 34
          return (
            <g key={i} transform={`translate(${x} ${216 + (i % 2) * 12})`}>
              <ellipse cx="0" cy="30" rx="18" ry="5" fill={dark} opacity="0.15" />
              <path d="M-16 -6 Q-14 26 0 30 Q14 26 16 -6 Z" fill={c} stroke={ink} strokeWidth="1.2" opacity="0.95" />
              <ellipse cx="0" cy="-6" rx="16" ry="5" fill={c} stroke={ink} strokeWidth="1.1" />
              <ellipse cx="0" cy="-6" rx="11" ry="3" fill="#f5e7c2" opacity="0.35" />
              <path d="M-8 4 q 8 -6 16 0" stroke="#f5e7c2" strokeWidth="0.8" fill="none" opacity="0.55" />
            </g>
          )
        })}
        <path d="M92 258 Q200 276 308 258" stroke={accent} strokeWidth="2" fill="none" opacity="0.6" />
      </g>
    )
  }

  if (cfg.shape === 'nestcups') {
    return (
      <g>
        <ellipse cx="200" cy="284" rx="100" ry="11" fill="#3a2f25" opacity="0.07" />
        <path d="M132 170 Q132 266 200 276 Q268 266 268 170 Z" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <ellipse cx="200" cy="170" rx="68" ry="16" fill={base} stroke={ink} strokeWidth="1.3" />
        <ellipse cx="200" cy="172" rx="58" ry="11" fill={dark} opacity="0.24" />
        <path d="M132 170 Q200 196 268 170" stroke={accent} strokeWidth="2.4" fill="none" opacity="0.7" />
        {[
          [170, 196, 34, 10], [196, 188, 30, 9], [220, 198, 26, 8],
        ].map(([x, y, rx, ry], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={mainFill} stroke={ink} strokeWidth="1" />
            <ellipse cx={x} cy={y - 2} rx={rx - 7} ry={ry - 3} fill={dark} opacity="0.25" />
          </g>
        ))}
        <path d="M146 188 q 54 24 108 0" stroke={accent} strokeWidth="1.2" fill="none" opacity="0.4" />
        <path d="M156 226 q 44 18 88 0" stroke={ink} strokeWidth="1" fill="none" opacity="0.2" />
      </g>
    )
  }

  if (cfg.shape === 'winejar') {
    return (
      <g>
        <ellipse cx="200" cy="288" rx="100" ry="12" fill="#3a2f25" opacity="0.07" />
        <path d="M148 150 Q136 194 142 236 Q150 274 200 278 Q250 274 258 236 Q264 194 252 150 Z" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <path d="M148 150 Q200 132 252 150" fill={mainFill} stroke={ink} strokeWidth="1.4" />
        <ellipse cx="200" cy="148" rx="38" ry="10" fill={base} stroke={ink} strokeWidth="1.2" />
        <path d="M200 138 V 126 Q210 120 216 128" stroke={accent} strokeWidth="2" fill="none" />
        <circle cx="200" cy="124" r="3.4" fill={accent} />
        <path d="M148 184 Q200 204 252 184" stroke={accent} strokeWidth="2" fill="none" opacity="0.6" />
        <path d="M200 164 V 254" stroke={accent} strokeWidth="1.6" opacity="0.5" />
        <g fill={accent2} opacity="0.75">
          {[
            [164, 208], [176, 200], [188, 212], [214, 204], [226, 214], [238, 202],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse key={deg} cx="0" cy="-3.4" rx="2" ry="3.2" fill={accent2} transform={`rotate(${deg})`} />
              ))}
            </g>
          ))}
        </g>
        <path d="M168 230 Q200 244 232 230" stroke={accent} strokeWidth="3" fill="none" opacity="0.6" />
        <path d="M160 166 Q166 216 194 260" stroke="#fff" strokeWidth="4" fill="none" opacity="0.1" />
      </g>
    )
  }

  if (cfg.shape === 'screen') {
    return (
      <g>
        <ellipse cx="200" cy="294" rx="128" ry="12" fill="#3a2f25" opacity="0.07" />
        <rect x="84" y="66" width="232" height="196" rx="5" fill={mainFill} stroke={ink} strokeWidth="2" />
        <rect x="100" y="82" width="200" height="164" rx="2" fill={accent} opacity="0.55" stroke={ink} strokeWidth="1" />
        <path d="M100 82 L 300 246" stroke="#fff" strokeWidth="18" opacity="0.18" />
        <path d="M100 130 L 230 82" stroke="#fff" strokeWidth="8" opacity="0.14" />
        <path d="M100 82 L 300 246" stroke={ink} strokeWidth="0.6" opacity="0.2" />
        <rect x="84" y="66" width="232" height="196" rx="5" fill="none" stroke={accent} strokeWidth="1" opacity="0.55" />
        <path d="M84 262 L 72 294 M 316 262 L 328 294" stroke={ink} strokeWidth="5" />
        <path d="M72 294 H 122 M 278 294 H 328" stroke={ink} strokeWidth="7" />
        <g fill={accent} opacity="0.7">
          <rect x="92" y="74" width="8" height="8" />
          <rect x="300" y="74" width="8" height="8" />
          <rect x="92" y="246" width="8" height="8" />
          <rect x="300" y="246" width="8" height="8" />
        </g>
        <path d="M180 270 Q200 262 220 270" stroke={accent} strokeWidth="2" fill="none" opacity="0.5" />
      </g>
    )
  }

  if (cfg.shape === 'clock') {
    return (
      <g>
        <ellipse cx="200" cy="296" rx="80" ry="10" fill="#3a2f25" opacity="0.07" />
        <rect x="136" y="52" width="128" height="240" rx="7" fill={mainFill} stroke={ink} strokeWidth="1.8" />
        <path d="M136 52 Q200 22 264 52 Z" fill={dark} stroke={ink} strokeWidth="1.4" />
        <path d="M146 56 Q200 32 254 56" stroke={accent} strokeWidth="2" fill="none" opacity="0.7" />
        <circle cx="200" cy="114" r="42" fill={accent} stroke={ink} strokeWidth="2" />
        <circle cx="200" cy="114" r="35" fill="#f4ecda" stroke={ink} strokeWidth="0.8" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2
          return (
            <line
              key={i}
              x1={200 + Math.cos(a) * 29}
              y1={114 + Math.sin(a) * 29}
              x2={200 + Math.cos(a) * 33}
              y2={114 + Math.sin(a) * 33}
              stroke={ink}
              strokeWidth={i % 3 === 0 ? 1.6 : 0.8}
            />
          )
        })}
        <path d="M200 114 L 200 94 M200 114 L 216 122" stroke={ink} strokeWidth="1.6" fill="none" />
        <circle cx="200" cy="114" r="2.4" fill={accent} />
        <rect x="152" y="170" width="96" height="102" rx="3" fill="#f0e6d0" stroke={ink} strokeWidth="1" opacity="0.85" />
        <path d="M200 170 V 268" stroke={ink} strokeWidth="1" opacity="0.35" />
        <circle cx="200" cy="204" r="10" fill="none" stroke={accent} strokeWidth="1.6" />
        <path d="M200 176 V 194" stroke={accent} strokeWidth="1.2" />
        <circle cx="200" cy="246" r="7" fill={accent} opacity="0.8" />
        <path d="M200 218 V 238" stroke={ink} strokeWidth="0.8" opacity="0.4" />
        <path d="M158 176 Q200 184 242 176" stroke={accent} strokeWidth="1.4" fill="none" opacity="0.6" />
      </g>
    )
  }

  if (cfg.shape === 'mirror') {
    return (
      <g>
        <ellipse cx="200" cy="296" rx="104" ry="11" fill="#3a2f25" opacity="0.07" />
        <path d="M128 260 L 112 296 M 272 260 L 288 296" stroke={ink} strokeWidth="5" />
        <path d="M98 296 H 148 M 252 296 H 302" stroke={ink} strokeWidth="7" />
        <rect x="116" y="50" width="168" height="218" rx="84" fill={mainFill} stroke={ink} strokeWidth="2.4" />
        <ellipse cx="200" cy="158" rx="68" ry="96" fill={accent} opacity="0.85" stroke={ink} strokeWidth="1" />
        <path d="M146 106 Q200 78 254 106" stroke="#fff" strokeWidth="1" opacity="0.5" fill="none" />
        <path d="M148 130 L 252 208" stroke="#fff" strokeWidth="16" opacity="0.16" />
        <path d="M160 220 L 246 112" stroke="#fff" strokeWidth="5" opacity="0.18" />
        <path d="M200 42 Q214 24 228 42" stroke={accent} strokeWidth="2" fill="none" />
        <circle cx="200" cy="44" r="4" fill={accent} />
        <path d="M136 250 Q200 262 264 250" stroke={accent} strokeWidth="2" fill="none" opacity="0.55" />
      </g>
    )
  }

  if (cfg.shape === 'twinvase') {
    return (
      <g>
        <ellipse cx="200" cy="288" rx="110" ry="12" fill="#3a2f25" opacity="0.07" />
        {[160, 240].map((cx, i) => (
          <g key={cx}>
            <path d={`M${cx - 28} 140 Q${cx - 22} 112 ${cx} 106 Q${cx + 22} 112 ${cx + 28} 140 Q${cx + 40} 196 ${cx + 24} 248 Q${cx + 12} 272 ${cx} 274 Q${cx - 12} 272 ${cx - 24} 248 Q${cx - 40} 196 ${cx - 28} 140 Z`} fill={mainFill} stroke={ink} strokeWidth="1.5" />
            <ellipse cx={cx} cy="108" rx="12" ry="4" fill={dark} opacity="0.3" />
            <path d={`M${cx - 22} 160 Q${cx} 172 ${cx + 22} 160`} stroke={accent} strokeWidth="1.6" fill="none" opacity="0.6" />
            <g fill={accent} opacity="0.7">
              <circle cx={cx - 10} cy="200" r="3" />
              <circle cx={cx + 8} cy="214" r="2.4" />
              <ellipse cx={cx} cy="236" rx="7" ry="3" />
            </g>
            <path d={`M${cx - 16} 178 Q${cx - 10} 220 ${cx} 250`} stroke="#fff" strokeWidth="3" fill="none" opacity="0.18" />
          </g>
        ))}
        <path d="M178 190 Q200 174 222 190 Q200 206 178 190 Z" fill={accent} opacity="0.75" stroke={ink} strokeWidth="1" />
        <path d="M186 274 Q200 284 214 274" stroke={ink} strokeWidth="2" fill="none" opacity="0.4" />
      </g>
    )
  }

  if (cfg.shape === 'flowervase') {
    return (
      <g>
        <ellipse cx="200" cy="288" rx="78" ry="10" fill="#3a2f25" opacity="0.07" />
        <path d="M172 140 Q150 188 158 234 Q166 274 200 278 Q234 274 242 234 Q250 188 228 140 Q214 128 200 128 Q186 128 172 140 Z" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <ellipse cx="200" cy="130" rx="28" ry="8" fill={base} stroke={ink} strokeWidth="1.2" />
        <path d="M174 152 Q200 166 226 152" stroke={accent} strokeWidth="1.4" fill="none" opacity="0.55" />
        {crackle}
        <g stroke={accent2} strokeWidth="2" fill="none" opacity="0.75">
          <path d="M200 128 Q190 94 176 70" />
          <path d="M200 128 Q210 98 226 76" />
          <path d="M200 128 Q198 92 200 64" />
        </g>
        <g fill={accent} opacity="0.85">
          {[
            [174, 74], [184, 64], [196, 56], [210, 62], [224, 72], [232, 88],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse key={deg} cx="0" cy="-4" rx="2.6" ry="4" fill={i % 2 ? accent : accent2} transform={`rotate(${deg})`} />
              ))}
              <circle r="2" fill="#f5e7c2" />
            </g>
          ))}
        </g>
        <path d="M170 170 Q174 220 194 262" stroke="#fff" strokeWidth="4" fill="none" opacity="0.16" />
      </g>
    )
  }

  if (cfg.shape === 'plate') {
    return (
      <g>
        <ellipse cx="200" cy="284" rx="110" ry="12" fill="#3a2f25" opacity="0.07" />
        <ellipse cx="200" cy="236" rx="108" ry="30" fill={mainFill} stroke={ink} strokeWidth="1.4" />
        <ellipse cx="200" cy="230" rx="90" ry="23" fill={base} stroke={ink} strokeWidth="1" />
        <g stroke={accent} strokeWidth="2.4" fill="none" opacity="0.5">
          <path d="M126 226 Q170 200 216 228 T 274 228" />
          <path d="M132 236 Q178 212 222 238 T 268 236" />
          <path d="M148 220 Q186 238 228 218" />
        </g>
        <ellipse cx="200" cy="230" rx="90" ry="23" fill="none" stroke={ink} strokeWidth="0.6" opacity="0.35" />
        <path d="M160 208 Q200 192 242 208" stroke="#fff" strokeWidth="3" fill="none" opacity="0.3" />
        <path d="M200 258 V 272 Q200 280 188 280" stroke={ink} strokeWidth="1.4" fill="none" opacity="0.4" />
      </g>
    )
  }

  if (cfg.shape === 'inkstone') {
    return (
      <g>
        <ellipse cx="200" cy="288" rx="104" ry="11" fill="#3a2f25" opacity="0.07" />
        <rect x="92" y="174" width="216" height="92" rx="12" fill={mainFill} stroke={ink} strokeWidth="1.8" />
        <rect x="104" y="184" width="192" height="72" rx="8" fill={dark} opacity="0.35" stroke={accent} strokeWidth="0.8" />
        <ellipse cx="200" cy="220" rx="62" ry="20" fill="#0d0b09" opacity="0.8" />
        <path d="M142 194 Q200 182 258 194" stroke={accent} strokeWidth="1.6" fill="none" opacity="0.5" />
        <path d="M150 206 Q200 196 250 206" stroke={accent} strokeWidth="1" fill="none" opacity="0.35" />
        <g transform="rotate(-28 260 150)">
          <rect x="252" y="96" width="8" height="86" rx="4" fill={accent2} />
          <path d="M252 182 Q256 208 260 214 Q264 208 268 182 Z" fill={dark} />
          <rect x="250" y="86" width="12" height="16" rx="3" fill={accent} />
        </g>
        <rect x="126" y="246" width="48" height="12" rx="2" fill={accent} opacity="0.8" />
        <path d="M138 252 H 162" stroke={ink} strokeWidth="1" opacity="0.5" />
      </g>
    )
  }

  if (cfg.shape === 'brushpot') {
    return (
      <g>
        <ellipse cx="200" cy="286" rx="84" ry="10" fill="#3a2f25" opacity="0.07" />
        {[
          [174, 64, -9], [188, 48, -4], [204, 46, 3], [220, 60, 8], [232, 80, 12],
        ].map(([x, y, rot], i) => (
          <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
            <path d={`M${x} ${y} V 190`} stroke={accent2} strokeWidth="3" />
            <path d={`M${x - 4} ${y + 18} Q${x} ${y + 8} ${x + 4} ${y + 18} Q${x + 3} ${y + 28} ${x} ${y + 30} Q${x - 3} ${y + 28} ${x - 4} ${y + 18} Z`} fill={dark} />
            <rect x={x - 5} y={y} width="10" height="7" rx="2" fill={accent} opacity="0.7" />
          </g>
        ))}
        <path d="M146 176 L 254 176 L 246 270 Q 200 280 154 270 Z" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <ellipse cx="200" cy="176" rx="54" ry="12" fill={base} stroke={ink} strokeWidth="1.3" />
        <ellipse cx="200" cy="178" rx="44" ry="7" fill={dark} opacity="0.2" />
        <path d="M150 196 Q200 210 250 196" stroke={accent} strokeWidth="1.6" fill="none" opacity="0.6" />
        <path d="M156 226 Q200 238 244 226" stroke={accent} strokeWidth="1" fill="none" opacity="0.45" />
        <path d="M164 190 Q170 226 190 260" stroke="#fff" strokeWidth="3" fill="none" opacity="0.15" />
      </g>
    )
  }

  if (cfg.shape === 'album') {
    return (
      <g>
        <ellipse cx="200" cy="286" rx="112" ry="11" fill="#3a2f25" opacity="0.07" />
        <path d="M88 204 L 200 186 L 312 204 L 312 268 L 200 286 L 88 268 Z" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <path d="M96 206 L 200 190 L 304 206 L 304 262 L 200 278 L 96 262 Z" fill="#f8f2e3" opacity="0.9" />
        <path d="M200 190 V 278" stroke={ink} strokeWidth="1" opacity="0.4" />
        <g stroke={accent2} strokeWidth="1" opacity="0.6">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <line x1={166} y1={208 + i * 9} x2={112} y2={214 + i * 7} />
              <line x1={234} y1={208 + i * 9} x2={288} y2={214 + i * 7} />
            </g>
          ))}
        </g>
        <path d="M110 228 L 190 216" stroke={accent} strokeWidth="0.8" opacity="0.5" />
        <path d="M96 262 L 200 278 L 304 262" stroke={ink} strokeWidth="1.2" fill="none" opacity="0.4" />
        <g transform="rotate(-22 286 150)">
          <rect x="280" y="104" width="7" height="76" rx="3" fill={accent2} />
          <path d="M280 180 Q284 200 287 206 Q290 200 294 180 Z" fill={dark} />
          <rect x="278" y="96" width="11" height="14" rx="3" fill={accent} />
        </g>
      </g>
    )
  }

  if (cfg.shape === 'shelf') {
    return (
      <g>
        <ellipse cx="200" cy="290" rx="108" ry="11" fill="#3a2f25" opacity="0.07" />
        <rect x="76" y="72" width="248" height="204" rx="3" fill={mainFill} stroke={ink} strokeWidth="2" />
        <rect x="92" y="88" width="216" height="172" fill={dark} opacity="0.28" />
        <path d="M164 88 V 260 M236 88 V 260 M92 146 H 308 M92 204 H 308" stroke={ink} strokeWidth="5" />
        <path d="M164 88 V 260 M236 88 V 260 M92 146 H 308 M92 204 H 308" stroke={accent} strokeWidth="1" opacity="0.5" />
        <g>
          <ellipse cx="128" cy="134" rx="18" ry="6" fill={accent} opacity="0.7" />
          <path d="M116 134 Q118 108 128 100 Q138 108 140 134 Z" fill={accent} opacity="0.8" />
          <rect x="176" y="112" width="42" height="26" rx="2" fill={accent2} opacity="0.6" />
          <rect x="248" y="104" width="30" height="34" rx="2" fill={accent} opacity="0.55" />
          <path d="M108 180 h44 v 18 h-44z" fill={accent} opacity="0.45" />
          <path d="M176 168 h40 v 30 h-40z" fill={accent2} opacity="0.5" />
          <path d="M244 164 h46 v 34 h-46z" fill={accent} opacity="0.4" />
          <circle cx="130" cy="228" r="12" fill={accent} opacity="0.55" />
          <rect x="180" y="216" width="38" height="26" rx="3" fill={accent2} opacity="0.5" />
          <path d="M250 214 h34 v 30 h-34z" fill={accent} opacity="0.5" />
        </g>
      </g>
    )
  }

  if (cfg.shape === 'snuffbottle') {
    return (
      <g>
        <ellipse cx="200" cy="278" rx="94" ry="10" fill="#3a2f25" opacity="0.07" />
        <path d="M116 240 Q 200 226 284 240 L 300 268 Q 200 288 100 268 Z" fill={accent2} opacity="0.35" />
        <path d="M160 110 Q146 150 150 210 Q154 252 200 258 Q246 252 250 210 Q254 150 240 110 Q224 98 200 98 Q176 98 160 110 Z" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <ellipse cx="200" cy="102" rx="26" ry="8" fill={base} stroke={ink} strokeWidth="1.2" />
        <rect x="190" y="82" width="20" height="18" rx="4" fill={accent} />
        <circle cx="200" cy="76" r="6" fill={accent} stroke={ink} strokeWidth="0.8" />
        {Array.from({ length: 18 }, (_, i) => (
          <circle
            key={i}
            cx={170 + ((i * 37) % 62)}
            cy={130 + ((i * 53) % 96)}
            r={i % 3 === 0 ? 2 : 1.2}
            fill={accent}
            opacity="0.8"
          />
        ))}
        <path d="M168 140 Q176 200 200 244" stroke="#fff" strokeWidth="4" fill="none" opacity="0.25" />
        <path d="M198 96 V 78" stroke={accent} strokeWidth="1.4" />
        <ellipse cx="206" cy="94" rx="3" ry="6" fill={accent2} opacity="0.7" />
      </g>
    )
  }

  if (cfg.shape === 'watch') {
    return (
      <g>
        <ellipse cx="200" cy="286" rx="90" ry="10" fill="#3a2f25" opacity="0.07" />
        <path d="M200 88 C 150 40 108 84 144 122" stroke={accent} strokeWidth="4" fill="none" opacity="0.7" />
        <path d="M200 88 C 244 36 292 82 256 122" stroke={accent} strokeWidth="4" fill="none" opacity="0.7" />
        <circle cx="200" cy="200" r="78" fill={mainFill} stroke={ink} strokeWidth="2.4" />
        <circle cx="200" cy="200" r="64" fill="#f6eedb" stroke={ink} strokeWidth="1" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2
          return (
            <line
              key={i}
              x1={200 + Math.cos(a) * 56}
              y1={200 + Math.sin(a) * 56}
              x2={200 + Math.cos(a) * 62}
              y2={200 + Math.sin(a) * 62}
              stroke={ink}
              strokeWidth={i % 3 === 0 ? 2 : 0.9}
            />
          )
        })}
        <path d="M200 200 L 200 166 M200 200 L 228 214" stroke={ink} strokeWidth="2" fill="none" />
        <circle cx="200" cy="200" r="4" fill={accent} />
        <path d="M200 128 A 72 72 0 0 1 272 200" stroke="#fff" strokeWidth="6" fill="none" opacity="0.18" />
        <rect x="192" y="110" width="16" height="10" rx="4" fill={accent} />
      </g>
    )
  }

  if (cfg.shape === 'lacquerstand') {
    return (
      <g>
        <ellipse cx="200" cy="292" rx="110" ry="11" fill="#3a2f25" opacity="0.07" />
        <rect x="78" y="172" width="244" height="18" fill={mainFill} stroke={ink} strokeWidth="1.4" />
        <rect x="78" y="252" width="244" height="16" fill={mainFill} stroke={ink} strokeWidth="1.4" />
        <path d="M92 190 V 252 M308 190 V 252 M108 268 V 288 M292 268 V 288" stroke={ink} strokeWidth="7" />
        <path d="M78 172 h244" stroke={accent} strokeWidth="1.2" opacity="0.7" />
        <path d="M78 252 h244" stroke={accent} strokeWidth="1.2" opacity="0.7" />
        <path d="M100 172 Q 120 138 150 136 Q 160 160 146 172 Z" fill={accent} opacity="0.55" />
        <rect x="180" y="146" width="42" height="26" rx="2" fill={accent2} opacity="0.5" />
        <path d="M246 148 h44 v 24 h-44z" fill={accent} opacity="0.45" />
        <path d="M112 226 h50 v 26 h-50z" fill={accent2} opacity="0.5" />
        <rect x="190" y="220" width="52" height="32" rx="3" fill={accent} opacity="0.5" />
        <path d="M262 222 h40 v 30 h-40z" fill={accent2} opacity="0.45" />
        <g fill={accent} opacity="0.7">
          <path d="M84 180 q 8 6 16 0 M 296 180 q 8 6 16 0" />
          <path d="M84 260 q 8 6 16 0 M 296 260 q 8 6 16 0" />
        </g>
      </g>
    )
  }

  if (cfg.shape === 'spherelantern') {
    return (
      <g>
        <path d="M200 34 V 84" stroke={ink} strokeWidth="2" />
        <circle cx="200" cy="34" r="4" fill={accent} />
        <path d="M148 132 Q 136 198 200 230 Q 264 198 252 132 Q 226 116 200 116 Q 174 116 148 132 Z" fill={accent} opacity="0.75" />
        <circle cx="200" cy="174" r="64" fill="none" stroke={accent} strokeWidth="2" />
        <circle cx="200" cy="174" r="58" fill={`url(#glass-${uid})`} opacity="0.75" />
        <path d="M142 168 Q 200 148 258 168 M142 182 Q 200 200 258 182" stroke={accent} strokeWidth="1.6" fill="none" opacity="0.7" />
        <path d="M200 110 V 238 M168 122 V 226 M232 122 V 226" stroke={accent} strokeWidth="1.2" opacity="0.5" />
        <circle cx="200" cy="174" r="21" fill="#fff2cf" opacity="0.5" />
        <path d="M200 238 V 258" stroke={ink} strokeWidth="1.4" />
        <path d="M190 258 L 200 286 L 210 258" stroke={accent} strokeWidth="2" fill="none" />
        <path d="M200 258 V 278" stroke={accent} strokeWidth="5" opacity="0.7" />
      </g>
    )
  }

  if (cfg.shape === 'panellantern') {
    return (
      <g>
        <path d="M200 32 V 72" stroke={ink} strokeWidth="2" />
        <rect x="156" y="72" width="88" height="12" rx="3" fill={dark} />
        <path d="M160 84 L 152 190 L 248 190 L 240 84 Z" fill={mainFill} stroke={ink} strokeWidth="1.5" />
        <rect x="166" y="94" width="68" height="84" fill={accent} opacity="0.55" stroke={ink} strokeWidth="1" />
        <path d="M200 94 V 178 M166 136 H 234" stroke={ink} strokeWidth="1.4" opacity="0.6" />
        <path d="M166 94 L 234 178 M234 94 L 166 178" stroke="#fff" strokeWidth="1" opacity="0.25" />
        <path d="M152 190 H 248 L 240 202 H 160 Z" fill={dark} />
        {[168, 184, 200, 216, 232].map((x) => (
          <path key={x} d={`M${x} 202 V 222`} stroke={accent} strokeWidth="1.4" />
        ))}
        <path d="M184 222 H 216" stroke={ink} strokeWidth="3" />
        <path d="M200 222 V 240" stroke={accent} strokeWidth="3" opacity="0.7" />
        <circle cx="200" cy="140" r="6" fill="#fff2cf" opacity="0.6" />
      </g>
    )
  }

  if (cfg.shape === 'floorlantern') {
    return (
      <g>
        <ellipse cx="200" cy="296" rx="82" ry="10" fill="#3a2f25" opacity="0.07" />
        <path d="M200 72 V 120" stroke={ink} strokeWidth="2" />
        <path d="M140 120 H 260" stroke={ink} strokeWidth="5" />
        <path d="M150 120 V 236 M250 120 V 236" stroke={ink} strokeWidth="4" />
        <rect x="158" y="136" width="84" height="84" rx="2" fill={accent} opacity="0.6" stroke={ink} strokeWidth="1.4" />
        <path d="M200 136 V 220 M158 178 H 242" stroke={ink} strokeWidth="1.2" opacity="0.5" />
        <path d="M158 136 L 242 220 M242 136 L 158 220" stroke="#fff" strokeWidth="1" opacity="0.18" />
        <path d="M178 220 H 222 L 214 230 H 186 Z" fill={dark} />
        <path d="M200 230 V 252" stroke={accent} strokeWidth="3" opacity="0.7" />
        <path d="M150 236 H 250 L 240 246 H 160 Z" fill={dark} />
        <path d="M172 246 V 280 M228 246 V 280" stroke={ink} strokeWidth="4" />
        <path d="M164 280 H 236" stroke={ink} strokeWidth="5" />
        <path d="M200 178 V 206" stroke={accent} strokeWidth="1.4" />
        <circle cx="200" cy="178" r="4" fill={accent} />
      </g>
    )
  }

  if (cfg.shape === 'necklace') {
    return (
      <g>
        <path d="M148 58 Q200 34 252 58" stroke="#e8dcc4" strokeWidth="2" fill="none" />
        <path d="M126 120 Q200 44 274 120 Q 200 250 126 120" fill="none" stroke={accent} strokeWidth="1.4" opacity="0.6" />
        {Array.from({ length: 22 }, (_, i) => {
          const a = Math.PI * 0.15 + (i / 21) * Math.PI * 0.7
          const x = 200 + Math.cos(a) * 88
          const y = 120 + Math.sin(a) * 100
          return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 5 : 4} fill={mainFill} stroke={ink} strokeWidth="0.8" />
        })}
        <path d="M200 60 V 108" stroke={accent} strokeWidth="2" />
        <path d="M200 230 Q 168 208 160 176 Q 180 164 200 176 Q 220 164 240 176 Q 232 208 200 230 Z" fill={accent2} opacity="0.8" stroke={ink} strokeWidth="1.2" />
        <circle cx="200" cy="196" r="8" fill={accent} stroke={ink} strokeWidth="0.8" />
        <path d="M200 230 V 262" stroke={accent} strokeWidth="2" />
        <path d="M188 262 L 200 288 L 212 262" stroke={accent} strokeWidth="2" fill="none" />
      </g>
    )
  }

  if (cfg.shape === 'chair') {
    return (
      <g>
        <ellipse cx="200" cy="292" rx="112" ry="11" fill="#3a2f25" opacity="0.07" />
        <rect x="112" y="84" width="176" height="150" rx="30" fill={mainFill} stroke={ink} strokeWidth="1.8" />
        <rect x="126" y="98" width="148" height="122" rx="24" fill={accent} opacity="0.35" />
        {[
          [160, 128, 20], [208, 116, 26], [250, 148, 18], [176, 172, 22], [226, 190, 16], [142, 190, 14],
        ].map(([x, y, r], i) => (
          <g key={i} fill={accent2} opacity="0.55">
            <circle cx={x} cy={y} r={r * 0.24} />
            <ellipse cx={x + r * 0.2} cy={y - r * 0.16} rx={r * 0.2} ry={r * 0.1} transform={`rotate(24 ${x} ${y})`} />
            <ellipse cx={x - r * 0.18} cy={y + r * 0.12} rx={r * 0.16} ry={r * 0.08} transform={`rotate(-20 ${x} ${y})`} />
          </g>
        ))}
        <path d="M104 234 H 296 V 250 H 104 Z" fill={dark} />
        <path d="M120 250 V 286 M280 250 V 286" stroke={ink} strokeWidth="6" />
        <path d="M104 234 H 296" stroke={accent} strokeWidth="1.4" opacity="0.6" />
        <path d="M112 84 Q200 58 288 84" stroke={accent} strokeWidth="2" fill="none" opacity="0.55" />
      </g>
    )
  }

  if (cfg.shape === 'rug') {
    return (
      <g>
        <ellipse cx="200" cy="284" rx="120" ry="12" fill="#3a2f25" opacity="0.07" />
        <path d="M84 150 Q 200 118 316 150 L 300 266 Q 200 290 100 266 Z" fill={mainFill} stroke={ink} strokeWidth="1.8" />
        <path d="M96 160 Q200 134 304 160 L 292 252 Q200 274 108 252 Z" fill={accent} opacity="0.22" stroke={accent} strokeWidth="1.2" />
        <g stroke={accent} strokeWidth="1.4" fill="none" opacity="0.6">
          <path d="M130 184 Q200 164 270 184" />
          <path d="M124 224 Q200 202 276 224" />
          <path d="M200 154 V 260" />
        </g>
        <g fill={accent} opacity="0.7">
          <circle cx="200" cy="206" r="12" />
          <circle cx="200" cy="206" r="5" fill={dark} />
          <circle cx="152" cy="196" r="3" />
          <circle cx="248" cy="196" r="3" />
          <circle cx="168" cy="230" r="3" />
          <circle cx="232" cy="230" r="3" />
        </g>
        <path d="M100 266 L 92 288 M 116 270 L 110 292 M 136 274 L 132 296 M 264 274 L 268 296 M 284 270 L 290 292 M 300 266 L 308 288" stroke={accent} strokeWidth="2" />
        <path d="M108 152 Q200 128 292 152" stroke="#fff" strokeWidth="3" fill="none" opacity="0.12" />
      </g>
    )
  }

  if (cfg.shape === 'mat') {
    return (
      <g>
        <ellipse cx="200" cy="284" rx="108" ry="11" fill="#3a2f25" opacity="0.07" />
        <rect x="100" y="150" width="200" height="112" rx="16" fill={mainFill} stroke={ink} strokeWidth="1.6" />
        <ellipse cx="100" cy="206" rx="18" ry="56" fill={dark} opacity="0.4" />
        <ellipse cx="100" cy="206" rx="12" ry="48" fill={base} />
        <path d="M100 164 C 92 182 92 230 100 248" stroke={ink} strokeWidth="1" fill="none" opacity="0.4" />
        <g stroke={ink} strokeWidth="0.8" opacity="0.25">
          {Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1={110 + i * 13} y1="150" x2={110 + i * 13} y2="262" />
          ))}
        </g>
        <g fill={accent} opacity="0.65">
          <g transform="translate(200 206)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse key={deg} cx="0" cy="-8" rx="4" ry="7" fill={accent} transform={`rotate(${deg})`} />
            ))}
            <circle r="3" fill={accent2} />
          </g>
        </g>
        <path d="M120 168 Q140 206 120 244 M280 168 Q260 206 280 244" stroke={accent} strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M102 150 Q200 140 298 150" stroke="#fff" strokeWidth="2" fill="none" opacity="0.2" />
      </g>
    )
  }

  if (cfg.shape === 'kite') {
    return (
      <g>
        <path d="M200 52 C 200 30 224 22 240 34 C 256 46 248 66 232 70" stroke="#8a6a44" strokeWidth="1" fill="none" opacity="0.5" />
        <path d="M232 70 C 286 100 300 190 250 248" stroke="#8a6a44" strokeWidth="0.9" fill="none" opacity="0.5" strokeDasharray="2 4" />
        <g transform="translate(200 168)">
          <path d="M0 -38 C -52 -78 -96 -34 -54 6 C -92 44 -42 86 0 42 C 42 86 92 44 54 6 C 96 -34 52 -78 0 -38 Z" fill={mainFill} stroke={ink} strokeWidth="1.4" />
          <path d="M0 -38 V 42 M-54 6 H 54" stroke={accent} strokeWidth="1.6" opacity="0.8" />
          <g fill={accent} opacity="0.8">
            <circle cx="-34" cy="-16" r="4" />
            <circle cx="34" cy="-16" r="4" />
            <circle cx="-42" cy="18" r="3" />
            <circle cx="42" cy="18" r="3" />
          </g>
          <path d="M0 42 Q -18 72 0 94 Q 18 116 0 138" stroke={accent} strokeWidth="2" fill="none" />
          <path d="M-10 68 L 10 78 M-10 96 L 10 106 M-10 124 L 10 134" stroke={accent} strokeWidth="1.2" opacity="0.6" />
        </g>
        <path d="M200 168 L 260 300" stroke="#8a6a44" strokeWidth="0.7" opacity="0.35" strokeDasharray="1 5" />
      </g>
    )
  }

  return null
}

export function ArtifactArt({ artifact, className = '' }: { artifact: Artifact; className?: string }) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const cfg = ART[artifact.id] ?? ART['chengyao-wucai-xiaogaizhong']
  const [base, dark, accent] = cfg.colors
  const ink = '#3a2f25'
  const seal = SEAL[artifact.category] ?? '器'

  return (
    <svg
      viewBox="0 0 400 340"
      className={`artifact-art ${className}`.trim()}
      role="img"
      aria-label={`${artifact.name}形制示意图`}
    >
      <defs>
        <radialGradient id={`bg-${uid}`} cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#f3e7d2" />
          <stop offset="62%" stopColor="#e8d8bd" />
          <stop offset="100%" stopColor="#d5c09d" />
        </radialGradient>
        <linearGradient id={`main-${uid}`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={base} />
          <stop offset="58%" stopColor={base} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`metal-${uid}`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="45%" stopColor="#f1e0b6" />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#eaf0ea" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#8fa8a0" stopOpacity="0.2" />
        </linearGradient>
        <pattern id={`weave-${uid}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M0 0 V7" stroke={ink} strokeWidth="0.5" opacity="0.13" />
        </pattern>
      </defs>

      <rect width="400" height="340" fill={`url(#bg-${uid})`} />
      <rect width="400" height="340" fill={`url(#weave-${uid})`} opacity="0.5" />
      <ellipse cx="200" cy="172" rx="124" ry="108" fill={accent} opacity="0.08" />
      <ellipse cx="200" cy="172" rx="92" ry="78" fill={accent} opacity="0.06" />
      <path d="M0 280 H 400 V 340 H 0 Z" fill="#6f4f34" opacity="0.5" />
      <path d="M0 280 H 400" stroke="#3a2f25" strokeWidth="1.2" opacity="0.45" />
      <path d="M70 276 Q200 254 330 276 L 322 298 Q200 316 78 298 Z" fill={accent} opacity="0.2" />
      <path d="M78 298 Q200 316 322 298" stroke={accent} strokeWidth="1" opacity="0.45" fill="none" />
      <path d="M24 292 H 376" stroke={ink} strokeWidth="0.8" opacity="0.12" />
      <rect x="9" y="9" width="382" height="322" fill="none" stroke="#a4814d" strokeWidth="0.9" opacity="0.5" />
      <rect x="15" y="15" width="370" height="310" fill="none" stroke="#a4814d" strokeWidth="0.4" opacity="0.35" />
      <path d="M9 34 V 9 H 34 M 366 9 H 391 V 34 M 391 306 V 331 H 366 M 34 331 H 9 V 306" fill="none" stroke="#a4814d" strokeWidth="1.4" opacity="0.6" />

      <g transform={`translate(200 184) scale(${cfg.scale ?? 1.1}) translate(-200 -184)`}>
        <ArtScene cfg={cfg} uid={uid} />
      </g>

      <g transform="translate(350 300)">
        <rect width="24" height="24" rx="2" fill="#9c2b25" opacity="0.92" />
        <rect x="3" y="3" width="18" height="18" fill="none" stroke="#f7efdf" strokeWidth="0.7" opacity="0.7" />
        <text x="12" y="17" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="13" fill="#f7efdf">
          {seal}
        </text>
      </g>
      <text x="30" y="320" fontFamily="Microsoft YaHei, sans-serif" fontSize="9" fill="#f3e9d4" opacity="0.62" letterSpacing="2.4">
        依原文描写意绘
      </text>
    </svg>
  )
}
