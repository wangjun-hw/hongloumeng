import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArtifactArt } from '../components/ArtifactArt'
import { ClothingArt } from '../components/ClothingArt'
import { Seal } from '../components/Seal'
import { SectionHead } from '../components/SectionHead'
import { IconArrow, IconPlay } from '../components/icons'
import { DIVISIONS } from '../data/divisions'
import { twelveBeauties } from '../data/twelve'
import { artifacts } from '../data/artifacts'
import { clothingItems } from '../data/clothing'
import { useDocumentTitle } from '../hooks/useReveal'

const GUIDE = [
  {
    to: '/chapters',
    title: '章回',
    desc: '一百二十回，回回有本末。回目、梗概、名场面，与二十二回重点导读。',
  },
  {
    to: '/characters',
    title: '人物',
    desc: '五十位人物，正邪两赋。家族谱系、判词花签、关系图谱与结局。',
  },
  {
    to: '/garden',
    title: '大观园',
    desc: '二十六处园景，一步一境。可交互园图、院落主人与发生其间的名场面。',
  },
  {
    to: '/poetry',
    title: '诗词',
    desc: '诗谶曲谶，字字有命。葬花吟、红楼梦曲、十二钗判词与逐首赏析。',
  },
  {
    to: '/history',
    title: '历史与文学',
    desc: '曹家旧事，红学百年。时代背景、版本源流、曹雪芹生平与艺术手法。',
  },
  {
    to: '/artifacts',
    title: '名物',
    desc: '钟鸣鼎食之家的器与衣。茶器、酒器、西洋物、雀金裘与缂丝工艺。',
  },
]

const GARDEN_SPOTS = [
  {
    name: '潇湘馆',
    owner: '林黛玉',
    plant: '竹',
    quote: '凤尾森森，龙吟细细',
    desc: '一带粉垣，数楹修舍，千百竿翠竹遮映。',
  },
  {
    name: '怡红院',
    owner: '贾宝玉',
    plant: '海棠 · 芭蕉',
    quote: '怡红快绿',
    desc: '院中点衬山石，一边芭蕉，一边西府海棠。',
  },
  {
    name: '蘅芜苑',
    owner: '薛宝钗',
    plant: '香草',
    quote: '蘅芷清芬',
    desc: '一株花木也无，只见许多异草，牵藤引蔓。',
  },
  {
    name: '稻香村',
    owner: '李纨',
    plant: '杏花',
    quote: '杏帘在望',
    desc: '黄泥矮墙，茅屋数间，分畦列亩，佳蔬菜花。',
  },
]

const FEATURED_ARTIFACT = artifacts.find((a) => a.id === 'ruyao-huanang') ?? artifacts[0]
const FEATURED_CLOTHING = clothingItems.find((c) => c.id === 'quejin-qiu') ?? clothingItems[0]

const SEASONS = [
  { label: '春', sub: '葬花', line: '花谢花飞花满天', tone: 'spring' },
  { label: '夏', sub: '扑蝶', line: '滴翠亭杨妃戏彩蝶', tone: 'summer' },
  { label: '秋', sub: '联诗', line: '寒塘渡鹤影，冷月葬花魂', tone: 'autumn' },
  { label: '冬', sub: '咏雪', line: '琉璃世界白雪红梅', tone: 'winter' },
]

const STATS: [string, string, string][] = [
  ['120', '回', '章回'],
  ['50', '位', '人物'],
  ['26', '景', '园景'],
  ['61', '首', '诗词'],
]

