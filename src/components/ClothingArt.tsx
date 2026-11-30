import { useId } from 'react'
import type { ClothingItem } from '../data/types'

type Shape =
  | 'jacket'
  | 'robe'
  | 'vest'
  | 'cloak'
  | 'raincoat'
  | 'headband'
  | 'pearlband'
  | 'furhat'
  | 'hood'
  | 'bamboohat'
  | 'jade'
  | 'lock'
  | 'qilin'
  | 'beads'
  | 'pouch'
  | 'sash'
  | 'clog'
  | 'boot'
  | 'bolt'
  | 'pattern'

type Motif = 'peacock' | 'feather' | 'butterfly' | 'floral' | 'cloud' | 'crane' | 'gold' | 'plain'

type ArtConfig = {
  shape: Shape
  colors: [string, string, string]
  accent2?: string
  motif: Motif
  fur?: string
}

const ART: Record<string, ArtConfig> = {
  'quejin-qiu': {
    shape: 'jacket',
    colors: ['#23453c', '#10251e', '#c9a24b'],
    motif: 'peacock',
    fur: '#2c2118',
  },
  'fuya-qiu': {
    shape: 'cloak',
    colors: ['#1e5b45', '#0f382b', '#9fd6bd'],
    accent2: '#5f8f86',
    motif: 'feather',
    fur: '#2c2118',
  },
  'dahong-yangduan-zhaihen-ao': {
    shape: 'jacket',
    colors: ['#a8232a', '#6f151b', '#d8b25a'],
    motif: 'butterfly',
  },
  'wucai-kesi-shiqing-yinshu-gua': {
    shape: 'vest',
    colors: ['#2c4a5c', '#1b303d', '#d8b25a'],
    accent2: '#b45a6a',
    motif: 'floral',
    fur: '#e9e2d2',
  },
  'mihe-se-mian-ao': {
    shape: 'jacket',
    colors: ['#d9c9a0', '#bfa97a', '#a9715f'],
    motif: 'floral',
  },
  hechang: {
    shape: 'cloak',
    colors: ['#a9322d', '#791f1c', '#f0e7d5'],
    motif: 'crane',
    fur: '#f0e7d5',
  },
  jianxiu: {
    shape: 'jacket',
    colors: ['#a8232a', '#70151a', '#d8b25a'],
    motif: 'butterfly',
    fur: '#2c2118',
  },
  doupeng: {
    shape: 'cloak',
    colors: ['#9c2f2b', '#6d1d1b', '#d9c39a'],
    motif: 'cloud',
    fur: '#e8dcc4',
  },
  'yuzhen-suo': {
    shape: 'raincoat',
    colors: ['#bdad82', '#8f7d52', '#fff8e3'],
    motif: 'plain',
  },
  'mo-e': {
    shape: 'headband',
    colors: ['#b8893f', '#8a5f29', '#f2e6cd'],
    motif: 'cloud',
  },
  'zanzhu-lezi': {
    shape: 'pearlband',
    colors: ['#c9a86a', '#96753f', '#fbf5e7'],
    motif: 'plain',
  },
  'zhaojun-tao': {
    shape: 'furhat',
    colors: ['#b9853d', '#8a5c25', '#f0e4cc'],
    motif: 'cloud',
    fur: '#7b5a3a',
  },
  fengmao: {
    shape: 'hood',
    colors: ['#7c2b2b', '#521b1b', '#e9dcc4'],
    motif: 'plain',
    fur: '#d9c6a4',
  },
  'jinteng-li': {
    shape: 'bamboohat',
    colors: ['#c8a258', '#92702f', '#f6eedb'],
    motif: 'gold',
  },
  'tongling-baoyu': {
    shape: 'jade',
    colors: ['#7fae8b', '#4f7d61', '#c9a24b'],
    motif: 'plain',
  },
  'jin-suo': {
    shape: 'lock',
    colors: ['#c9a24b', '#9a7530', '#f5e7c2'],
    motif: 'cloud',
  },
  'jin-qilin': {
    shape: 'qilin',
    colors: ['#c9a24b', '#95702e', '#f5e6bf'],
    motif: 'cloud',
  },
  'hong-she-chuan': {
    shape: 'beads',
    colors: ['#a8232a', '#721419', '#d8b25a'],
    motif: 'gold',
  },
  hebao: {
    shape: 'pouch',
    colors: ['#b45a6a', '#8a3d4c', '#e7d3a2'],
    motif: 'floral',
  },
  'xixiangluo-hanjin': {
    shape: 'sash',
    colors: ['#a8232a', '#701419', '#d8b25a'],
    motif: 'cloud',
  },
  'shatang-ji': {
    shape: 'clog',
    colors: ['#8a6a44', '#5f4529', '#c9a24b'],
    motif: 'cloud',
  },
  'yangpi-xiaoxue': {
    shape: 'boot',
    colors: ['#a8232a', '#701419', '#d8b25a'],
    motif: 'cloud',
  },
  'qingduan-xiaochaoxue': {
    shape: 'boot',
    colors: ['#2b3d4d', '#182631', '#e9e2d2'],
    motif: 'cloud',
  },
  kesi: {
    shape: 'bolt',
    colors: ['#e2d3b3', '#b9a57c', '#8e6a4a'],
    accent2: '#6f8578',
    motif: 'floral',
  },
  'zhuanghua-duan': {
    shape: 'bolt',
    colors: ['#9c2f3a', '#6e1c25', '#d8b25a'],
    accent2: '#5f7a5e',
    motif: 'floral',
  },
  yangduan: {
    shape: 'bolt',
    colors: ['#a8232a', '#701419', '#d8b25a'],
    motif: 'plain',
  },
  'yuduan-yusha': {
    shape: 'bolt',
    colors: ['#d8d2c2', '#a8a190', '#f6f0e2'],
    motif: 'feather',
  },
  'quejin-ni': {
    shape: 'bolt',
    colors: ['#23453c', '#10251e', '#c9a24b'],
    motif: 'peacock',
  },
  'baidie-chuanhua': {
    shape: 'pattern',
    colors: ['#a8232a', '#71161b', '#d8b25a'],
    motif: 'butterfly',
  },
  lvjin: {
    shape: 'pattern',
    colors: ['#24303a', '#141c23', '#d8b25a'],
    motif: 'gold',
  },
  sahua: {
    shape: 'pattern',
    colors: ['#e6d8ba', '#c2b18d', '#9c6b63'],
    accent2: '#5f7a5e',
    motif: 'floral',
  },
  yunwen: {
    shape: 'pattern',
    colors: ['#2f4a5c', '#1b2e3b', '#d8b25a'],
    motif: 'cloud',
  },
}

