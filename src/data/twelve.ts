/**
 * 金陵十二钗正册 · 花签与判词
 * 花签据第六十三回「寿怡红群芳开夜宴」，判词据第五回。
 * 未抽到花签者不以花名附会。
 */

export type TwelveBeauty = {
  id: string
  name: string
  emblem: string
  flower?: string
  line: string
  note: string
}

export const twelveBeauties: TwelveBeauty[] = [
  {
    id: 'lin-daiyu',
    name: '林黛玉',
    emblem: '黛',
    flower: '芙蓉',
    line: '堪怜咏絮才',
    note: '绛珠仙草，还泪而来',
  },
  {
    id: 'xue-baochai',
    name: '薛宝钗',
    emblem: '钗',
    flower: '牡丹',
    line: '金簪雪里埋',
    note: '任是无情也动人',
  },
  {
    id: 'jia-yuanchun',
    name: '贾元春',
    emblem: '元',
    line: '二十年来辨是非',
    note: '凤藻宫尚书，贤德妃',
  },
  {
    id: 'jia-tanchun',
    name: '贾探春',
    emblem: '探',
    flower: '杏花',
    line: '才自精明志自高',
    note: '日边红杏倚云栽',
  },
  {
    id: 'shi-xiangyun',
    name: '史湘云',
    emblem: '湘',
    flower: '海棠',
    line: '湘江水逝楚云飞',
    note: '只恐夜深花睡去',
  },
  {
    id: 'miao-yu',
    name: '妙玉',
    emblem: '妙',
    line: '欲洁何曾洁',
    note: '栊翠庵带发修行',
  },
  {
    id: 'jia-yingchun',
    name: '贾迎春',
    emblem: '迎',
    line: '子系中山狼',
    note: '二木头，误嫁孙绍祖',
  },
  {
    id: 'jia-xichun',
    name: '贾惜春',
    emblem: '惜',
    line: '勘破三春景不长',
    note: '独卧青灯古佛旁',
  },
  {
    id: 'wang-xifeng',
    name: '王熙凤',
    emblem: '凤',
    line: '一从二令三人木',
    note: '机关算尽太聪明',
  },
  {
    id: 'qiao-jie',
    name: '巧姐',
    emblem: '巧',
    line: '偶因济刘氏',
    note: '巧得遇恩人',
  },
  {
    id: 'li-wan',
    name: '李纨',
    emblem: '纨',
    flower: '老梅',
    line: '桃李春风结子完',
    note: '竹篱茅舍自甘心',
  },
  {
    id: 'qin-keqing',
    name: '秦可卿',
    emblem: '秦',
    line: '情天情海幻情身',
    note: '画梁春尽落香尘',
  },
]
