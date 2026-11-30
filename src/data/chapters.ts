import { chaptersA } from './chaptersA'
import { chaptersB } from './chaptersB'
import type { Chapter } from './types'

export const chapters: Chapter[] = [...chaptersA, ...chaptersB].sort((a, b) => a.id - b.id)

export type ChapterPhase = {
  id: string
  name: string
  range: [number, number]
  desc: string
  sequel?: boolean
}

export const CHAPTER_PHASES: ChapterPhase[] = [
  {
    id: 'prologue',
    name: '序幕',
    range: [1, 5],
    desc: '甄士隐梦幻识通灵，贾雨村风尘怀闺秀。冷子兴演说荣国府，黛玉进府，宝玉神游太虚幻境，十二钗命运在册页中写定。',
  },
  {
    id: 'rise',
    name: '省亲',
    range: [6, 18],
    desc: '刘姥姥一进荣国府，宝钗金锁与通灵玉相遇，秦可卿之死与元妃省亲，大观园落成，繁华自此开场。',
  },
  {
    id: 'golden',
    name: '大观园',
    range: [19, 54],
    desc: '诸艳入园，共读西厢，黛玉葬花，宝玉挨打，海棠社与菊花诗，刘姥姥游园，是全书最明亮的黄金时代。',
  },
  {
    id: 'turn',
    name: '转折',
    range: [55, 63],
    desc: '探春理家，抄检前夜，怡红夜宴群芳抽签，贾敬服丹而亡。盛极之中，衰败的裂缝已经显现。',
  },
  {
    id: 'gather',
    name: '余韵',
    range: [64, 73],
    desc: '五美吟，尤氏姐妹的悲剧，桃花行与柳絮词。诗酒仍在，人事已非，晴雯、司棋等丫鬟的命运渐次收束。',
  },
  {
    id: 'raid',
    name: '抄检',
    range: [74, 80],
    desc: '绣春囊事发，抄检大观园，晴雯被逐而死，宝钗搬出，迎春误嫁。前八十回以「冷月葬花魂」的凄清收束。',
  },
  {
    id: 'sequel-a',
    name: '续书 · 衰败',
    range: [81, 98],
    desc: '后四十回前段：宝玉入塾，黛玉病笃焚稿，金玉良缘成婚，黛玉泪尽而亡，贾府风雨飘摇。',
    sequel: true,
  },
  {
    id: 'sequel-b',
    name: '抄家与结局',
    range: [99, 120],
    desc: '贾府查抄，贾母辞世，凤姐病亡，宝玉出家，甄士隐详说太虚情，贾雨村归结红楼梦。',
    sequel: true,
  },
]

export function getChapter(id: number): Chapter | undefined {
  return chapters.find((c) => c.id === id)
}

export function phaseOf(id: number): ChapterPhase {
  return (
    CHAPTER_PHASES.find((p) => id >= p.range[0] && id <= p.range[1]) ?? CHAPTER_PHASES[0]
  )
}

export function toCn(n: number): string {
  const digits = '零一二三四五六七八九'
  if (n <= 0) return '零'
  if (n < 10) return digits[n]
  if (n === 10) return '十'
  if (n < 20) return `十${digits[n % 10]}`
  if (n < 100) {
    const tens = Math.floor(n / 10)
    const rest = n % 10
    return `${digits[tens]}十${rest ? digits[rest] : ''}`
  }
  if (n === 100) return '一百'
  if (n < 110) return `一百零${digits[n - 100]}`
  if (n === 110) return '一百一十'
  if (n < 120) return `一百一十${digits[n % 10]}`
  return '一百二十'
}

export function chapterLabel(n: number): string {
  return `第${toCn(n)}回`
}

export const detailedChapters = chapters.filter((c) => c.detail)