const CATEGORY_FALLBACK: Record<string, ArtConfig> = {
  衣裳: { shape: 'jacket', colors: ['#9c2b25', '#6d1c19', '#d8b25a'], motif: 'floral' },
  首服: { shape: 'furhat', colors: ['#b9853d', '#8a5c25', '#f0e4cc'], motif: 'cloud', fur: '#7b5a3a' },
  配饰: { shape: 'jade', colors: ['#7fae8b', '#4f7d61', '#c9a24b'], motif: 'plain' },
  足服: { shape: 'boot', colors: ['#2b3d4d', '#182631', '#e9e2d2'], motif: 'cloud' },
  材质: { shape: 'bolt', colors: ['#e2d3b3', '#b9a57c', '#8e6a4a'], motif: 'floral' },
  纹样: { shape: 'pattern', colors: ['#9c2b25', '#6d1c19', '#d8b25a'], motif: 'butterfly' },
}

const SEAL: Record<string, string> = {
  衣裳: '衣',
  首服: '冠',
  配饰: '佩',
  足服: '履',
  材质: '织',
  纹样: '纹',
}

function MotifPattern({ uid, motif, cfg }: { uid: string; motif: Motif; cfg: ArtConfig }) {
  const [base, dark, accent] = cfg.colors
  const accent2 = cfg.accent2 ?? accent

  if (motif === 'plain') {
    return (
      <pattern id={`motif-${uid}`} width="46" height="46" patternUnits="userSpaceOnUse">
        <path d="M0 46 L46 0" stroke={accent} strokeWidth="0.7" opacity="0.22" />
      </pattern>
    )
  }

  if (motif === 'gold') {
    return (
      <pattern id={`motif-${uid}`} width="42" height="42" patternUnits="userSpaceOnUse">
        <path d="M0 42 L42 0" stroke={accent} strokeWidth="1.4" opacity="0.8" />
        <path d="M-6 30 L30 -6" stroke={accent} strokeWidth="0.6" opacity="0.5" />
        <circle cx="21" cy="21" r="1.6" fill={accent} opacity="0.8" />
      </pattern>
    )
  }

  if (motif === 'butterfly') {
    const butterfly = (x: number, y: number, s: number, rot: number) => (
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill={accent} opacity="0.9">
        <ellipse cx="-6" cy="-4" rx="5.4" ry="3.4" transform="rotate(-28)" />
        <ellipse cx="6" cy="-4" rx="5.4" ry="3.4" transform="rotate(28)" />
        <ellipse cx="-4.6" cy="3" rx="4" ry="2.6" transform="rotate(-20)" />
        <ellipse cx="4.6" cy="3" rx="4" ry="2.6" transform="rotate(20)" />
        <path d="M0 -7 V6" stroke={accent} strokeWidth="1.2" />
      </g>
    )
    return (
      <pattern id={`motif-${uid}`} width="84" height="84" patternUnits="userSpaceOnUse">
        {butterfly(22, 24, 1.05, -12)}
        {butterfly(62, 62, 0.8, 18)}
        <g fill={accent2} opacity="0.55">
          <circle cx="54" cy="22" r="2.4" />
          <circle cx="58" cy="18" r="1.5" />
          <circle cx="30" cy="68" r="2" />
          <circle cx="34" cy="63" r="1.3" />
        </g>
        <path d="M48 34 Q62 40 54 54" stroke={accent2} strokeWidth="0.8" fill="none" opacity="0.4" />
      </pattern>
    )
  }

  if (motif === 'floral') {
    const flower = (x: number, y: number, s: number) => (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-5.4"
            rx="3.4"
            ry="5.2"
            fill={accent}
            opacity="0.8"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="2.2" fill={accent2} opacity="0.9" />
      </g>
    )
    return (
      <pattern id={`motif-${uid}`} width="88" height="92" patternUnits="userSpaceOnUse">
        {flower(26, 28, 1.05)}
        {flower(66, 68, 0.85)}
        <path
          d="M26 34 Q18 54 34 72 M66 74 Q56 56 74 40"
          stroke={accent2}
          strokeWidth="1"
          fill="none"
          opacity="0.5"
        />
        <ellipse cx="18" cy="58" rx="6" ry="3" fill={accent2} opacity="0.35" transform="rotate(-32 18 58)" />
        <ellipse cx="78" cy="52" rx="6" ry="3" fill={accent2} opacity="0.35" transform="rotate(26 78 52)" />
      </pattern>
    )
  }

  if (motif === 'cloud') {
    return (
      <pattern id={`motif-${uid}`} width="96" height="72" patternUnits="userSpaceOnUse">
        <path
          d="M8 46 Q8 34 20 34 Q20 22 34 24 Q42 14 52 24 Q64 22 64 34 Q78 34 78 46 Q72 54 60 52 L20 52 Q10 54 8 46 Z"
          fill={accent}
          opacity="0.22"
        />
        <path
          d="M8 46 Q8 34 20 34 Q20 22 34 24 Q42 14 52 24 Q64 22 64 34 Q78 34 78 46 Q72 54 60 52 L20 52 Q10 54 8 46 Z"
          fill="none"
          stroke={accent}
          strokeWidth="1"
          opacity="0.55"
        />
        <path d="M18 62 Q28 56 38 62" stroke={accent2} strokeWidth="0.8" fill="none" opacity="0.35" />
      </pattern>
    )
  }

  if (motif === 'peacock') {
    return (
      <pattern id={`motif-${uid}`} width="80" height="80" patternUnits="userSpaceOnUse">
        <g opacity="0.8">
          <circle cx="24" cy="26" r="9" fill="none" stroke={accent} strokeWidth="1.4" />
          <circle cx="24" cy="26" r="4.6" fill={accent2 ?? accent} opacity="0.85" />
          <circle cx="24" cy="26" r="1.8" fill={base} />
          <path d="M24 17 Q30 8 38 10" stroke={accent} strokeWidth="0.9" fill="none" />
          <circle cx="60" cy="60" r="7" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.7" />
          <circle cx="60" cy="60" r="3.2" fill={accent} opacity="0.6" />
        </g>
        <path d="M40 18 Q48 34 40 48" stroke={accent} strokeWidth="0.6" fill="none" opacity="0.3" />
      </pattern>
    )
  }

  if (motif === 'feather') {
    return (
      <pattern id={`motif-${uid}`} width="52" height="60" patternUnits="userSpaceOnUse">
        <path d="M18 8 Q26 22 18 40 Q12 24 18 8 Z" fill={accent} opacity="0.5" />
        <path d="M40 30 Q46 42 40 56 Q34 44 40 30 Z" fill={accent2 ?? accent} opacity="0.4" />
        <path d="M18 8 V40" stroke={dark} strokeWidth="0.6" opacity="0.4" />
        <circle cx="42" cy="18" r="1.4" fill={accent} opacity="0.7" />
      </pattern>
    )
  }

  // crane 纹样默认取云纹底
  return (
    <pattern id={`motif-${uid}`} width="90" height="90" patternUnits="userSpaceOnUse">
      <path d="M14 54 Q22 40 38 44 Q44 32 58 38 Q70 40 72 52" fill="none" stroke={accent} strokeWidth="1.1" opacity="0.4" />
      <circle cx="30" cy="70" r="2" fill={accent} opacity="0.5" />
    </pattern>
  )
}

