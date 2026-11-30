import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArtifactArt } from '../components/ArtifactArt'
import { ClothingArt } from '../components/ClothingArt'
import { HeroScene } from '../components/HeroScene'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import { SectionHead } from '../components/SectionHead'
import {
  IconArrow,
  IconBook,
  IconCompass,
  IconPavilion,
  IconPerson,
  IconPlay,
  IconScroll,
  IconVase,
} from '../components/icons'
import { twelveBeauties } from '../data/twelve'
import { artifacts } from '../data/artifacts'
import { clothingItems } from '../data/clothing'
import { useDocumentTitle } from '../hooks/useReveal'

const PETALS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 9) % 97}%`,
  delay: `${((i * 1.7) % 13).toFixed(1)}s`,
  duration: `${(13 + (i % 5) * 3).toFixed(1)}s`,
  size: `${5 + (i % 4) * 3}px`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (18 + i * 5)}px`,
  opacity: 0.14 + (i % 5) * 0.07,
}))

const GUIDE = [
  {
    to: '/chapters',
    num: '壹',
    title: '章回',
    en: 'CHAPTERS',
    desc: '一百二十回，回回有本末。回目、梗概、名场面，与二十二回重点导读。',
    meta: '120 回',
    Icon: IconBook,
  },
  {
    to: '/characters',
    num: '贰',
    title: '人物',
    en: 'CHARACTERS',
    desc: '五十位人物，正邪两赋。家族谱系、判词花签、关系图谱与结局。',
    meta: '50 位',
    Icon: IconPerson,
  },
  {
    to: '/garden',
    num: '叁',
    title: '大观园',
    en: 'THE GARDEN',
    desc: '二十六处园景，一步一境。可交互园图、院落主人与发生其间的名场面。',
    meta: '26 景',
    Icon: IconPavilion,
  },
  {
    to: '/poetry',
    num: '肆',
    title: '诗词',
    en: 'POETRY',
    desc: '诗谶曲谶，字字有命。葬花吟、红楼梦曲、十二钗判词与逐首赏析。',
    meta: '60+ 首',
    Icon: IconScroll,
  },
  {
    to: '/history',
    num: '伍',
    title: '历史与文学',
    en: 'HISTORY',
    desc: '曹家旧事，红学百年。时代背景、版本源流、曹雪芹生平与艺术手法。',
    meta: '三百年',
    Icon: IconCompass,
  },
  {
    to: '/artifacts',
    num: '陆',
    title: '名物',
    en: 'OBJECTS',
    desc: '钟鸣鼎食之家的器与衣。茶器、酒器、西洋物、雀金裘与缂丝工艺。',
    meta: '50+ 件',
    Icon: IconVase,
  },
]

