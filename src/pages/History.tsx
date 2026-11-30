import { useMemo, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import { historyData } from '../data/history'
import { useDocumentTitle } from '../hooks/useReveal'

const ERAS = ['康熙', '雍正', '乾隆', '近代', '当代'] as const
type Era = '全部' | (typeof ERAS)[number]

const LIPING_EDITIONS = ['甲戌本', '己卯本', '庚辰本', '戚序本', '蒙古王府本', '列藏本', '甲辰本']
const CHENG_EDITIONS = ['程甲本', '程乙本']

export function History() {
  useDocumentTitle('历史')
  const [era, setEra] = useState<Era>('全部')

  const events = useMemo(() => {
    if (era === '全部') return historyData.timeline
    return historyData.timeline.filter((e) => e.era === era)
  }, [era])

  const eraCount = (key: (typeof ERAS)[number]) =>
    historyData.timeline.filter((e) => e.era === key).length

  return (
    <div className="page history-page">
      <PageHeader
        eyebrow="HISTORY · 曹家旧事与红学"
        title="历史"
        en="HISTORY"
        seal="史"
        index="卷五 · 史"
        desc={
          <p>
            曹家三代四人任江宁织造近六十年，康熙南巡四次驻跸，盛极而衰；雍正五年抄家，
            曹雪芹由金陵北归，晚年著书西郊。这一卷从时代、家世、版本与红学四个方向，
            看一部书如何从家族旧事中长出来。
          </p>
        }
      />

      <section className="section history-intro">
        <div className="wrap history-intro__grid">
          <div>
            <p className="history-intro__quote">「字字看来皆是血，十年辛苦不寻常。」</p>
            <p className="history-intro__source">—— 甲戌本第一回回前诗</p>
            <p className="lead" style={{ marginTop: 26 }}>
              《红楼梦》不是凭空而生的。它的繁华有曹家织造与接驾的影子，它的败落有抄家与迁徙的寒意。
              作者把真实的家族记忆拆碎、重组，写成贾府；又把个人的痛悔与追问，藏进一块通灵宝玉。
            </p>
          </div>

          <div className="history-intro__side">
            <Seal char="史" size={60} />
            <div className="history-stats">
              {[
                [String(historyData.timeline.length), '大事记'],
                [String(historyData.editions.length), '重要版本'],
                [String(historyData.figures.length), '相关人物'],
                [String(historyData.schools.length), '红学流派'],
              ].map(([n, label]) => (
                <div key={label}>
                  <strong>{n}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section history-timeline" id="timeline">
        <div className="wrap">
          <div className="history-head">
            <div>
              <p className="eyebrow">CHRONOLOGY · 年表</p>
              <h2>从江宁织造到程乙本</h2>
            </div>
            <p className="small" style={{ maxWidth: 420 }}>
              上起康熙二年曹玺任江宁织造，下迄一九八二年人民文学出版社新校注本。
              生卒年有争议者，概用「约」字。
            </p>
          </div>

          <div className="history-toolbar">
            <button
              type="button"
              className={`chip${era === '全部' ? ' is-active' : ''}`}
              onClick={() => setEra('全部')}
            >
              全部 <span className="history-count">{historyData.timeline.length}</span>
            </button>
            {ERAS.map((e) => (
              <button
                type="button"
                key={e}
                className={`chip${era === e ? ' is-active' : ''}`}
                onClick={() => setEra(e)}
              >
                {e} <span className="history-count">{eraCount(e)}</span>
              </button>
            ))}
          </div>

          <div className="timeline">
            {events.map((e, i) => (
              <Reveal key={`${e.year}-${e.title}`} delay={(i % 2) as 0 | 1} as="article">
                <div className="timeline__item">
                  <div className="timeline__year">
                    <strong>{e.year}</strong>
                    <span>{e.era}</span>
                  </div>
                  <div className="timeline__rail">
                    <i />
                  </div>
                  <div className="timeline__body">
                    <h3>{e.title}</h3>
                    <p>{e.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section history-family">
        <div className="wrap">
          <div className="history-head">
            <div>
              <p className="eyebrow">THE CAO FAMILY · 家世</p>
              <h2>曹家世系简图</h2>
            </div>
            <p className="small" style={{ maxWidth: 420 }}>
              曹玺、曹寅、曹颙、曹頫祖孙三代四人相继任江宁织造，曹雪芹为曹寅之孙。
              其父究竟为曹颙抑或曹頫，学界仍有争议。
            </p>
          </div>

          <div className="history-family__layout">
            <div className="family-tree-card">
              <svg viewBox="0 0 720 300" className="family-tree" role="img" aria-label="曹家世系简图">
                <defs>
                  <marker id="ft-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                    <path d="M0 0 L6 3 L0 6 Z" fill="currentColor" opacity="0.4" />
                  </marker>
                </defs>

                <g className="family-tree__lines" stroke="currentColor" fill="none" strokeWidth="1" opacity="0.32">
                  <path d="M 148 96 H 196" markerEnd="url(#ft-arrow)" />
                  <path d="M 308 96 H 352 V 66 H 388" markerEnd="url(#ft-arrow)" />
                  <path d="M 352 96 V 232 H 388" markerEnd="url(#ft-arrow)" />
                  <path d="M 500 66 H 540 V 96 H 572" markerEnd="url(#ft-arrow)" />
                  <path d="M 500 232 H 540 V 96" />
                </g>

                <Node x={26} y={70} name="曹玺" role="江宁织造" />
                <Node x={206} y={70} name="曹寅" role="江宁织造 · 四次接驾" />
                <Node x={388} y={40} name="曹颙" role="江宁织造" />
                <Node x={388} y={206} name="曹頫" role="江宁织造 · 获罪抄家" />
                <Node x={572} y={70} name="曹雪芹" role="《红楼梦》作者" accent />

                <text x="26" y="272" className="family-tree__note">
                  曹寅母孙氏为康熙保母，曹家与皇室关系密切
                </text>
                <text x="694" y="272" textAnchor="end" className="family-tree__note">
                  雍正五年抄家，次年北归
                </text>
              </svg>
            </div>

            <div className="history-family__text">
              <p>
                曹家本为汉军正白旗包衣，因曹玺之妻孙氏做过康熙保母、曹寅少年时为康熙伴读，
                一门深受信任。康熙二年曹玺首任江宁织造，此后曹寅、曹颙、曹頫相继其职，
                前后近六十年。织造一职品级不高，却掌内廷采办、密折奏事，是皇帝在江南的耳目。
              </p>
              <p>
                康熙六次南巡，四次驻跸江宁织造府，曹寅四次接驾，排场浩大，亏空日积。
                康熙五十一年曹寅病故，曹颙、曹頫先后继任，已难填补旧账。雍正即位后整顿财政，
                雍正五年曹頫以「行为不端、织造款项亏空」获罪革职，家产抄没，次年举家北归京师。
              </p>
              <p>
                曹雪芹约生于康熙五十四年，抄家时不过十二三岁。由江南的繁华坠入北京的困顿，
                这种盛衰落差，成为《红楼梦》最深的情感底色。晚年他居西郊，「举家食粥酒常赊」，
                在悼红轩中「披阅十载，增删五次」。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section history-editions">
        <div className="wrap">
          <div className="history-head">
            <div>
              <p className="eyebrow">EDITIONS · 版本</p>
              <h2>脂评抄本与程刻本</h2>
            </div>
            <p className="small" style={{ maxWidth: 440 }}>
              《红楼梦》版本大致分两系：前八十回的脂砚斋评抄本，与百二十回的程伟元、高鹗活字排印本。
              今通行的人民文学出版社本，即以庚辰本为底本、参校诸本，后四十回用程甲本。
            </p>
          </div>

          <div className="edition-branches">
            <div className="edition-branch edition-branch--zhi">
              <p className="edition-branch__label">抄本系统 · 前八十回</p>
              <h3>脂评本</h3>
              <p>
                带有脂砚斋等人批语的早期抄本，多存八十回，保留大量未定稿痕迹与批语线索，
                是研究曹雪芹原意与成书过程的第一手材料。
              </p>
              <div className="edition-branch__chips">
                {LIPING_EDITIONS.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
            </div>

            <div className="edition-branch__join" aria-hidden="true">
              <span>汇</span>
              <i />
              <p>今校本</p>
            </div>

            <div className="edition-branch edition-branch--cheng">
              <p className="edition-branch__label">刻本系统 · 一百二十回</p>
              <h3>程本</h3>
              <p>
                乾隆五十六年程伟元、高鹗以活字排印一百二十回本，次年修订再版。后四十回的作者与来源，
                至今仍是红学的一大公案。
              </p>
              <div className="edition-branch__chips">
                {CHENG_EDITIONS.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="edition-grid">
            {historyData.editions.map((e, i) => (
              <Reveal key={e.name} delay={(i % 3) as 0 | 1 | 2} as="article">
                <div className="edition-card">
                  <div className="edition-card__top">
                    <span className={`edition-card__system${e.system.includes('脂') ? ' is-zhi' : ''}`}>
                      {e.system}
                    </span>
                    <span className="edition-card__year">{e.year}</span>
                  </div>
                  <h3>{e.name}</h3>
                  <p>{e.notes}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section history-figures">
        <div className="wrap">
          <div className="history-head">
            <div>
              <p className="eyebrow">FIGURES · 人物</p>
              <h2>曹家与红学人物</h2>
            </div>
            <p className="small" style={{ maxWidth: 380 }}>
              从织造官员到批书人、整理者，再到现代学者，一部书的命运由许多人共同写成。
            </p>
          </div>

          <div className="figure-grid">
            {historyData.figures.map((f, i) => (
              <Reveal key={f.name} delay={(i % 3) as 0 | 1 | 2} as="article">
                <div className="figure-card">
                  <span className="figure-card__index">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{f.name}</h3>
                  <p className="figure-card__role">{f.role}</p>
                  <p className="figure-card__text">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section history-schools">
        <div className="wrap">
          <div className="history-head">
            <div>
              <p className="eyebrow">REDOLOGY · 红学</p>
              <h2>百年红学诸派</h2>
            </div>
            <p className="small" style={{ maxWidth: 400 }}>
              索隐、考证、文学批评……各家读法不同，却共同把《红楼梦》推成一门显学。
            </p>
          </div>

          <div className="school-grid">
            {historyData.schools.map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) as 0 | 1 | 2} as="article">
                <div className="school-card">
                  <div className="school-card__top">
                    <h3>{s.name}</h3>
                    <span>{s.period}</span>
                  </div>
                  <p>{s.idea}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="history-footnote">
            <Seal char="考" size={34} ghost />
            <p>
              本卷史实以学界通行说法为主，生卒年、曹雪芹之父、后四十回作者等问题尚有争议，
              文中以「一般认为」「学界尚有争议」标注，不作定论。
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function Node({
  x,
  y,
  name,
  role,
  accent = false,
}: {
  x: number
  y: number
  name: string
  role: string
  accent?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y})`} className={`family-tree__node${accent ? ' is-accent' : ''}`}>
      <rect width="122" height="56" rx="2" />
      <text x="61" y="24" textAnchor="middle" className="family-tree__name">
        {name}
      </text>
      <text x="61" y="42" textAnchor="middle" className="family-tree__role">
        {role}
      </text>
    </g>
  )
}
