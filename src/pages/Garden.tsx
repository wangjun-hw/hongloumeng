import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { GardenMap } from '../components/GardenMap'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import { gardenSpots } from '../data/garden'
import type { GardenSpot } from '../data/types'
import { useDocumentTitle } from '../hooks/useReveal'

const TYPE_ORDER: GardenSpot['type'][] = [
  '院落',
  '楼阁',
  '馆轩',
  '亭榭',
  '桥闸',
  '寺庵',
  '田庄',
  '山水',
]

const PHASES = [
  {
    time: '十七 — 十八回',
    title: '省亲',
    text: '为元妃归省，贾府平地起园。正门五间、翠嶂挡景，沁芳桥亭压水而成，一时「烈火烹油，鲜花着锦」。',
  },
  {
    time: '二十三回',
    title: '入住',
    text: '元妃命宝玉与众姊妹入园居住。怡红院、潇湘馆、蘅芜苑、稻香村各归其主，青春的故事自此开场。',
  },
  {
    time: '三十七 — 六十三回',
    title: '极盛',
    text: '海棠社、菊花诗、芦雪庵联句、怡红夜宴。诗酒风流，花团锦簇，是园中最好的日子，也是最后的繁华。',
  },
  {
    time: '七十四回',
    title: '抄检',
    text: '绣春囊事发，王善保家的兴风作浪，抄检大观园。晴雯被逐，司棋、入画获罪，园中人心自此离散。',
  },
  {
    time: '七十八 — 八十回',
    title: '冷落',
    text: '晴雯夭亡，宝钗搬出，迎春出嫁。昔日车马喧阗的园子，渐渐「门可罗雀」，只余风过竹梢。',
  },
]