const JACKET_BODY =
  'M150 84 C 172 76 228 76 250 84 L 272 106 L 286 252 C 258 268 142 268 114 252 L 128 106 Z'
const JACKET_LEFT_SLEEVE =
  'M150 84 C 120 90 100 112 86 150 L 66 224 L 96 238 L 116 176 L 134 132 Z'
const JACKET_RIGHT_SLEEVE =
  'M250 84 C 280 90 300 112 314 150 L 334 224 L 304 238 L 284 176 L 266 132 Z'

const ROBE_BODY =
  'M152 78 C 176 68 224 68 248 78 L 278 108 L 310 286 C 272 306 128 306 90 286 L 122 108 Z'
const ROBE_LEFT_SLEEVE =
  'M152 78 C 118 88 92 122 76 174 L 58 246 L 92 258 L 108 198 L 134 146 Z'
const ROBE_RIGHT_SLEEVE =
  'M248 78 C 282 88 308 122 324 174 L 342 246 L 308 258 L 292 198 L 266 146 Z'

const CLOAK_CAPE = 'M148 118 C 176 104 224 104 252 118 L 320 292 C 272 312 128 312 80 292 Z'
const HOOD =
  'M200 36 C 164 36 142 60 142 94 C 142 116 166 132 200 132 C 234 132 258 116 258 94 C 258 60 236 36 200 36 Z'

function Crane({ color }: { color: string }) {
  return (
    <g fill={color} opacity="0.9">
      <ellipse cx="202" cy="214" rx="24" ry="11" transform="rotate(-12 202 214)" />
      <path d="M184 208 C 176 194 178 178 188 172 C 194 168 200 174 198 182 C 194 194 196 202 202 208 Z" />
      <circle cx="188" cy="171" r="3.4" />
      <path d="M185 169 L 178 167 L 185 174 Z" />
      <path d="M218 210 L 232 224 M222 216 L 236 228" stroke={color} strokeWidth="1.6" fill="none" />
      <path d="M226 212 Q 236 204 242 210" stroke={color} strokeWidth="1.2" fill="none" opacity="0.7" />
    </g>
  )
}