export function Home() {
  useDocumentTitle('')

  return (
    <>
      {/* 总目：手册的扉页 */}
      <section className="home-front">
        <div className="home-front__grid">
          <div className="home-front__lead">
            <h1 className="home-front__title">
              红楼梦<span>研习馆</span>
            </h1>

            <p className="home-front__latin">
              One hundred and twenty chapters, fifty persons, twenty-six gardens, sixty-one poems —
              a reference manual to the Dream of the Red Chamber.
            </p>

            <div className="home-front__rule" aria-hidden="true" />

            <p className="home-front__note">
              本馆以人民文学出版社通行本一百二十回为据，按九个分册编次：章回、人物、大观园、诗词、
              历史、文学、器皿、服饰、影像。每册自成体例，卷首列分册说明，卷末附核校记；
              回目与引文若有异文，以通行本为准，后四十回别标「续书」。
            </p>

            <div className="home-front__cta">
              <Link to="/chapters" className="btn btn--primary">
                从第一分册读起
                <IconArrow size={16} className="btn__arrow" />
              </Link>
              <Link to="/garden" className="btn">
                展开园图
              </Link>
            </div>

            <ul className="home-front__stats">
              {STATS.map(([n, unit, label]) => (
                <li key={label}>
                  <span className="home-front__stat-num">{n}</span>
                  <span className="home-front__stat-unit">{unit}</span>
                  <span className="home-front__stat-label">{label}</span>
                </li>
              ))}
            </ul>

            <p className="home-front__edition">CONTENTS · 总目 · 第一版 · 一九八七</p>
          </div>

          <aside className="home-front__aside">
            <div className="findcard">
              <p className="findcard__label">检字 · INDEX</p>
              <p className="findcard__hint">输入人名、回目或诗句，全书检索。</p>
              <p className="findcard__key">
                <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd>
              </p>
            </div>

            <div className="home-front__plate">
              <Seal char="梦" size={88} />
              <p className="home-front__plate-no">PLATE 00 · 总目</p>
              <p className="home-front__plate-cap">满纸荒唐言，一把辛酸泪。</p>
            </div>
          </aside>
        </div>
      </section>

      {/* 九分册：总目表，索引签的厚薄就是篇幅 */}
      <section className="section home-contents" id="contents">
        <SectionHead
          num="总目"
          eyebrow="CONTENTS · 九分册"
          title="按篇幅裁切的九枚索引签"
          desc="索引签的厚薄就是每一册的分量：章回最厚，影像最薄。点一册，探进版面。"
          link={{ to: '/chapters', label: '从第一册开始' }}
        />

        <ol className="contents-table">
          {DIVISIONS.filter((d) => d.id !== 'home').map((d) => (
            <li key={d.id} className="contents-row">
              <Link
                to={d.to}
                className="contents-row__link"
                style={{ '--row-hue': d.hue } as CSSProperties}
              >
                <span className="contents-row__no">{d.no}</span>
                <span className="contents-row__label">
                  {d.label}
                  <em>{d.latin}</em>
                </span>
                <span className="contents-row__desc">
                  {GUIDE.find((g) => g.to === d.to)?.desc ?? d.note}
                </span>
                <span className="contents-row__extent" aria-hidden="true">
                  <i style={{ width: `${Math.round((d.extent / 38) * 100)}%` }} />
                </span>
                <span className="contents-row__go" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* 人物：名册 */}
      <section className="section home-persons">
        <SectionHead
          num="贰"
          eyebrow="PERSONS · 薄命司"
          title="金陵十二钗"
          desc="「千红一窟，万艳同杯」。十二位女子，十二种命运，皆在太虚幻境的册页里写定。"
          link={{ to: '/characters', label: '人物全谱' }}
        />

        <div className="roster">
          {twelveBeauties.map((b, i) => (
            <Link to={`/characters/${b.id}`} className="roster-row" key={b.id}>
              <span className="roster-row__no">{String(i + 1).padStart(2, '0')}</span>
              <span className="roster-row__name">{b.name}</span>
              <span className="roster-row__flower">{b.flower ? `花签 · ${b.flower}` : '正册'}</span>
              <span className="roster-row__line">{b.line}</span>
              <span className="roster-row__note">{b.note}</span>
            </Link>
          ))}
        </div>

        <p className="footnote">
          花签据第六十三回「寿怡红群芳开夜宴」，判词据第五回「游幻境指迷十二钗」。
        </p>
      </section>

      {/* 诗词：抽出一叶，单独成版 */}
      <section className="home-verse">
        <div className="home-verse__leaf">
          <h2 className="home-verse__title">葬花吟</h2>
          <p className="home-verse__meta">林黛玉 · 第二十七回 · 埋香冢飞燕泣残红</p>
          <p className="home-verse__label">POETRY · 诗谶 · 第四分册</p>
          <p className="home-verse__desc">
            「尔今死去侬收葬，未卜侬身何日丧？」一首长歌，把花的命运、人的命运与整座园子的命运，
            一并埋进春末的泥土里。
          </p>
          <Link to="/poetry" className="btn">
            展卷读诗
            <IconArrow size={16} className="btn__arrow" />
          </Link>
        </div>

        <div className="home-verse__lines" aria-label="葬花吟选句">
          {['花谢花飞花满天', '红消香断有谁怜', '一年三百六十日', '风刀霜剑严相逼'].map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </section>

      {/* 园：图版 + 景点条 */}
      <section className="section home-garden">
        <SectionHead
          num="叁"
          eyebrow="THE GARDEN · 天上人间诸景备"
          title="大观园"
          desc="省亲别墅，亦是诸艳的青春王国。二十六处景致，各有主人、各有花木、各有结局。"
          link={{ to: '/garden', label: '展开园图' }}
        />

        <div className="garden-feature">
          <figure className="plate-window">
            <GardenSketch />
            <figcaption>图版 03 · 大观园示意，依第十七、十八回原文意绘</figcaption>
          </figure>
          <div className="garden-feature__spots">
            {GARDEN_SPOTS.map((s) => (
              <Link to="/garden" className="spot-line" key={s.name}>
                <span className="spot-line__body">
                  <span className="spot-line__head">
                    <h3>{s.name}</h3>
                    <span className="spot-line__plant">{s.plant}</span>
                  </span>
                  <span className="spot-line__quote">「{s.quote}」</span>
                  <span className="spot-line__desc">{s.desc}</span>
                  <span className="spot-line__owner">居 · {s.owner}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 器与衣：两幅图版 */}
      <section className="section section--tight home-objects">
        <SectionHead
          num="肆"
          eyebrow="OBJECTS · 钟鸣鼎食"
          title="器与衣"
          desc="一器一物，皆是身份、工艺与时代的注脚。从成窑盖钟到雀金裘，看见一个家族的日常。"
        />

        <div className="plates">
          <Link to="/artifacts" className="plate-card">
            <figure className="plate-window">
              <ArtifactArt artifact={FEATURED_ARTIFACT} />
              <figcaption>图版 07 · {FEATURED_ARTIFACT.name}</figcaption>
            </figure>
            <div className="plate-card__body">
              <p className="plate-card__label">ARTIFACTS · 器皿</p>
              <h3>器皿</h3>
              <p>
                茶器、酒器、陈设、文房与西洋器物。妙玉的绿玉斗、凤姐的玻璃炕屏、怡红院的自鸣钟，
                每一件都在说话。
              </p>
              <span className="plate-card__more">
                观器 <IconArrow size={15} className="btn__arrow" />
              </span>
            </div>
          </Link>

          <Link to="/clothing" className="plate-card">
            <figure className="plate-window">
              <ClothingArt item={FEATURED_CLOTHING} />
              <figcaption>图版 08 · {FEATURED_CLOTHING.name}</figcaption>
            </figure>
            <div className="plate-card__body">
              <p className="plate-card__label">COSTUME · 服饰</p>
              <h3>服饰</h3>
              <p>
                雀金裘、凫靥裘、缂丝、洋缎与红麝串。织造世家的针线与颜色里，藏着满汉交融的服饰史。
              </p>
              <span className="plate-card__more">
                观衣 <IconArrow size={15} className="btn__arrow" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 影像：墨版 */}
      <section className="home-film">
        <div className="home-film__head">
          <div>
            <h2>一梦四季</h2>
            <p className="home-film__label">FILM · 四时动画 · 第九分册</p>
            <p className="home-film__desc">
              以水墨动画重游园中四时。春葬花，夏扑蝶，秋联诗，冬咏雪——不必远求影像，点开即入梦。
            </p>
          </div>
          <Link to="/film" className="home-film__play" aria-label="进入影像馆">
            <IconPlay size={40} />
            <span>观影</span>
          </Link>
        </div>

        <div className="film-strip">
          {SEASONS.map((s) => (
            <Link to="/film" key={s.label} className={`film-cell film-cell--${s.tone}`}>
              <span className="film-cell__season">{s.label}</span>
              <span className="film-cell__sub">{s.sub}</span>
              <span className="film-cell__line">{s.line}</span>
            </Link>
          ))}
        </div>

        <p className="home-film__foot">动画短片 · 本地渲染 · 无需联网</p>
      </section>
    </>
  )
}

/** 手绘感的园图示意（首页导览用，非精确比例） */
function GardenSketch() {
  return (
    <svg viewBox="0 0 760 520" className="garden-sketch" aria-hidden="true">
      <rect
        x="20"
        y="18"
        width="720"
        height="484"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
        strokeDasharray="2 5"
      />

      <path
        d="M96 434 C 150 360 230 332 300 250 C 350 192 318 118 410 88 C 500 58 612 104 650 180 C 690 258 640 326 574 360 C 520 388 468 372 432 410 C 396 448 330 468 264 466"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        opacity="0.1"
        strokeLinecap="round"
      />
      <path
        d="M96 434 C 150 360 230 332 300 250 C 350 192 318 118 410 88 C 500 58 612 104 650 180 C 690 258 640 326 574 360 C 520 388 468 372 432 410 C 396 448 330 468 264 466"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
        strokeDasharray="6 4"
      />

      <g opacity="0.3" stroke="currentColor" strokeWidth="1" fill="none">
        <path d="M560 150 l26 -34 l24 30 l20 -22 l28 34" />
        <path d="M576 150 l12 -14 l10 14" opacity="0.6" />
        <path d="M150 380 l30 -38 l26 32 l22 -20 l30 34" />
      </g>

      <g opacity="0.42" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        {[0, 8, 16, 24].map((dx, i) => (
          <g key={i}>
            <path d={`M${160 + dx} 300 v-46`} />
            <path d={`M${156 + dx} 276 l8 -6 M${160 + dx} 260 l7 -5`} />
          </g>
        ))}
      </g>

      <g opacity="0.38" stroke="currentColor" strokeWidth="0.8" fill="none">
        <path d="M350 250 q18 8 36 0 t36 0 t36 0" />
        <path d="M330 272 q18 8 36 0 t36 0" />
        <path d="M470 330 q18 8 36 0 t36 0" />
      </g>

      <g transform="translate(380 468)">
        <path d="M-28 0 h56 v-18 h-56z" fill="currentColor" opacity="0.12" />
        <path d="M-32 0 h64" stroke="currentColor" strokeWidth="2" />
        <path d="M-18 0 v-16 h36 v16" fill="none" stroke="currentColor" strokeWidth="1" />
      </g>

      {[
        { x: 170, y: 292, label: '潇湘馆', pos: 'left' },
        { x: 590, y: 300, label: '怡红院', pos: 'right' },
        { x: 560, y: 118, label: '蘅芜苑', pos: 'right' },
        { x: 210, y: 158, label: '稻香村', pos: 'left' },
        { x: 410, y: 88, label: '大观楼', pos: 'top' },
      ].map((p) => (
        <g key={p.label} transform={`translate(${p.x} ${p.y})`}>
          <circle r="7" fill="var(--leaf)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle r="2.2" fill="var(--ink)" />
          <text
            x={p.pos === 'left' ? -16 : p.pos === 'right' ? 16 : 0}
            y={p.pos === 'top' ? -20 : 5}
            textAnchor={p.pos === 'left' ? 'end' : p.pos === 'right' ? 'start' : 'middle'}
            fill="currentColor"
            style={{ fontFamily: 'var(--font-hei)' }}
            fontSize="15"
            letterSpacing="2"
            opacity="0.9"
          >
            {p.label}
          </text>
        </g>
      ))}

      <text
        x="52"
        y="66"
        fill="currentColor"
        opacity="0.5"
        style={{ fontFamily: 'var(--font-num)' }}
        fontSize="12"
        letterSpacing="3"
      >
        FIG. 03 — THE GARDEN
      </text>
    </svg>
  )
}
