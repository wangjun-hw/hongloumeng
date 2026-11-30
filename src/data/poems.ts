import { poemsA } from './poemsA'
import { poemsB } from './poemsB'
import type { Poem, PoemGenre } from './types'

/** 全部诗词：诗、词、诔、联在前，红楼梦曲与判词在后 */
export const poems: Poem[] = [...poemsA, ...poemsB]

export const POEM_GENRES: PoemGenre[] = ['诗', '词', '曲', '判词', '歌', '联', '诔', '赋']

export const GENRE_NOTES: Record<PoemGenre, string> = {
  诗: '海棠、菊花、螃蟹、柳絮，诗社唱和与个人咏怀',
  词: '柳絮词、咏月词，长短句中最见性情',
  曲: '《红楼梦曲》十四支，预言十二钗与贾府命运',
  判词: '太虚幻境薄命司册页，一诗一命',
  歌: '《好了歌》与注，全书色空之旨',
  联: '匾额楹联，园中建筑的点睛之笔',
  诔: '《芙蓉女儿诔》，宝玉悼晴雯的至情之文',
  赋: '赋体铺陈，见大观园之盛',
}

export function getPoem(id: string): Poem | undefined {
  return poems.find((p) => p.id === id)
}

export function poemCountByGenre(): { genre: PoemGenre; count: number }[] {
  return POEM_GENRES.map((genre) => ({
    genre,
    count: poems.filter((p) => p.genre === genre).length,
  })).filter((item) => item.count > 0)
}
