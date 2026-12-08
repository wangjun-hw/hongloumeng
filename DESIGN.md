---
name: 红楼梦研习馆
description: 一部摊开的九分册案头手册：板色托纸叶，右页边九枚按篇幅裁切的索引签。
colors:
  board-home: "#232326"
  board-chapters: "#efc62e"
  board-characters: "#467239"
  board-garden: "#266b66"
  board-poetry: "#2f5fa8"
  board-history: "#5c3f80"
  board-literature: "#7d4f33"
  board-artifacts: "#8a5f1b"
  board-clothing: "#6f3f56"
  board-film: "#232326"
  ink: "#191919"
  ink-2: "#3a3831"
  ink-3: "#5d594e"
  ink-4: "#7a7568"
  desk: "#e5e6e3"
  leaf: "#faf9f4"
  leaf-raised: "#fffefb"
  leaf-soft: "#f5f2e7"
  leaf-deep: "#ece8da"
  rule: "rgba(25,25,25,.45)"
  rule-soft: "rgba(25,25,25,.2)"
  vermilion: "#c0271c"
typography:
  display:
    fontFamily: "SimSun, 宋体, Songti SC, serif"
    fontSize: "clamp(56px, 6.6vw, 88px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.05em"
  title:
    fontFamily: "SimSun, 宋体, Songti SC, serif"
    fontSize: "clamp(38px, 4.2vw, 52px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0.02em"
  heading:
    fontFamily: "SimHei, 黑体, PingFang SC, sans-serif"
    fontSize: "clamp(24px, 2.6vw, 32px)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "0.06em"
  body:
    fontFamily: "SimSun, 宋体, Songti SC, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: "0.008em"
  label:
    fontFamily: "SimHei, 黑体, PingFang SC, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.3em"
  numeral:
    fontFamily: "Georgia, Times New Roman, serif"
    fontSize: "34px"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.02em"
  note:
    fontFamily: "FangSong, 仿宋, STFangsong, serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  hole: "50%"
spacing:
  hairline: "1px"
  s: "10px"
  m: "20px"
  l: "32px"
  xl: "48px"
  section: "60px 0 68px"
  leaf-pad: "44px 48px 56px"
components:
  masthead:
    backgroundColor: "{colors.board-chapters}"
    textColor: "{colors.ink}"
    padding: "0 40px 0 120px"
    height: "96px"
  tab:
    backgroundColor: "{colors.board-characters}"
    textColor: "{colors.leaf}"
    width: "100px"
  tab-current:
    backgroundColor: "{colors.board-chapters}"
    textColor: "{colors.ink}"
    width: "156px"
  leaf:
    backgroundColor: "{colors.leaf}"
    rounded: "{rounded.none}"
    padding: "{spacing.leaf-pad}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.leaf}"
    rounded: "{rounded.none}"
    padding: "11px 20px"
  button-primary-hover:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.ink}"
  card-window:
    backgroundColor: "{colors.leaf-raised}"
    rounded: "{rounded.none}"
    padding: "20px"
---

## Overview

《红楼梦》研习馆是一本摊开的案头手册，不是九个专题页的集合。每一页都由三件东西构成：一块满版的板色（分册的颜色）、一张压在上面的白纸叶（正文），以及右页边一枚探进版面的索引签（当前分册）。读者先认出「这是一本手册」，再顺着索引签的厚薄决定下一册值不值得翻。

首页是「总目」：编号、刊名、拉丁副题、凡例、四个统计数、九分册总目表。分册页是扉页：编号 01–09、宋体大标题、拉丁副题、分册说明、节标题与正文。影像与人物关系图单独成「墨版」——黑底纸字，像手册里的影写版图版。

## Colors

板色是分册的身份，一册一色：章回铬黄、人物草绿、园青、诗群青、史紫、文赭、器赭黄、服绛、影像墨；总目是墨（盒套的封面）。板色只做框——刊头、装订沟、索引签、分册页码；正文永远落在纸叶（`#faf9f4`）上，所以正文对比度不随分册变化（最低 4.77:1）。

