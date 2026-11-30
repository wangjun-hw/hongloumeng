/**
 * 红楼梦研习馆 · 数据类型
 * 所有内容均以人民文学出版社通行本（程乙本系统，一百二十回）为参照整理，
 * 仅供学习与欣赏；回目、引文若有异文，以通行本为准。
 */

export type ChapterTag =
  | '序幕'
  | '黛玉进府'
  | '宝钗进府'
  | '太虚幻境'
  | '可卿之死'
  | '元妃省亲'
  | '大观园'
  | '诗社雅集'
  | '葬花'
  | '宝玉挨打'
  | '刘姥姥'
  | '抄检大观园'
  | '晴雯之死'
  | '黛玉之死'
  | '贾府败落'
  | '宝玉出家'
  | '续书'

export interface ChapterScene {
  title: string
  text: string
}

export interface ChapterQuote {
  text: string
  speaker?: string
}

export interface ChapterDetail {
  overview: string
  scenes: ChapterScene[]
  analysis: string
  quotes?: ChapterQuote[]
}

export interface Chapter {
  id: number
  title: string
  summary: string
  people: string[]
  places: string[]
  tags: ChapterTag[]
  famous?: string
  detail?: ChapterDetail
}

export type Family = '贾' | '史' | '王' | '薛' | '其他'

export type TwelveRank = '正册' | '副册' | '又副册' | '不在册'

export interface Relation {
  name: string
  label: string
}

export interface Character {
  id: string
  name: string
  alias?: string[]
  family: Family
  role: string
  intro: string
  traits: string[]
  flower?: string
  emblem?: string
  poem?: string
  events: string[]
  ending: string
  relations: Relation[]
  firstChapter?: number
  rank?: TwelveRank
}

export type PoemGenre = '诗' | '词' | '曲' | '赋' | '诔' | '联' | '判词' | '歌'

export interface Poem {
  id: string
  title: string
  genre: PoemGenre
  author: string
  chapter?: string
  lines: string[]
  note?: string
  appreciation?: string
}

export type GardenType =
  | '院落'
  | '馆轩'
  | '楼阁'
  | '亭榭'
  | '桥闸'
  | '寺庵'
  | '田庄'
  | '山水'
  | '厅堂'

export interface GardenSpot {
  id: string
  name: string
  alias?: string[]
  type: GardenType
  x: number
  y: number
  residents: string[]
  chapter?: string
  description: string
  scenes: string[]
  couplet?: string
}

export interface TimelineEvent {
  year: string
  title: string
  text: string
  era?: string
}

export interface EditionItem {
  name: string
  year: string
  notes: string
  system: string
}

export interface HistoryFigure {
  name: string
  role: string
  text: string
}

export interface HistorySchool {
  name: string
  period: string
  idea: string
}

export interface HistoryData {
  timeline: TimelineEvent[]
  editions: EditionItem[]
  figures: HistoryFigure[]
  schools: HistorySchool[]
}

export interface LiteratureExample {
  quote: string
  note: string
}

export interface LiteratureSection {
  heading: string
  body: string
  examples?: LiteratureExample[]
}

export interface LiteratureArticle {
  id: string
  title: string
  subtitle: string
  intro: string
  sections: LiteratureSection[]
}

export type ArtifactCategory =
  | '茶器'
  | '酒器'
  | '陈设'
  | '文房'
  | '西洋器物'
  | '灯具'
  | '织物陈设'
  | '杂项'

export interface Artifact {
  id: string
  name: string
  category: ArtifactCategory
  material: string
  chapter: string
  description: string
  detail?: string
}

export type ClothingCategory = '衣裳' | '首服' | '配饰' | '足服' | '材质' | '纹样'

export interface ClothingItem {
  id: string
  name: string
  category: ClothingCategory
  wornBy: string[]
  chapter: string
  description: string
  detail?: string
}

export interface VideoScene {
  id: string
  title: string
  subtitle: string
  season: '春' | '夏' | '秋' | '冬'
  lines: string[]
}