const GARDEN_SPOTS = [
  {
    name: '潇湘馆',
    en: 'XIAO XIANG',
    owner: '林黛玉',
    plant: '竹',
    quote: '凤尾森森，龙吟细细',
    desc: '一带粉垣，数楹修舍，千百竿翠竹遮映。',
  },
  {
    name: '怡红院',
    en: 'YI HONG',
    owner: '贾宝玉',
    plant: '海棠 · 芭蕉',
    quote: '怡红快绿',
    desc: '院中点衬山石，一边芭蕉，一边西府海棠。',
  },
  {
    name: '蘅芜苑',
    en: 'HENG WU',
    owner: '薛宝钗',
    plant: '香草',
    quote: '蘅芷清芬',
    desc: '一株花木也无，只见许多异草，牵藤引蔓。',
  },
  {
    name: '稻香村',
    en: 'DAO XIANG',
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

export function Home() {
  useDocumentTitle('')

  return (
    <>
      <section className="hero">
        <HeroScene />
        <div className="hero__petals" aria-hidden="true">
          {PETALS.map((p, i) => (
            <span
              key={i}
              className="hero__petal"
              style={
                {
                  '--petal-left': p.left,
                  '--petal-delay': p.delay,
                  '--petal-duration': p.duration,
                  '--petal-size': p.size,
                  '--petal-drift': p.drift,
                  '--petal-opacity': p.opacity,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="hero__texture" aria-hidden="true" />

        <div className="hero__inner wrap-wide">
          <div className="hero__copy">
            <p className="hero__kicker">
              <span>清 · 曹雪芹</span>
              <i />
              <span>一百二十回</span>
              <i />
              <span>甲戌本</span>
            </p>

            <div className="hero__title-row">
              <h1 className="hero__title">红楼梦</h1>
              <div className="hero__title-seal">
                <Seal char="梦" size={56} />
                <span>石头记</span>
              </div>
            </div>

            <p className="hero__sub">满纸荒唐言，一把辛酸泪。</p>
            <p className="hero__desc">
              一部写尽繁华与幻灭的奇书。以章回为径，人物为魂，园林为境，诗词为心，
              重游三百年前那座「天上人间诸景备」的大观园。
            </p>

            <div className="hero__cta">
              <Link to="/chapters" className="btn btn--primary">
                开始研读
                <IconArrow size={18} className="btn__arrow" />
              </Link>
              <Link to="/garden" className="btn btn--ghost-light">
                游大观园
              </Link>
            </div>
          </div>

          <aside className="hero__poem" aria-label="题石头记">
            <p className="hero__poem-title">题石头记</p>
            <div className="hero__poem-lines">
              {['满纸荒唐言', '一把辛酸泪', '都云作者痴', '谁解其中味'].map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <div className="hero__poem-foot">
              <Seal char="曹" size={30} ghost />
              <span>悼红轩主人</span>
            </div>
          </aside>
        </div>

        <div className="hero__foot wrap-wide">
          <ul className="hero__stats">
            {[
              ['120', '回', '章回'],
              ['50', '位', '人物'],
              ['26', '景', '园景'],
              ['60', '+', '诗词'],
            ].map(([n, unit, label]) => (
              <li key={label}>
                <span className="hero__stat-num">{n}</span>
                <span className="hero__stat-unit">{unit}</span>
                <span className="hero__stat-label">{label}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="hero__scroll"
            onClick={() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="向下浏览"
          >
            <span>入梦</span>
            <i />
          </button>

          <p className="hero__edition">
            脂砚斋评
            <br />
            甲戌抄本
          </p>
        </div>
      </section>

      <section className="section home-guide" id="guide">
        <div className="wrap">
          <SectionHead
            num="壹"
            eyebrow="GUIDE · 入门"
            title="六卷导览"
            desc="从回目到名物，六个入口，各自成卷。既可循序研读，也可随兴翻检。"
          />

          <div className="guide-grid">
            {GUIDE.map((g, i) => (
              <Reveal key={g.to} delay={(i % 3) as 0 | 1 | 2} as="article">
                <Link to={g.to} className="guide-card">
                  <span className="guide-card__num" aria-hidden="true">
                    {g.num}
                  </span>
                  <div className="guide-card__top">
                    <span className="guide-card__icon">
                      <g.Icon size={30} />
                    </span>
                    <span className="guide-card__meta">{g.meta}</span>
                  </div>
                  <h3 className="guide-card__title">
                    {g.title}
                    <em>{g.en}</em>
                  </h3>
                  <p className="guide-card__desc">{g.desc}</p>
                  <span className="guide-card__more">
                    展卷
                    <IconArrow size={15} className="btn__arrow" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-beauties">
        <div className="wrap">
          <SectionHead
            num="贰"
            eyebrow="THE TWELVE BEAUTIES · 薄命司"
            title="金陵十二钗"
            desc="「千红一窟，万艳同杯」。十二位女子，十二种命运，皆在太虚幻境的册页里写定。"
            link={{ to: '/characters', label: '人物全谱' }}
          />

          <div className="beauty-grid">
            {twelveBeauties.map((b, i) => (
              <Reveal key={b.id} delay={(i % 4) as 0 | 1 | 2 | 3} as="article">
                <Link to={`/characters/${b.id}`} className="beauty-card">
                  <div className="beauty-card__head">
                    <span className="beauty-card__emblem">{b.emblem}</span>
                    <span className="beauty-card__flower">
                      {b.flower ? `花签 · ${b.flower}` : '正册'}
                    </span>
                  </div>
                  <h3 className="beauty-card__name">{b.name}</h3>
                  <p className="beauty-card__line">{b.line}</p>
                  <p className="beauty-card__note">{b.note}</p>
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="beauty-footnote">
            花签据第六十三回「寿怡红群芳开夜宴」，判词据第五回「游幻境指迷十二钗」。
          </p>
        </div>
      </section>

      <section className="poetry-band">
        <div className="poetry-band__bg" aria-hidden="true">
          <span className="poetry-band__watermark">詩</span>
        </div>
        <div className="wrap poetry-band__inner">
          <div className="poetry-band__copy">
            <p className="eyebrow" style={{ color: 'rgba(240,230,210,.45)' }}>
              POETRY · 诗谶
            </p>
            <h2 className="poetry-band__title">葬花吟</h2>
            <p className="poetry-band__meta">林黛玉 · 第二十七回 · 埋香冢飞燕泣残红</p>
            <p className="poetry-band__desc">
              「尔今死去侬收葬，未卜侬身何日丧？」一首长歌，把花的命运、人的命运与整座园子的命运，
              一并埋进春末的泥土里。诗在《红楼梦》中从不只是点缀，而是命运的草稿。
            </p>
            <Link to="/poetry" className="btn btn--ghost-light">
              展卷读诗
              <IconArrow size={17} className="btn__arrow" />
            </Link>
          </div>

          <div className="poetry-band__verse" aria-label="葬花吟选句">
            <div className="poetry-band__verse-lines">
              {[
                '花谢花飞花满天',
                '红消香断有谁怜',
                '一年三百六十日',
                '风刀霜剑严相逼',
                '侬今葬花人笑痴',
                '他年葬侬知是谁',
              ].map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <Seal char="颦" size={42} className="poetry-band__seal" />
          </div>
        </div>
      </section>

      <section className="section home-garden">
        <div className="wrap">
          <SectionHead
            num="叁"
            eyebrow="THE GARDEN · 天上人间诸景备"
            title="大观园"
            desc="省亲别墅，亦是诸艳的青春王国。二十六处景致，各有主人、各有花木、各有结局。"
            link={{ to: '/garden', label: '展开园图' }}
          />

          <div className="garden-feature">
            <div className="garden-feature__map" aria-hidden="true">
              <GardenSketch />
            </div>
            <div className="garden-feature__spots">
              {GARDEN_SPOTS.map((s, i) => (
                <Reveal key={s.name} delay={(i % 4) as 0 | 1 | 2 | 3} as="article">
                  <Link to="/garden" className="spot-line">
                    <span className="spot-line__index">0{i + 1}</span>
                    <div className="spot-line__body">
                      <h3>
                        {s.name}
                        <em>{s.plant}</em>
                      </h3>
                      <p className="spot-line__quote">「{s.quote}」</p>
                      <p className="spot-line__desc">{s.desc}</p>
                      <span className="spot-line__owner">居 · {s.owner}</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight home-objects">
        <div className="wrap">
          <SectionHead
            num="肆"
            eyebrow="OBJECTS · 钟鸣鼎食"
            title="器与衣"
            desc="一器一物，皆是身份、工艺与时代的注脚。从成窑盖钟到雀金裘，看见一个家族的日常。"
          />

          <div className="object-grid">
            <Reveal as="article">
              <Link to="/artifacts" className="object-card">
                <div className="object-card__copy">
                  <p className="object-card__kicker">ARTIFACTS</p>
                  <h3>器皿</h3>
                  <p>
                    茶器、酒器、陈设、文房与西洋器物。妙玉的绿玉斗、凤姐的玻璃炕屏、怡红院的自鸣钟，
                    每一件都在说话。
                  </p>
                  <ul className="object-card__tags">
                    <li>成窑五彩小盖钟</li>
                    <li>绿玉斗</li>
                    <li>玻璃炕屏</li>
                    <li>自鸣钟</li>
                  </ul>
                  <span className="object-card__more">
                    观器
                    <IconArrow size={15} className="btn__arrow" />
                  </span>
                </div>
                <div className="object-card__art">
                  <ArtifactArt artifact={FEATURED_ARTIFACT} />
                </div>
              </Link>
            </Reveal>

            <Reveal as="article" delay={1}>
              <Link to="/clothing" className="object-card object-card--alt">
                <div className="object-card__copy">
                  <p className="object-card__kicker">COSTUME</p>
                  <h3>服饰</h3>
                  <p>
                    雀金裘、凫靥裘、缂丝、洋缎与红麝串。织造世家的针线与颜色里，
                    藏着满汉交融的服饰史。
                  </p>
                  <ul className="object-card__tags">
                    <li>雀金裘</li>
                    <li>凫靥裘</li>
                    <li>缂丝</li>
                    <li>玉针蓑</li>
                  </ul>
                  <span className="object-card__more">
                    观衣
                    <IconArrow size={15} className="btn__arrow" />
                  </span>
                </div>
                <div className="object-card__art">
                  <ClothingArt item={FEATURED_CLOTHING} />
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="film-band">
        <div className="wrap">
          <div className="film-band__head">
            <div>
              <p className="eyebrow" style={{ color: 'rgba(240,230,210,.42)' }}>
                FILM · 四时动画
              </p>
              <h2>一梦四季</h2>
              <p className="film-band__desc">
                以水墨动画重游园中四时。春葬花，夏扑蝶，秋联诗，冬咏雪——不必远求影像，
                点开即入梦。
              </p>
            </div>
            <Link to="/film" className="film-band__play" aria-label="进入影像馆">
              <IconPlay size={46} />
              <span>观影</span>
            </Link>
          </div>

          <div className="film-strip">
            {SEASONS.map((s) => (
              <Link to="/film" key={s.label} className={`film-cell film-cell--${s.tone}`}>
                <div className="film-cell__scene" aria-hidden="true">
                  <span className="film-cell__sun" />
                  <span className="film-cell__hill film-cell__hill--back" />
                  <span className="film-cell__hill film-cell__hill--front" />
                  <span className="film-cell__branch" />
                </div>
                <div className="film-cell__caption">
                  <span className="film-cell__season">{s.label}</span>
                  <div>
                    <p className="film-cell__sub">{s.sub}</p>
                    <p className="film-cell__line">{s.line}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="film-band__foot">
            <span>动画短片 · 本地渲染 · 无需联网</span>
            <Link to="/film" className="link-underline" style={{ color: 'var(--gold-light)' }}>
              进入影像馆
              <IconArrow size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

/** 手绘感的园图示意（首页导览用，非精确比例） */
function GardenSketch() {
  return (
    <svg viewBox="0 0 760 520" className="garden-sketch" aria-hidden="true">
      <defs>
        <pattern id="gs-hatch" width="7" height="7" patternTransform="rotate(32)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
        </pattern>
      </defs>

      <rect x="20" y="18" width="720" height="484" rx="8" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.45" strokeDasharray="2 5" />

      <path
        d="M96 434 C 150 360 230 332 300 250 C 350 192 318 118 410 88 C 500 58 612 104 650 180 C 690 258 640 326 574 360 C 520 388 468 372 432 410 C 396 448 330 468 264 466"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        opacity="0.11"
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

      {/* 山 */}
      <g opacity="0.28" stroke="currentColor" strokeWidth="1" fill="none">
        <path d="M560 150 l26 -34 l24 30 l20 -22 l28 34" />
        <path d="M576 150 l12 -14 l10 14" opacity="0.6" />
        <path d="M150 380 l30 -38 l26 32 l22 -20 l30 34" />
      </g>

      {/* 竹 */}
      <g opacity="0.4" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        {[0, 8, 16, 24].map((dx, i) => (
          <g key={i}>
            <path d={`M${160 + dx} 300 v-46`} />
            <path d={`M${156 + dx} 276 l8 -6 M${160 + dx} 260 l7 -5`} />
          </g>
        ))}
      </g>

      {/* 水体 */}
      <g opacity="0.35" stroke="currentColor" strokeWidth="0.8" fill="none">
        <path d="M350 250 q18 8 36 0 t36 0 t36 0" />
        <path d="M330 272 q18 8 36 0 t36 0" />
        <path d="M470 330 q18 8 36 0 t36 0" />
      </g>

      {/* 园门 */}
      <g transform="translate(380 468)">
        <path d="M-28 0 h56 v-18 h-56z" fill="currentColor" opacity="0.14" />
        <path d="M-32 0 h64" stroke="currentColor" strokeWidth="2" />
        <path d="M-18 0 v-16 h36 v16" fill="none" stroke="currentColor" strokeWidth="1" />
      </g>

      {/* 景点 */}
      {[
        { x: 170, y: 292, label: '潇湘馆', pos: 'left' },
        { x: 590, y: 300, label: '怡红院', pos: 'right' },
        { x: 560, y: 118, label: '蘅芜苑', pos: 'right' },
        { x: 210, y: 158, label: '稻香村', pos: 'left' },
        { x: 410, y: 88, label: '大观楼', pos: 'top' },
      ].map((p) => (
        <g key={p.label} transform={`translate(${p.x} ${p.y})`}>
          <circle r="9" fill="var(--paper)" stroke="var(--cinnabar)" strokeWidth="1.4" />
          <circle r="3" fill="var(--cinnabar)" />
          <text
            x={p.pos === 'left' ? -18 : p.pos === 'right' ? 18 : 0}
            y={p.pos === 'top' ? -22 : 5}
            textAnchor={p.pos === 'left' ? 'end' : p.pos === 'right' ? 'start' : 'middle'}
            fill="currentColor"
            style={{ fontFamily: 'var(--font-kai)' }}
            fontSize="17"
            letterSpacing="2"
            opacity="0.85"
          >
            {p.label}
          </text>
        </g>
      ))}

      <text x="52" y="66" fill="currentColor" opacity="0.35" style={{ fontFamily: 'var(--font-kai)' }} fontSize="13" letterSpacing="4">
        大觀園圖 · 意繪
      </text>
      <text x="660" y="490" fill="currentColor" opacity="0.3" style={{ fontFamily: 'var(--font-kai)' }} fontSize="12" letterSpacing="2">
        依原文描写意绘
      </text>
    </svg>
  )
}
