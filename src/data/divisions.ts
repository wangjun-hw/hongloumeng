export type Division = {
  id: string
  no: string
  label: string
  latin: string
  to: string
  /** 板色：满版底色 */
  hue: string
  /** 板色上的字色 */
  onHue: string
  /** 索引签高度权重＝篇幅比例 */
  extent: number
  /** 分册页眉的一句话 */
  note: string
}

/** 九分册 + 总目：索引签的厚薄就是篇幅 */
export const DIVISIONS: Division[] = [
  {
    id: 'home',
    no: '00',
    label: '总目',
    latin: 'CONTENTS',
    to: '/',
    hue: '#232326',
    onHue: '#efe9d4',
    extent: 9,
    note: '九分册总目与检字',
  },
  {
    id: 'chapters',
    no: '01',
    label: '章回',
    latin: 'CHAPTERS',
    to: '/chapters',
    hue: '#efc62e',
    onHue: '#191919',
    extent: 38,
    note: '一百二十回，逐回著录',
  },
  {
    id: 'characters',
    no: '02',
    label: '人物',
    latin: 'PERSONS',
    to: '/characters',
    hue: '#467239',
    onHue: '#f7f3e6',
    extent: 20,
    note: '五十人小传、判词与关系',
  },
  {
    id: 'garden',
    no: '03',
    label: '大观园',
    latin: 'THE GARDEN',
    to: '/garden',
    hue: '#266b66',
    onHue: '#f7f3e6',
    extent: 10,
    note: '二十六处景致的园图',
  },
  {
    id: 'poetry',
    no: '04',
    label: '诗词',
    latin: 'POETRY',
    to: '/poetry',
    hue: '#2f5fa8',
    onHue: '#f7f3e6',
    extent: 12,
    note: '六十一首，注与赏析',
  },
  {
    id: 'history',
    no: '05',
    label: '历史',
    latin: 'HISTORY',
    to: '/history',
    hue: '#5c3f80',
    onHue: '#f7f3e6',
    extent: 6,
    note: '大事记、版本与红学',
  },
  {
    id: 'literature',
    no: '06',
    label: '文学',
    latin: 'LETTERS',
    to: '/literature',
    hue: '#7d4f33',
    onHue: '#f7f3e6',
    extent: 6,
    note: '八篇专题、三十二节细读',
  },
  {
    id: 'artifacts',
    no: '07',
    label: '器皿',
    latin: 'OBJECTS',
    to: '/artifacts',
    hue: '#8a5f1b',
    onHue: '#f7f3e6',
    extent: 4,
    note: '三十五件，形制图',
  },
  {
    id: 'clothing',
    no: '08',
    label: '服饰',
    latin: 'COSTUME',
    to: '/clothing',
    hue: '#6f3f56',
    onHue: '#f7f3e6',
    extent: 4,
    note: '三十二项，色名与纹样',
  },
  {
    id: 'film',
    no: '09',
    label: '影像',
    latin: 'FILM',
    to: '/film',
    hue: '#232326',
    onHue: '#efe9d4',
    extent: 3,
    note: '四幕 Canvas 水墨',
  },
]

export const DIVISION_BY_ID: Record<string, Division> = DIVISIONS.reduce(
  (acc, d) => {
    acc[d.id] = d
    return acc
  },
  {} as Record<string, Division>,
)

export function divisionForPath(pathname: string): Division {
  const seg = pathname.split('/').filter(Boolean)[0] ?? ''
  return DIVISION_BY_ID[seg] ?? DIVISION_BY_ID.home
}


