---
version: 1
slug: "src-pages-home-tsx"
primary_target: "src/pages/Home.tsx"
related_targets: ["src/pages/Chapters.tsx","src/pages/Characters.tsx","src/pages/Garden.tsx","src/pages/Poetry.tsx","src/pages/History.tsx","src/pages/Literature.tsx","src/pages/Artifacts.tsx","src/pages/Clothing.tsx","src/pages/Film.tsx"]
---

# Surface — 全站视觉重构（九个专题 + 首页）

Mode: Read. The visitor came to understand a book: the reader's question leads, comprehension and wayfinding stay intact. The world owns the frame — masthead, binding gutter, fore-edge tab rail, division openers, plate windows, legend line — and serves the reading column.

## Direction contract

THESIS: 全站是一部摊开的九分册案头手册。九个专题不是九张同尺寸的卡片，而是九枚按篇幅裁切的索引签，从右页边探出来；读者用页边的厚度认识这本书的分量。

OWN-WORLD: 一块满版的板色（章回铬黄、人物草绿、园青、诗群青、史紫、文赭、器氧化橙、服绛、影像墨）托住一张白纸叶；装订边 120px 的沟里有两枚 26px 打孔，一枚乳白胶版（38%）压在沟与叶的接缝上，右缘一道 2px 硬影；发丝线（ink 45%）分栏，11px 黑体标签字距 0.3em，正文宋体 17/1.85、栏宽 34em，Georgia 只用于编号与表格数字。朱红只留给勘误。

STORY: 读者先认出「这是一本手册」，再看懂这一册收什么；索引签的厚薄告诉他下一册值不值得翻。任何一页都能在首页的「总目」里找到对应的分册与页码。

FIRST VIEWPORT: 桌面 40px 桌面白边内整块板色；顶栏 96px——左侧黑体「红楼梦研习馆」+ 拉丁刊名，右侧「第〇一分册 · 章回」；下方 1px 刊头线；左 120px 装订沟与两枚打孔；白纸叶上分册扉页（编号 01、黑体分册名、宋体 52px 标题、拉丁斜体副题、正文、编号表格）；右缘 100px 索引签，当前一枚探进版面 56px；底栏「第 1 页 / NEXT → 下一分册」。

FORM: 决策页选中的对手牌「手册与胶版」（catalogId rw-manual-acetate-tab-board），在本轮权衡中胜过抽中的「铅印校样」；它不在我原列七向中的任一位，是融合后由读者选定的世界。seed: cf02b4dccbd0a386

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints

- 内容与功能一个不动：`Ctrl/⌘+K` 搜索、园图点击与 `#/garden?spot=` 深链接、诗词竖排切换、关系图筛选/缩放/跳转、影像播放控制、全部九个专题与首页。
- 离线：不得引入外部字体、图片、网络请求；字体只用 Windows 自带宋体/黑体/仿宋/楷体与 Georgia。
- 板色随分册切换；正文始终落在白纸叶上（板色只做框），正文对比度不低于 4.5:1。
- 索引签的厚度 = 篇幅比例；当前签探进版面并等于板色；点击切换分册；移动端退化为顶部横条（同样按比例分宽）。
- 胶版只出现在装订边与图版窗，绝不在正文下面；90ms、steps(2) 的两帧步进，不用缓动曲线。