墨分四级：`#191919` 正文、`#3a3831` 次级、`#5d594e` 注记、`#7a7568` 仅用于非文字细节。发丝线用墨 45%（`rgba(25,25,25,.45)`）与 20% 两档，构成全站唯一的分隔方式。

朱红（`#c0271c`）只留给勘误，不许做装饰。这也意味着旧版的朱印被改造成方孔签：一枚双线方框里一个字，不是红印。

## Typography

正文宋体 17px/1.85，栏宽 34em（约 34 个汉字一行），两端对齐、首行缩进两字——这是排版手册的正文，不是网页段落。

标题用宋体：总目标题 `clamp(56px,6.6vw,88px)`，分册大标 `clamp(38px,4.2vw,52px)`，行高 1.04–1.12，字距 0.02–0.05em。黑体只做节标题（24–32px）与所有标签：11px、字距 0.3em，一律不低于 11px。仿宋做图注与脚注（12px）。Georgia 只用于编号、页码、统计数与表格数字。

字体全部取自系统（SimSun / SimHei / FangSong / KaiTi / Georgia），不引外部字体，保证离线。

## Layout

桌面：40px 桌面留白 → 板色 → 三栏 `120px 装订沟 / 1fr 纸叶 / 140px 索引签`。纸叶内缩 44/48/56，内容宽 1120px 封顶。刊头高 96px，粘顶；装订沟固定，两枚打孔随视口固定（像一叠装订好的纸）；索引签粘顶，高度按 9+1 枚签的篇幅权重用 flex-grow 分配。

窄屏（≤1024px）：桌面留白与装订沟撤掉，板色满版；索引签退成刊头下的横条（同样按篇幅分宽，可横向滚动）；纸叶内缩收到 26/20/40 单栏。

## Elevation & Depth

没有投影。全站只有两处「层」的表达：胶版压在装订沟与纸叶的接缝上（38% 白、2px 硬切边阴影、两道打孔），以及索引签当前一枚向左探出 56px。所有卡片都是平涂白窗 + 1px 发丝线，hover 只换边框与底色，不做位移、不做模糊。

## Shapes

圆角为零——只有打孔是圆的（装订孔、索引签的圆形安装位）。这一点由一条 `[class] { border-radius: 0 }` 强制，任何新组件不得例外。图版是矩形白窗，标题下一条发丝线，图注在框内底部。

## Components

**索引签**：`nav.tab-rail` 内 10 枚 `.tab`，每枚一行编号（00–10）与竖排分册名；当前一枚 `width:156px`、左移 56px、底色等于该分册板色、左侧 2px 墨线。移动端转横条，当前签用 3px 墨色下边。

**分册扉页**：`.page-head`，左列 92px Georgia 编号，中列宋体大标 + 拉丁副题（黑体 12px、字距 0.32em）+ 一条元信息行（分册名 · 一句话）+ 说明，右列 PLATE 号。

**卡片**：一律白窗（`#fffefb`、1px `rgba(25,25,25,.2)`、无圆角）；卡内标签 11px 黑体字距 0.24em，标题宋体 19–26px 字距 0.12em。家族色、季节色等旧底色被统一压回纸色。

**墨版**：`.film-cinema`、`.characters-network`、`.home-film` 为黑底（`#232326`）纸字，边界发丝线用纸色 28%。

**按钮**：方框、黑体 12px、字距 0.24em；主按钮墨底纸字，hover 反转。焦点环 2px 墨色、偏移 2px。

## Do's and Don'ts

- 板色只铺在框上；正文永远在纸叶上，不要为了「更有色彩」把正文放到板色上。
- 新页面先问：它属于哪一分册？板色、索引签、编号都从分册模型取，不要手写十六进制。
- 不引入圆角、投影、渐变文字、模糊玻璃。需要「层」时用胶版、打孔、发丝线。
- 标签最小 11px；正文最小 15px；注记 12px。宋体做正文，黑体做标签，仿宋做注，Georgia 只做数字。
- 朱红只做勘误；选中态用墨块或板色，不要用红。
- 索引签不是装饰：每一枚必须能到达对应分册，当前分册必须可辨认。