function Garment({ shape, cfg, uid }: { shape: Shape; cfg: ArtConfig; uid: string }) {
  const [base, dark, accent] = cfg.colors
  const fur = cfg.fur
  const clipId = `gclip-${uid}`
  const patternFill = `url(#motif-${uid})`

  const patternRect = (
    <rect x="40" y="40" width="320" height="290" fill={patternFill} opacity="0.62" clipPath={`url(#${clipId})`} />
  )

  if (shape === 'jacket' || shape === 'vest') {
    const isVest = shape === 'vest'
    return (
      <g>
        <defs>
          <clipPath id={clipId}>
            <path d={JACKET_BODY} />
            <path d={JACKET_LEFT_SLEEVE} />
            <path d={JACKET_RIGHT_SLEEVE} />
          </clipPath>
        </defs>

        {isVest ? (
          <g>
            {/* 内衬红衣 */}
            <path d={JACKET_BODY} fill={dark} opacity="0.9" />
            <path d={JACKET_LEFT_SLEEVE} fill={dark} opacity="0.85" />
            <path d={JACKET_RIGHT_SLEEVE} fill={dark} opacity="0.85" />
            {patternRect}
          </g>
        ) : null}

        <path d={JACKET_BODY} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.4" />
        <path d={JACKET_LEFT_SLEEVE} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.4" />
        <path d={JACKET_RIGHT_SLEEVE} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.4" />
        {patternRect}

        {/* 衣褶与高光 */}
        <path d="M160 120 C 154 170 150 220 152 258" stroke={dark} strokeWidth="1" fill="none" opacity="0.22" />
        <path d="M244 120 C 250 170 252 220 250 258" stroke={dark} strokeWidth="1" fill="none" opacity="0.18" />
        <path d="M128 112 C 124 160 120 210 122 246" stroke="#fff" strokeWidth="3" fill="none" opacity="0.09" />

        {/* 领襟 */}
        <path d="M168 82 Q200 108 232 82 L 221 74 Q200 92 179 74 Z" fill={dark} opacity="0.9" />
        <path d="M200 96 L 166 156 L 194 180 L 200 112 Z" fill={accent} opacity="0.7" />
        <path d="M200 96 L 234 156 L 206 180 L 200 112 Z" fill={accent} opacity="0.55" />
        <path d="M200 112 L 200 252" stroke={dark} strokeWidth="1.4" opacity="0.55" />

        {/* 纽扣 / 缘边 */}
        <circle cx="200" cy="150" r="2.4" fill={accent} />
        <circle cx="200" cy="186" r="2.4" fill={accent} />
        <circle cx="200" cy="222" r="2.4" fill={accent} />
        <path d="M118 248 Q200 266 282 248" stroke={accent} strokeWidth="3" fill="none" opacity="0.55" />
        <path d="M72 222 L100 232" stroke={accent} strokeWidth="2" opacity="0.55" />
        <path d="M328 222 L300 232" stroke={accent} strokeWidth="2" opacity="0.55" />

        {isVest && fur ? (
          <g>
            <path d="M200 96 L 166 156 L 194 180" stroke={fur} strokeWidth="9" fill="none" strokeLinejoin="round" />
            <path d="M200 96 L 234 156 L 206 180" stroke={fur} strokeWidth="9" fill="none" strokeLinejoin="round" />
            <path d="M150 84 Q 138 120 140 156" stroke={fur} strokeWidth="7" fill="none" />
            <path d="M250 84 Q 262 120 260 156" stroke={fur} strokeWidth="7" fill="none" />
          </g>
        ) : null}

        {!isVest && fur ? (
          <>
            <path d="M168 82 Q200 104 232 82" stroke={fur} strokeWidth="10" fill="none" />
            <path d="M118 248 Q200 266 282 248" stroke={fur} strokeWidth="7" fill="none" />
          </>
        ) : null}

        {/* 箭袖马蹄 cuff */}
        {cfg.shape === 'jacket' && fur === '#2c2118' ? (
          <g fill={accent} opacity="0.8">
            <path d="M66 224 L 96 238 L 92 248 L 62 234 Z" />
            <path d="M334 224 L 304 238 L 308 248 L 338 234 Z" />
          </g>
        ) : null}
      </g>
    )
  }

  if (shape === 'robe') {
    return (
      <g>
        <defs>
          <clipPath id={clipId}>
            <path d={ROBE_BODY} />
            <path d={ROBE_LEFT_SLEEVE} />
            <path d={ROBE_RIGHT_SLEEVE} />
          </clipPath>
        </defs>
        <path d={ROBE_BODY} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.4" />
        <path d={ROBE_LEFT_SLEEVE} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.4" />
        <path d={ROBE_RIGHT_SLEEVE} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.4" />
        {patternRect}

        <path d="M200 92 L 164 168 L 200 190 L 236 168 Z" fill={dark} opacity="0.55" />
        <path d="M200 100 L 200 288" stroke={dark} strokeWidth="1.2" opacity="0.45" />
        <path d="M168 82 Q200 108 232 82" stroke={accent} strokeWidth="3" fill="none" opacity="0.7" />

        <path d="M110 220 Q200 236 290 220 L 292 236 Q200 252 108 236 Z" fill={accent} opacity="0.7" />
        <circle cx="200" cy="228" r="4" fill={dark} />
        <path d="M200 236 C 204 260 198 284 200 300" stroke={accent} strokeWidth="2" fill="none" opacity="0.6" />

        <path d="M130 150 C 124 200 122 250 124 286" stroke="#fff" strokeWidth="3" fill="none" opacity="0.08" />
        <path d="M270 150 C 276 200 278 250 276 286" stroke={dark} strokeWidth="1" fill="none" opacity="0.18" />
        <path d="M166 250 L 160 292 M 200 254 L 200 300 M 234 250 L 240 292" stroke={dark} strokeWidth="1" opacity="0.2" />
      </g>
    )
  }

  if (shape === 'cloak') {
    return (
      <g>
        <defs>
          <clipPath id={clipId}>
            <path d={CLOAK_CAPE} />
          </clipPath>
        </defs>
        <path d={CLOAK_CAPE} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.5" />
        {patternRect}

        <path d="M200 132 L 200 306" stroke={dark} strokeWidth="1.4" opacity="0.45" />
        <path d="M138 180 C 132 226 126 264 124 292" stroke="#fff" strokeWidth="3" fill="none" opacity="0.08" />
        <path d="M262 180 C 268 226 274 264 276 292" stroke={dark} strokeWidth="1" fill="none" opacity="0.18" />
        <path d="M168 160 C 160 218 154 264 150 300 M 232 160 C 240 218 246 264 250 300" stroke={dark} strokeWidth="1" opacity="0.18" />

        <path d="M148 118 C 176 104 224 104 252 118" stroke={accent} strokeWidth="3" fill="none" opacity="0.65" />
        <path d="M200 130 L 186 158 M 200 130 L 214 158" stroke={accent} strokeWidth="2" opacity="0.75" />
        <circle cx="200" cy="130" r="4" fill={accent} />

        {fur ? (
          <>
            <path d="M148 118 C 176 102 224 102 252 118" stroke={fur} strokeWidth="12" fill="none" />
            <path d="M160 104 Q 200 84 240 104" stroke={fur} strokeWidth="8" fill="none" opacity="0.9" />
          </>
        ) : null}

        {cfg.motif === 'crane' ? <Crane color={accent} /> : null}
      </g>
    )
  }

  if (shape === 'raincoat') {
    return (
      <g>
        <defs>
          <clipPath id={clipId}>
            <path d={CLOAK_CAPE} />
          </clipPath>
        </defs>
        <path d={CLOAK_CAPE} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.5" />
        <g clipPath={`url(#${clipId})`} stroke={dark} strokeWidth="0.9" opacity="0.45">
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d={`M${118 + i * 10} 132 Q ${100 + i * 12} 220 ${94 + i * 12} 296`}
              fill="none"
            />
          ))}
          <path d="M90 200 Q200 220 310 200" fill="none" />
          <path d="M86 246 Q200 266 314 246" fill="none" />
        </g>
        <path d="M148 118 C 176 104 224 104 252 118" stroke={accent} strokeWidth="4" fill="none" opacity="0.7" />
        <path d="M200 128 L 200 300" stroke={dark} strokeWidth="1" opacity="0.3" />
        {[
          [130, 176], [166, 222], [240, 188], [262, 250], [196, 270], [286, 210],
        ].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.2" ry="3.4" fill="#f8f2df" opacity="0.75" />
        ))}
      </g>
    )
  }

  return null
}