export function Garden() {
  useDocumentTitle('大观园')
  const [searchParams] = useSearchParams()
  const initialSpot = searchParams.get('spot')
  const [activeId, setActiveId] = useState(
    initialSpot && gardenSpots.some((s) => s.id === initialSpot) ? initialSpot : 'yihongyuan',
  )

  useEffect(() => {
    const spot = searchParams.get('spot')
    if (spot && gardenSpots.some((s) => s.id === spot)) {
      setActiveId(spot)
    }
  }, [searchParams])

  const active = gardenSpots.find((s) => s.id === activeId) ?? gardenSpots[0]
  const activeIndex = gardenSpots.findIndex((s) => s.id === active.id)

  const grouped = useMemo(() => {
    return TYPE_ORDER.map((type) => ({
      type,
      spots: gardenSpots.filter((s) => s.type === type),
    })).filter((g) => g.spots.length > 0)
  }, [])

  const selectFromList = (id: string) => {
    setActiveId(id)
    const el = document.getElementById('garden-map')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const step = (dir: 1 | -1) => {
    const next = (activeIndex + dir + gardenSpots.length) % gardenSpots.length
    setActiveId(gardenSpots[next].id)
  }

  return (
    <div className="page garden-page">
      <PageHeader
        eyebrow="THE GRAND VIEW GARDEN · 园记"
        title="大观园"
        en="GARDEN"
        seal="园"
        index="卷三 · 园"
        desc={
          <p>
            为元妃省亲而建，为诸艳青春而设。「天上人间诸景备，芳园应锡大观名。」
            二十六处景物，四座院落，一脉沁芳溪——这是一座可以走进去的园子。
          </p>
        }
      />

      <section className="section garden-intro">
        <div className="wrap garden-intro__grid">
          <div>
            <p className="garden-intro__quote">
              「衔山抱水建来精，多少工夫筑始成。天上人间诸景备，芳园应锡大观名。」
            </p>
            <p className="garden-intro__source">—— 贾元春《题大观园》</p>
            <p className="lead" style={{ marginTop: 26 }}>
              大观园是《红楼梦》的空间中心。它既是省亲的皇家别墅，也是少男少女的青春王国；
              既是「花柳繁华地，温柔富贵乡」，也是「千红一窟，万艳同杯」的薄命司。
              读懂园中的方位、院落与草木，方能读懂人物为何在此相遇，又为何在此离散。
            </p>
            <p className="small" style={{ marginTop: 18 }}>
              本页园图为示意，方位与比例据第十七回贾政游园、第十八回元妃省亲等回目意绘，
              不作考古复原之据。点击图中任一景点，可展读其沿革、居者与名场面。
            </p>
          </div>

          <div className="garden-intro__side">
            <Seal char="园" size={64} />
            <dl className="garden-facts">
              {[
                ['26', '处景物'],
                ['4', '座院落'],
                ['3', '处水榭亭台'],
                ['2', '座寺庵'],
                ['1', '脉沁芳溪'],
              ].map(([n, label]) => (
                <div key={label} className="garden-facts__item">
                  <dt>{n}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section garden-explorer" id="garden-map">
        <div className="wrap">
          <div className="garden-explorer__head">
            <div>
              <p className="eyebrow">MAP · 园图</p>
              <h2 className="garden-explorer__title">一步一境，二十六景</h2>
            </div>
            <p className="small garden-explorer__hint">点击景点 · 右侧展读其详</p>
          </div>

          <div className="garden-layout">
            <div className="garden-map-wrap">
              <GardenMap spots={gardenSpots} activeId={active.id} onSelect={setActiveId} />
            </div>

            <aside className="spot-detail" aria-live="polite">
              <div className="spot-detail__head">
                <span className="tag tag--red">{active.type}</span>
                {active.chapter ? <span className="spot-detail__chapter">{active.chapter}</span> : null}
              </div>

              <h3 className="spot-detail__name">{active.name}</h3>
              {active.alias && active.alias.length > 0 ? (
                <p className="spot-detail__alias">别名 · {active.alias.join(' / ')}</p>
              ) : null}

              {active.residents.length > 0 ? (
                <p className="spot-detail__residents">
                  <span>居者</span>
                  {active.residents.join('、')}
                </p>
              ) : null}

              <p className="spot-detail__desc">{active.description}</p>

              {active.couplet ? (
                <blockquote className="spot-detail__couplet">
                  <span>匾联</span>
                  {active.couplet}
                </blockquote>
              ) : null}

              <div className="spot-detail__scenes">
                <p className="spot-detail__label">名场面</p>
                <ul>
                  {active.scenes.map((scene, i) => (
                    <li key={scene}>
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                      {scene}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="spot-detail__nav">
                <button type="button" className="spot-detail__arrow" onClick={() => step(-1)} aria-label="上一处">
                  ← 上一处
                </button>
                <span className="spot-detail__count">
                  {activeIndex + 1} / {gardenSpots.length}
                </span>
                <button type="button" className="spot-detail__arrow" onClick={() => step(1)} aria-label="下一处">
                  下一处 →
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section garden-list">
        <div className="wrap">
          <div className="garden-list__head">
            <div>
              <p className="eyebrow">INDEX · 景目</p>
              <h2 className="garden-explorer__title">园中二十六景</h2>
            </div>
            <p className="small" style={{ maxWidth: 360 }}>
              依类型编次。点选景目，可在上方园图中定位并展读。
            </p>
          </div>

          {grouped.map((group) => (
            <div className="garden-group" key={group.type}>
              <div className="garden-group__head">
                <h3>{group.type}</h3>
                <span className="num">{String(group.spots.length).padStart(2, '0')}</span>
                <i />
              </div>
              <div className="garden-group__grid">
                {group.spots.map((spot) => (
                  <button
                    type="button"
                    key={spot.id}
                    className={`garden-tile${spot.id === active.id ? ' is-active' : ''}`}
                    onClick={() => selectFromList(spot.id)}
                  >
                    <div className="garden-tile__top">
                      <span className="garden-tile__name">{spot.name}</span>
                      {spot.alias && spot.alias.length > 0 ? (
                        <span className="garden-tile__alias">{spot.alias[0]}</span>
                      ) : null}
                    </div>
                    {spot.residents.length > 0 ? (
                      <p className="garden-tile__residents">居 · {spot.residents.slice(0, 3).join('、')}</p>
                    ) : (
                      <p className="garden-tile__residents">园中公共景致</p>
                    )}
                    <p className="garden-tile__desc">
                      {spot.description.length > 58 ? `${spot.description.slice(0, 58)}…` : spot.description}
                    </p>
                    <span className="garden-tile__more">在图中定位 →</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section garden-outside">
        <div className="wrap">
          <div className="garden-list__head">
            <div>
              <p className="eyebrow">OUTSIDE · 园外</p>
              <h2 className="garden-explorer__title">府邸与寺观</h2>
            </div>
            <p className="small" style={{ maxWidth: 400 }}>
              大观园之外，荣宁二府与城郊寺观构成另一重空间：一边是礼法与权势，一边是生死与欲望。
            </p>
          </div>

          <div className="outside-grid">
            <article className="outside-card">
              <span className="outside-card__num">01</span>
              <h3>荣国府</h3>
              <p className="outside-card__en">RONG MANSION</p>
              <p>
                坐北朝南，中轴为荣禧堂，悬「荣禧堂」匾，联曰「座上珠玑昭日月，堂前黼黻焕烟霞」。
                贾母院居西，王夫人院、凤姐院各有所属；梨香院后为戏班所居。黛玉初进、刘姥姥一进，
                都从这座府邸的门第与规矩写起。
              </p>
              <ul>
                <li>荣禧堂</li>
                <li>贾母院</li>
                <li>梨香院</li>
                <li>凤姐院</li>
              </ul>
            </article>

            <article className="outside-card">
              <span className="outside-card__num">02</span>
              <h3>宁国府</h3>
              <p className="outside-card__en">NING MANSION</p>
              <p>
                与荣府一墙之隔，却有会芳园、天香楼。秦可卿之死、贾敬服丹、除夕祭宗祠，多在此展开。
                柳湘莲说：「你们东府里除了那两个石头狮子干净，只怕连猫儿狗儿都不干净。」
                一句话写尽宁府的污浊。
              </p>
              <ul>
                <li>会芳园</li>
                <li>天香楼</li>
                <li>宗祠</li>
                <li>玄真观</li>
              </ul>
            </article>

            <article className="outside-card">
              <span className="outside-card__num">03</span>
              <h3>寺观庵堂</h3>
              <p className="outside-card__en">TEMPLES</p>
              <p>
                铁槛寺、馒头庵、水月庵、清虚观，以及园中的栊翠庵。妙玉说：「纵有千年铁门槛，
                终须一个土馒头。」寺观既是祈福与停灵之所，也是权力、情欲与死亡交会的边缘地带。
              </p>
              <ul>
                <li>铁槛寺</li>
                <li>馒头庵</li>
                <li>清虚观</li>
                <li>栊翠庵</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section garden-phases">
        <div className="wrap">
          <div className="garden-list__head">
            <div>
              <p className="eyebrow">FORTUNE · 兴废</p>
              <h2 className="garden-explorer__title">园之五变</h2>
            </div>
            <p className="small" style={{ maxWidth: 380 }}>
              从省亲的烈火烹油，到抄检后的门可罗雀。一座园子的兴衰，就是一部书的缩影。
            </p>
          </div>

          <div className="phase-grid">
            {PHASES.map((phase, i) => (
              <Reveal key={phase.title} delay={(i % 3) as 0 | 1 | 2} as="article">
                <div className="phase-card">
                  <span className="phase-card__num">{String(i + 1).padStart(2, '0')}</span>
                  <p className="phase-card__time">{phase.time}</p>
                  <h3>{phase.title}</h3>
                  <p>{phase.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
