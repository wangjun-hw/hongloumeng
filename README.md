# 红楼梦研习馆

以 React + Vite + TypeScript 构建的《红楼梦》多媒体学习网站。宣纸、墨色、朱印与竖排诗文构成整体视觉；正文与标题使用微软雅黑，印章、水印保留楷体。收录章回、人物、大观园、诗词、历史、文学、器皿、服饰与影像九个专题。

## 预览

![首页](docs/previews/home.png)

![章回](docs/previews/chapters.png)

![人物关系总图](docs/previews/characters-network.png)

![服饰形制图](docs/previews/clothing-feature.png)

![器皿形制图](docs/previews/artifacts-feature.png)

![大观园](docs/previews/garden.png)

![葬花吟](docs/previews/poetry.png)

![四时动画](docs/previews/film.png)


## 快速开始

```bash
cd hongloumeng
npm install
npm run dev       # http://localhost:5188
```

生产构建与本地预览：

```bash
npm run build
npm run preview   # http://localhost:5188
```

## 内容规模

| 专题 | 内容 |
| --- | --- |
| 章回 | 一百二十回全目、逐回梗概、人物与地点索引；四十回附深度导读（场景细读、赏析、原文摘句） |
| 人物 | 五十位人物小传：身份、性格、判词/诗句、生平要事、结局、关系；含金陵十二钗花签与**五十人关系总图**（170 条关系，可筛选、缩放、点击展读） |
| 大观园 | 二十六处景点的可交互园图（院落、楼阁、馆轩、亭榭、桥闸、寺庵、田庄、山水），另附荣宁二府与寺观 |
| 诗词 | 六十一首（篇）：葬花吟、秋窗风雨夕、桃花行、咏白海棠、菊花诗、螃蟹咏、柳絮词、五美吟、红楼梦曲、十二钗判词、好了歌等，含注释与赏析 |
| 历史 | 三十条大事记、十个重要版本、十二位相关人物、七种红学流派，附曹家世系简图 |
| 文学 | 八篇专题、三十二节细读、六十余条原文例证：命名、伏笔、人物、结构、语言、主题、诗词、影响 |
| 器皿 | 三十五件：茶器、酒器、陈设、文房、西洋器物、灯具、织物陈设、杂项，每件配一幅彩色形制图 |
| 服饰 | 三十二项：衣裳、首服、配饰、足服、材质、纹样，每项配一幅彩色形制示意图，另附书中色名与染色示意 |
| 影像 | 四幕 Canvas 水墨动画（春葬花、夏扑蝶、秋联诗、冬咏雪），每幕 18 秒，可播放、切换、重播、全屏 |

所有页面均附图表：全书结构分段图、诗词体裁分布、人物家族统计、器皿门类、服饰门类、历史年表、曹家世系、人物关系图等。

## 技术栈

- React 19 + TypeScript + Vite 7
- 微软雅黑正文与标题；印章、水印、图注保留楷体
- React Router 7（HashRouter，静态托管无需服务端回退）
- d3-force 计算五十人物关系总图的力导向布局
- 原生 CSS（无 UI 框架），CSS 变量管理宣纸、墨、朱砂、旧金四组色系
- 全部插图为内联 SVG；影像为 Canvas 2D 逐帧绘制；服饰与器皿为参数化 SVG 形制图
- 无外部图片、字体、视频与网络请求，可离线运行

## 目录结构

```
hongloumeng/
├─ index.html
├─ public/favicon.svg
├─ src/
│  ├─ main.tsx / App.tsx          路由与入口
│  ├─ components/                页眉页脚、搜索、园图、关系图、四时动画、器物线描
│  ├─ pages/                     首页、章回、人物、园图、诗词、历史、文学、器皿、服饰、影像
│  ├─ data/                      内容数据（TypeScript 常量）
│  ├─ styles/                    分页面样式与设计系统
│  └─ hooks/                     进场动画、滚动、标题等
├─ tools/                        Chrome DevTools Protocol 渲染体检脚本（可选）
└─ dist/                         构建产物
```

## 交互

- `Ctrl / ⌘ + K`：全文搜索（章回、人物、诗词、园景、器物、服饰、文学）
- 园图：点击景点查看详情；支持 `#/garden?spot=hengwuyuan` 形式的深链接
- 诗词：竖排 / 横排切换，长篇可左右拖动或按按钮展卷
- 人物：关系图节点可继续跳转；花签、判词、结局并列呈现
- 影像：可切换四幕、暂停/播放、重播与全屏

## 内容说明

- 回目、原文引文以人民文学出版社通行本（一百二十回）为参照；后四十回在章回与人物页面明确标注「续书」。
- 花签据第六十三回「寿怡红群芳开夜宴」，判词据第五回「游幻境指迷十二钗」；未抽到花签者不以花名附会。
- 大观园图为示意，方位与比例据第十七、十八回等原文描写意绘，不作考古复原依据；正文中已注明。
- 服饰色值为示意，用于呈现书中色名与色调，非严格文物复原。
- 历史部分对生卒年、曹雪芹之父、后四十回作者等学界争议，均以「一般认为」「学界尚有争议」表述。

## 备注

- 若 Windows 下构建时报 `esbuild` 临时文件 `Access is denied`，可将 `TEMP`/`TMP` 指向项目内 `.tmp` 目录后再构建：

  ```powershell
  New-Item -ItemType Directory -Force .tmp | Out-Null
  $env:TEMP=(Resolve-Path .tmp).Path; $env:TMP=$env:TEMP
  npm run build
  ```

- 开发预览端口固定为 `5188`（`strictPort`），如需修改请编辑 `vite.config.ts`。