function Headwear({ shape, cfg, uid }: { shape: Shape; cfg: ArtConfig; uid: string }) {
  const [base, dark, accent] = cfg.colors
  const fur = cfg.fur

  if (shape === 'headband' || shape === 'pearlband') {
    const isPearl = shape === 'pearlband'
    return (
      <g>
        {/* 头肩剪影 */}
        <path d="M104 318 C 112 246 152 220 200 220 C 248 220 288 246 296 318 Z" fill="#2b241d" />
        <path d="M154 232 Q200 208 246 232 L 252 262 Q200 240 148 262 Z" fill="#352c23" opacity="0.9" />
        <ellipse cx="200" cy="164" rx="47" ry="60" fill="#2b241d" />
        <path d="M154 150 Q200 126 246 150 L 246 172 Q200 150 154 172 Z" fill="#241e18" />
        <circle cx="200" cy="85" r="26" fill="#2b241d" />
        <circle cx="200" cy="85" r="20" fill="none" stroke="#4a3c2c" strokeWidth="1" opacity="0.6" />
        <path d="M200 110 C 192 122 190 136 192 148" stroke="#3d3225" strokeWidth="2" fill="none" opacity="0.5" />

        {/* 抹额 */}
        <path d="M154 150 Q200 128 246 150 L 245 168 Q200 148 155 168 Z" fill={base} stroke={dark} strokeWidth="1.3" />
        {isPearl ? (
          <g fill={accent} stroke={dark} strokeWidth="0.5">
            {[162, 176, 190, 210, 224, 238].map((x, i) => (
              <circle key={x} cx={x} cy={156 - Math.abs(200 - x) * 0.22} r={i === 2 || i === 3 ? 4.6 : 3.2} />
            ))}
            <circle cx="200" cy="147" r="7.2" fill="#f8f1e1" />
            <circle cx="200" cy="147" r="4" fill={base} />
          </g>
        ) : (
          <g>
            <path d="M162 157 Q176 148 190 156 Q184 164 170 164 Z" fill={accent} opacity="0.8" />
            <path d="M238 157 Q224 148 210 156 Q216 164 230 164 Z" fill={accent} opacity="0.8" />
            <circle cx="200" cy="151" r="6.4" fill={accent} />
            <circle cx="200" cy="151" r="2.6" fill={dark} />
            <path d="M200 158 V 182" stroke={accent} strokeWidth="1" opacity="0.7" />
            <circle cx="200" cy="186" r="3" fill={accent} opacity="0.8" />
          </g>
        )}
        <path d="M158 154 Q200 134 242 154" stroke={accent} strokeWidth="1" fill="none" opacity="0.7" />
      </g>
    )
  }

  if (shape === 'furhat') {
    return (
      <g>
        <ellipse cx="200" cy="312" rx="92" ry="10" fill="#3a2f25" opacity="0.08" />
        <path d="M112 196 C 108 118 148 78 200 78 C 252 78 292 118 288 196 L 286 246 C 272 268 248 270 238 246 L 230 202 L 170 202 L 162 246 C 152 270 128 268 114 246 Z" fill={base} stroke={dark} strokeWidth="1.5" />
        <path d="M156 200 C 156 150 174 120 200 120 C 226 120 244 150 244 200 Z" fill={dark} opacity="0.35" />
        <path d="M112 196 C 108 118 148 78 200 78 C 252 78 292 118 288 196" stroke={fur ?? dark} strokeWidth="18" fill="none" strokeLinejoin="round" />
        <path d="M156 200 C 156 150 174 120 200 120 C 226 120 244 150 244 200" stroke={fur ?? dark} strokeWidth="12" fill="none" />
        <path d="M170 202 Q200 214 230 202" stroke={accent} strokeWidth="3" fill="none" opacity="0.75" />
        <path d="M200 208 V 270" stroke={accent} strokeWidth="2" opacity="0.5" />
        <path d="M180 250 Q200 260 220 250" stroke={accent} strokeWidth="1.4" fill="none" opacity="0.5" />
        <g fill={fur ?? dark} opacity="0.45">
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${120 + i * 12} ${190 - (i % 3) * 6} l 6 10`} stroke={fur ?? dark} strokeWidth="1" />
          ))}
        </g>
      </g>
    )
  }

  if (shape === 'hood') {
    return (
      <g>
        <path d="M200 54 C 142 54 104 104 108 176 C 110 218 132 252 162 270 L 238 270 C 268 252 290 218 292 176 C 296 104 258 54 200 54 Z" fill={base} stroke={dark} strokeWidth="1.5" />
        <path d="M200 92 C 168 92 150 122 152 160 C 154 194 174 216 200 222 C 226 216 246 194 248 160 C 250 122 232 92 200 92 Z" fill="#241d18" opacity="0.75" />
        <path d="M200 54 C 142 54 104 104 108 176 C 110 218 132 252 162 270" stroke={fur ?? accent} strokeWidth="14" fill="none" />
        <path d="M200 54 C 258 54 296 104 292 176 C 290 218 268 252 238 270" stroke={fur ?? accent} strokeWidth="14" fill="none" />
        <path d="M162 270 Q200 286 238 270" stroke={fur ?? accent} strokeWidth="10" fill="none" />
        <path d="M152 160 C 154 194 174 216 200 222" stroke={accent} strokeWidth="1.4" fill="none" opacity="0.5" />
        <path d="M200 250 L 200 292" stroke={accent} strokeWidth="2" opacity="0.6" />
        <circle cx="200" cy="298" r="4" fill={accent} />
        <path d="M182 284 L 200 298 L 218 284" stroke={accent} strokeWidth="1.2" fill="none" opacity="0.6" />
      </g>
    )
  }

  if (shape === 'bamboohat') {
    return (
      <g>
        <path d="M58 210 Q200 68 342 210 Q200 250 58 210 Z" fill={base} stroke={dark} strokeWidth="1.6" />
        <ellipse cx="200" cy="210" rx="142" ry="40" fill="none" stroke={dark} strokeWidth="1.2" opacity="0.6" />
        <path d="M200 84 L 78 204 M200 84 L 128 210 M200 84 L 168 214 M200 84 L 232 214 M200 84 L 272 210 M200 84 L 322 204" stroke={dark} strokeWidth="1.1" opacity="0.55" />
        <path d="M200 84 L 200 250" stroke={dark} strokeWidth="1" opacity="0.35" />
        <path d="M58 210 Q200 250 342 210" stroke={accent} strokeWidth="3" fill="none" opacity="0.8" />
        <circle cx="200" cy="80" r="7" fill={accent} />
        <path d="M200 74 V 50" stroke={accent} strokeWidth="2" />
        <path d="M200 50 Q214 58 208 72 Q200 64 200 50 Z" fill={accent} opacity="0.8" />
        <path d="M186 104 Q200 96 214 104" stroke={accent} strokeWidth="1" fill="none" opacity="0.5" />
      </g>
    )
  }

  return null
}

function Accessory({ shape, cfg, uid }: { shape: Shape; cfg: ArtConfig; uid: string }) {
  const [base, dark, accent] = cfg.colors

  if (shape === 'jade') {
    return (
      <g>
        <path d="M160 44 C 180 12 220 12 240 44" stroke="#8c2f27" strokeWidth="3" fill="none" />
        <circle cx="200" cy="44" r="7" fill="#8c2f27" />
        <path d="M200 52 V 96" stroke="#8c2f27" strokeWidth="2" />
        <ellipse cx="200" cy="178" rx="62" ry="82" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="2" />
        <ellipse cx="200" cy="178" rx="52" ry="70" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.55" />
        <path d="M172 130 Q190 160 174 200 M216 122 Q200 168 224 220 M188 116 Q202 150 190 232" stroke={accent} strokeWidth="1.2" fill="none" opacity="0.35" />
        <rect x="188" y="90" width="24" height="12" rx="4" fill={accent} />
        <circle cx="200" cy="258" r="5" fill={accent} />
        <path d="M200 264 V 292" stroke="#8c2f27" strokeWidth="2" />
        <path d="M190 292 L 200 306 L 210 292" stroke="#8c2f27" strokeWidth="2" fill="none" />
        <path d="M196 300 L 200 318 M204 300 L 200 318" stroke="#8c2f27" strokeWidth="1.4" />
      </g>
    )
  }

  if (shape === 'lock') {
    return (
      <g>
        <path d="M200 44 C 168 44 148 68 148 100" stroke="#8c2f27" strokeWidth="2.4" fill="none" />
        <path d="M200 44 C 232 44 252 68 252 100" stroke="#8c2f27" strokeWidth="2.4" fill="none" />
        <circle cx="200" cy="44" r="6" fill="#8c2f27" />
        <path d="M152 128 C 152 104 172 92 200 92 C 228 92 248 104 248 128 L 248 152 C 248 184 228 204 200 204 C 172 204 152 184 152 152 Z" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="2" />
        <path d="M160 130 C 160 112 176 102 200 102 C 224 102 240 112 240 130" stroke={accent} strokeWidth="2" fill="none" opacity="0.75" />
        <path d="M200 104 V 194" stroke={dark} strokeWidth="0.8" opacity="0.35" />
        <path d="M168 144 Q186 136 196 146 Q184 156 168 156 Z" fill={accent} opacity="0.7" />
        <path d="M232 144 Q214 136 204 146 Q216 156 232 156 Z" fill={accent} opacity="0.7" />
        <circle cx="200" cy="158" r="8" fill="none" stroke={accent} strokeWidth="1.4" />
        <circle cx="200" cy="158" r="3" fill={accent} />
        <path d="M200 204 V 238" stroke="#8c2f27" strokeWidth="2" />
        <circle cx="200" cy="242" r="5" fill="#8c2f27" />
        <path d="M194 246 L 200 268 L 206 246 Z" fill="#8c2f27" opacity="0.85" />
      </g>
    )
  }

  if (shape === 'qilin') {
    return (
      <g>
        <path d="M120 270 Q200 290 280 270" stroke={accent} strokeWidth="2" fill="none" opacity="0.5" />
        <ellipse cx="202" cy="212" rx="56" ry="26" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.6" />
        <path d="M244 200 C 258 176 268 150 258 124 C 253 112 242 108 234 118 C 226 128 232 146 244 156" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.4" />
        <circle cx="254" cy="116" r="10" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.2" />
        <path d="M250 106 L 246 92 L 258 102 Z" fill={accent} stroke={dark} strokeWidth="0.8" />
        <circle cx="258" cy="114" r="1.8" fill={dark} />
        <path d="M156 212 C 146 236 142 254 148 270" stroke={dark} strokeWidth="4" fill="none" />
        <path d="M180 228 C 176 246 176 260 180 272" stroke={dark} strokeWidth="4" fill="none" />
        <path d="M226 228 C 232 246 232 260 226 272" stroke={dark} strokeWidth="4" fill="none" />
        <path d="M250 220 C 264 238 272 252 272 268" stroke={dark} strokeWidth="4" fill="none" />
        <path d="M144 210 C 122 196 110 178 112 160 C 114 146 126 142 134 152 C 142 162 138 182 148 194" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.2" />
        <g fill={accent} opacity="0.75">
          {[168, 186, 204, 222].map((x) => (
            <path key={x} d={`M${x} 202 q 8 -6 16 0 q -8 8 -16 0`} />
          ))}
        </g>
        <path d="M200 186 L 200 160" stroke={accent} strokeWidth="2" opacity="0.5" />
        <circle cx="200" cy="154" r="4" fill={accent} />
      </g>
    )
  }

  if (shape === 'beads') {
    const beads = Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2
      return {
        x: 200 + Math.cos(angle) * 64,
        y: 176 + Math.sin(angle) * 74,
        r: i % 3 === 0 ? 6 : 5.2,
      }
    })
    return (
      <g>
        <ellipse cx="200" cy="292" rx="70" ry="9" fill="#3a2f25" opacity="0.06" />
        <path d="M136 176 Q200 84 264 176 Q200 286 136 176" fill="none" stroke="#8c2f27" strokeWidth="1.2" opacity="0.55" />
        {beads.map((b, i) => (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r={b.r} fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1" />
            <circle cx={b.x - 1.6} cy={b.y - 1.8} r={1.4} fill="#fff" opacity="0.35" />
            {i % 3 === 0 ? <circle cx={b.x} cy={b.y} r="1.6" fill={accent} /> : null}
          </g>
        ))}
        <circle cx="200" cy="250" r="7" fill={accent} stroke={dark} strokeWidth="1" />
        <path d="M200 257 V 300" stroke="#8c2f27" strokeWidth="2" />
        <path d="M190 300 Q200 312 210 300" stroke="#8c2f27" strokeWidth="2" fill="none" />
      </g>
    )
  }

  if (shape === 'pouch') {
    return (
      <g>
        <path d="M168 92 Q200 78 232 92" stroke="#8c2f27" strokeWidth="2.4" fill="none" />
        <path d="M160 116 C 160 100 176 92 200 92 C 224 92 240 100 240 116 L 238 140 C 246 176 240 224 200 244 C 160 224 154 176 162 140 Z" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.6" />
        <path d="M160 116 Q200 132 240 116" stroke={accent} strokeWidth="3" fill="none" />
        <path d="M166 124 Q200 142 234 124" stroke={accent} strokeWidth="1" fill="none" opacity="0.5" />
        <path d="M200 92 V 72" stroke="#8c2f27" strokeWidth="2" />
        <path d="M200 72 L 186 56 M200 72 L 214 56" stroke="#8c2f27" strokeWidth="1.4" />
        <g fill={accent} opacity="0.8">
          <ellipse cx="200" cy="176" rx="5" ry="8" />
          <ellipse cx="200" cy="176" rx="8" ry="4" />
          <ellipse cx="200" cy="176" rx="5" ry="8" transform="rotate(45 200 176)" />
          <ellipse cx="200" cy="176" rx="5" ry="8" transform="rotate(-45 200 176)" />
        </g>
        <circle cx="200" cy="176" r="3" fill={dark} />
        <path d="M200 244 V 274" stroke="#8c2f27" strokeWidth="2" />
        <path d="M190 274 L 200 296 L 210 274" stroke="#8c2f27" strokeWidth="2" fill="none" />
      </g>
    )
  }

  if (shape === 'sash') {
    return (
      <g>
        <path d="M142 78 C 180 104 220 104 258 78 L 270 96 C 228 128 172 128 130 96 Z" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.4" />
        <path d="M168 108 C 150 158 144 216 152 278 L 120 268 C 112 208 122 156 140 110 Z" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.2" />
        <path d="M232 108 C 250 158 256 216 248 278 L 280 268 C 288 208 278 156 260 110 Z" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.2" />
        <path d="M152 278 L 120 312 M 152 278 L 136 314 M 152 278 L 164 314" stroke={accent} strokeWidth="2" opacity="0.8" />
        <path d="M248 278 L 280 312 M 248 278 L 264 314 M 248 278 L 236 314" stroke={accent} strokeWidth="2" opacity="0.8" />
        <g stroke={accent} strokeWidth="0.8" fill="none" opacity="0.5">
          <path d="M158 132 Q200 150 242 132" />
          <path d="M154 172 Q200 192 246 172" />
          <path d="M150 212 Q200 232 250 212" />
        </g>
        <path d="M196 96 Q200 84 204 96 L 200 112 Z" fill={accent} />
      </g>
    )
  }

  return null
}

function Footwear({ shape, cfg, uid }: { shape: Shape; cfg: ArtConfig; uid: string }) {
  const [base, dark, accent] = cfg.colors

  if (shape === 'clog') {
    return (
      <g>
        <ellipse cx="200" cy="292" rx="100" ry="10" fill="#3a2f25" opacity="0.07" />
        <g transform="rotate(-6 200 220)">
          <path d="M92 196 C 100 178 128 170 200 170 C 272 170 300 178 308 196 L 300 230 C 286 242 114 242 100 230 Z" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.6" />
          <path d="M110 232 L 110 276 L 136 276 L 138 238 M 290 232 L 290 276 L 264 276 L 262 238" fill={dark} />
          <path d="M150 186 Q200 170 250 186" stroke={accent} strokeWidth="4" fill="none" opacity="0.8" />
          <path d="M160 188 C 176 160 224 160 240 188" stroke={accent} strokeWidth="5" fill="none" opacity="0.75" />
          <path d="M200 172 V 162" stroke={accent} strokeWidth="2" />
          <circle cx="200" cy="158" r="3.4" fill={accent} />
          <path d="M102 230 C 140 242 260 242 298 230" stroke={dark} strokeWidth="1" fill="none" opacity="0.4" />
        </g>
        {[
          [128, 132], [166, 118], [246, 126], [282, 150], [196, 96],
        ].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.4" ry="4" fill="#7f9b93" opacity="0.55" transform={`rotate(18 ${x} ${y})`} />
        ))}
      </g>
    )
  }

  if (shape === 'boot') {
    return (
      <g>
        <ellipse cx="200" cy="300" rx="110" ry="10" fill="#3a2f25" opacity="0.07" />
        {/* 后一只 */}
        <g transform="translate(34 -14) scale(0.9) translate(22 10)" opacity="0.55">
          <path d="M150 120 L 244 120 L 248 232 C 264 248 286 262 294 282 L 108 282 C 116 258 136 244 148 230 Z" fill={dark} stroke={dark} strokeWidth="1.4" />
        </g>
        {/* 前一只 */}
        <path d="M142 96 L 252 96 L 258 218 C 276 236 298 254 306 278 C 308 286 302 292 292 292 L 98 292 C 92 292 88 286 92 278 C 104 254 130 236 144 218 Z" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.8" />
        <path d="M142 96 Q200 82 252 96" stroke={accent} strokeWidth="4" fill="none" />
        <path d="M146 220 C 176 232 224 232 256 218" stroke={accent} strokeWidth="1.4" fill="none" opacity="0.6" />
        <path d="M150 120 C 146 160 144 190 146 216" stroke={dark} strokeWidth="1" fill="none" opacity="0.25" />
        <path d="M248 120 C 252 160 254 190 252 216" stroke={dark} strokeWidth="1" fill="none" opacity="0.2" />
        <path d="M94 284 Q200 306 304 284" stroke="#f6efe0" strokeWidth="10" fill="none" opacity="0.9" />
        <path d="M94 292 Q200 312 304 292" stroke={dark} strokeWidth="1" fill="none" opacity="0.3" />
        <g fill={accent} opacity="0.75">
          <path d="M168 164 q 10 -8 20 0 q -10 8 -20 0" />
          <path d="M212 164 q 10 -8 20 0 q -10 8 -20 0" />
          <path d="M190 192 q 10 -8 20 0 q -10 8 -20 0" />
        </g>
        <path d="M160 126 Q200 114 240 126" stroke={accent} strokeWidth="1.2" fill="none" opacity="0.5" />
      </g>
    )
  }

  return null
}

function Textile({ shape, cfg, uid }: { shape: Shape; cfg: ArtConfig; uid: string }) {
  const [base, dark, accent] = cfg.colors
  const patternFill = `url(#motif-${uid})`

  if (shape === 'bolt') {
    return (
      <g>
        <ellipse cx="200" cy="298" rx="104" ry="10" fill="#3a2f25" opacity="0.07" />
        {/* 垂下的布幅 */}
        <path d="M228 120 C 266 150 300 206 296 288 L 214 288 C 230 220 226 166 204 132 Z" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.5" />
        <path d="M228 120 C 266 150 300 206 296 288 L 214 288 C 230 220 226 166 204 132 Z" fill={patternFill} opacity="0.6" />
        {/* 布卷 */}
        <g transform="rotate(-9 200 200)">
          <rect x="96" y="140" width="220" height="98" rx="12" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.6" />
          <ellipse cx="96" cy="189" rx="20" ry="49" fill={dark} opacity="0.45" />
          <ellipse cx="96" cy="189" rx="13" ry="39" fill={base} />
          <path d="M96 150 C 88 168 88 210 96 228" stroke={dark} strokeWidth="1" fill="none" opacity="0.4" />
          <path d="M110 140 C 104 166 104 212 110 238" stroke={dark} strokeWidth="1" fill="none" opacity="0.3" />
          <rect x="100" y="140" width="216" height="98" fill={patternFill} opacity="0.55" />
          <path d="M120 140 C 160 152 240 152 288 140" stroke="#fff" strokeWidth="4" fill="none" opacity="0.12" />
          <path d="M108 238 C 160 250 260 250 314 238" stroke={accent} strokeWidth="1.4" fill="none" opacity="0.6" />
        </g>
        <path d="M214 288 V 306 M 230 288 V 308 M 246 288 V 306 M 262 288 V 308 M 278 288 V 306" stroke={accent} strokeWidth="1.2" opacity="0.6" />
        <path d="M180 278 Q200 288 220 278" stroke={accent} strokeWidth="2" fill="none" opacity="0.5" />
      </g>
    )
  }

  if (shape === 'pattern') {
    return (
      <g>
        <ellipse cx="200" cy="302" rx="96" ry="9" fill="#3a2f25" opacity="0.06" />
        <path d="M88 64 Q200 52 312 64" stroke="#8a6a44" strokeWidth="5" fill="none" />
        <path d="M96 70 L 96 80 M 304 70 L 304 80" stroke="#8a6a44" strokeWidth="4" />
        <rect x="112" y="82" width="176" height="204" fill={`url(#fabric-${uid})`} stroke={dark} strokeWidth="1.6" />
        <rect x="112" y="82" width="176" height="204" fill={patternFill} opacity="0.85" />
        <rect x="120" y="90" width="160" height="188" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.7" />
        <path d="M112 286 V 302 M 128 286 V 304 M 144 286 V 302 M 160 286 V 304 M 176 286 V 302 M 192 286 V 304 M 208 286 V 302 M 224 286 V 304 M 240 286 V 302 M 256 286 V 304 M 272 286 V 302" stroke={accent} strokeWidth="1.4" opacity="0.7" />
        <circle cx="316" cy="84" r="4" fill={accent} />
        <path d="M316 88 V 112 Q 316 124 304 124" stroke={accent} strokeWidth="1.2" fill="none" opacity="0.6" />
      </g>
    )
  }

  return null
}

export function ClothingArt({ item, className = '' }: { item: ClothingItem; className?: string }) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const cfg = ART[item.id] ?? CATEGORY_FALLBACK[item.category] ?? CATEGORY_FALLBACK['衣裳']
  const [base, dark, accent] = cfg.colors
  const seal = SEAL[item.category] ?? '衣'

  return (
    <svg
      viewBox="0 0 400 340"
      className={`clothing-art ${className}`.trim()}
      role="img"
      aria-label={`${item.name}形制示意图`}
    >
      <defs>
        <radialGradient id={`bg-${uid}`} cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#fbf6ea" />
          <stop offset="62%" stopColor="#f2e8d5" />
          <stop offset="100%" stopColor="#e5d8bd" />
        </radialGradient>
        <linearGradient id={`fabric-${uid}`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={base} />
          <stop offset="58%" stopColor={base} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <pattern id={`weave-${uid}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M0 0 V7" stroke={dark} strokeWidth="0.5" opacity="0.13" />
        </pattern>
        <MotifPattern uid={uid} motif={cfg.motif} cfg={cfg} />
      </defs>

      <rect width="400" height="340" fill={`url(#bg-${uid})`} />
      <rect width="400" height="340" fill={`url(#weave-${uid})`} opacity="0.5" />
      <rect x="9" y="9" width="382" height="322" fill="none" stroke="#a4814d" strokeWidth="0.9" opacity="0.5" />
      <rect x="15" y="15" width="370" height="310" fill="none" stroke="#a4814d" strokeWidth="0.4" opacity="0.35" />
      <path d="M9 34 V 9 H 34 M 366 9 H 391 V 34 M 391 306 V 331 H 366 M 34 331 H 9 V 306" fill="none" stroke="#a4814d" strokeWidth="1.4" opacity="0.6" />

      {['jacket', 'robe', 'vest', 'cloak', 'raincoat'].includes(cfg.shape) ? (
        <Garment shape={cfg.shape} cfg={cfg} uid={uid} />
      ) : null}
      {['headband', 'pearlband', 'furhat', 'hood', 'bamboohat'].includes(cfg.shape) ? (
        <Headwear shape={cfg.shape} cfg={cfg} uid={uid} />
      ) : null}
      {['jade', 'lock', 'qilin', 'beads', 'pouch', 'sash'].includes(cfg.shape) ? (
        <Accessory shape={cfg.shape} cfg={cfg} uid={uid} />
      ) : null}
      {['clog', 'boot'].includes(cfg.shape) ? <Footwear shape={cfg.shape} cfg={cfg} uid={uid} /> : null}
      {['bolt', 'pattern'].includes(cfg.shape) ? <Textile shape={cfg.shape} cfg={cfg} uid={uid} /> : null}

      {/* 小印 */}
      <g transform="translate(350 300)">
        <rect width="24" height="24" rx="2" fill="#9c2b25" opacity="0.92" />
        <rect x="3" y="3" width="18" height="18" fill="none" stroke="#f7efdf" strokeWidth="0.7" opacity="0.7" />
        <text x="12" y="17" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="13" fill="#f7efdf">
          {seal}
        </text>
      </g>
      <text x="30" y="318" fontFamily="Microsoft YaHei, sans-serif" fontSize="10" fill={dark} opacity="0.45" letterSpacing="3">
        依原文描写意绘
      </text>
    </svg>
  )
}
