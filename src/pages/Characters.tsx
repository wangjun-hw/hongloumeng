import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CharacterNetwork } from '../components/CharacterNetwork'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import { characters } from '../data/characters'
import { twelveBeauties } from '../data/twelve'
import type { Family } from '../data/types'
import { useDocumentTitle } from '../hooks/useReveal'

type FamilyFilter = '全部' | Family

const FAMILIES: { key: Family; name: string; desc: string }[] = [
  {
    key: '贾',
    name: '贾',
    desc: '宁、荣二府。自宁国公贾演、荣国公贾源开基，至宝玉一辈已历五世，钟鸣鼎食而内囊渐尽。',
  },
  {
    key: '史',
    name: '史',
    desc: '保龄侯尚书令史公之后，一门两侯。史湘云父母早亡，依叔婶而居，豪爽有魏晋之风。',
  },
  {
    key: '王',
    name: '王',
    desc: '都太尉统制县伯王公之后。王夫人、王熙凤姑侄两代主理荣府家务，权势与手腕并重。',
  },
  {
    key: '薛',
    name: '薛',
    desc: '紫薇舍人薛公之后，领内府帑银行商。薛姨妈携子女寄居贾府，金锁与通灵玉遂成「金玉」之说。',
  },
]

const FILTERS: FamilyFilter[] = ['全部', '贾', '史', '王', '薛', '其他']

export function Characters() {
  useDocumentTitle('人物')
  const [family, setFamily] = useState<FamilyFilter>('全部')
  const [query, setQuery] = useState('')
  const [onlyTwelve, setOnlyTwelve] = useState(false)

  const twelveIds = useMemo(() => new Set(twelveBeauties.map((b) => b.id)), [])

  const filtered = useMemo(() => {
    const q = query.trim()
    return characters.filter((c) => {
      if (family !== '全部' && c.family !== family) return false
      if (onlyTwelve && !twelveIds.has(c.id)) return false
      if (!q) return true
      return (
        c.name.includes(q) ||
        c.role.includes(q) ||
        (c.alias ?? []).some((a) => a.includes(q)) ||
        c.traits.some((t) => t.includes(q))
      )
    })
  }, [family, query, onlyTwelve, twelveIds])

  return (
    <div className="page characters-page">
      <PageHeader
        eyebrow="CHARACTERS · 人物谱"
        title="人物"
        en="PERSONAE"
        seal="人"
        index="卷二 · 人"
        desc={
          <p>
            一部《红楼梦》，出场人物数百。此卷选取五十位核心人物：上至贾母、贾政，下至晴雯、刘姥姥；
            有判词花签，有家族谱系，也有各自的爱憎、挣扎与结局。
          </p>
        }
      />

      <section className="section section--tight characters-overview">
        <div className="wrap characters-overview__grid">
          <div>
            <p className="lead">
              「正邪两赋」是曹雪芹看人的眼光：没有纯粹的好人，也没有纯粹的坏人。
              贾宝玉的痴、薛宝钗的冷、王熙凤的辣、林黛玉的尖，都其来有自，也都有其不得已。
            </p>
            <p className="small" style={{ marginTop: 14 }}>
              人物介绍兼顾前八十回与续书，凡涉及后四十回处，均予以注明。
            </p>
            <button
              type="button"
              className="link-underline characters-jump"
              onClick={() =>
                document.getElementById('relation-map')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              展开人物关系总图 →
            </button>
          </div>
          <div className="character-stats">
            {[
              ['50', '位人物'],
              ['12', '正册金钗'],
              ['4', '大家族'],
              ['5', '册页层级'],
            ].map(([n, label]) => (
              <div key={label}>
                <strong>{n}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section characters-network" id="relation-map">
        <div className="wrap">
          <div className="network-head">
            <div>
              <p className="eyebrow">RELATION MAP · 人物总图</p>
              <h2>五十人，一张图</h2>
            </div>
            <p className="network-head__desc">
              以家族为经、以亲缘与情缘为纬展开。悬停高亮一人的全部直接关系，点击节点可展读小传；
              支持按家族筛选、拖动平移与缩放。
            </p>
          </div>
          <CharacterNetwork />
        </div>
      </section>

      <section className="section section--tight characters-twelve">
        <div className="wrap">
          <div className="characters-twelve__head">
            <div>
              <p className="eyebrow">THE TWELVE · 正册</p>
              <h2>金陵十二钗</h2>
            </div>
            <p className="small">点击姓名，直入人物小传</p>
          </div>
          <div className="twelve-ribbon">
            {twelveBeauties.map((b) => (
              <Link to={`/characters/${b.id}`} key={b.id} className="twelve-ribbon__item">
                <span className="twelve-ribbon__seal">{b.emblem}</span>
                <span className="twelve-ribbon__name">{b.name}</span>
                <span className="twelve-ribbon__flower">{b.flower ?? '正册'}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section characters-index">
        <div className="wrap">
          <div className="characters-toolbar">
            <div className="characters-toolbar__filters">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`chip${family === f ? ' is-active' : ''}`}
                  onClick={() => setFamily(f)}
                >
                  {f === '其他' ? '其他' : f === '全部' ? '全部' : `${f}府`}
                  <span className="characters-count">
                    {f === '全部'
                      ? characters.length
                      : characters.filter((c) => c.family === f).length}
                  </span>
                </button>
              ))}
              <button
                type="button"
                className={`chip chip--twelve${onlyTwelve ? ' is-active' : ''}`}
                onClick={() => setOnlyTwelve((v) => !v)}
              >
                只看十二钗
              </button>
            </div>
            <label className="characters-search">
              <input
                className="input"
                type="search"
                placeholder="搜索姓名、身份、别称或性格"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="characters-result">
            <span>
              共 <strong>{filtered.length}</strong> 位
            </span>
            <span className="small">按收录顺序排列</span>
          </div>

          <div className="char-grid">
            {filtered.map((c, i) => (
              <Reveal key={c.id} delay={(i % 4) as 0 | 1 | 2 | 3} as="article">
                <Link to={`/characters/${c.id}`} className={`char-card char-card--${c.family}`}>
                  <span className="char-card__watermark" aria-hidden="true">
                    {c.emblem ?? c.name.slice(0, 1)}
                  </span>
                  <div className="char-card__head">
                    <span className="char-card__emblem">{c.emblem ?? c.name.slice(0, 1)}</span>
                    <span className="char-card__fam">{c.family === '其他' ? '其他' : `${c.family}府`}</span>
                  </div>
                  <h3 className="char-card__name">{c.name}</h3>
                  <p className="char-card__alias">{c.alias && c.alias.length > 0 ? c.alias.join(' · ') : c.role}</p>
                  <p className="char-card__role">{c.role}</p>
                  <ul className="char-card__traits">
                    {c.traits.slice(0, 3).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="char-card__foot">
                    <span>
                      {c.flower ? `花签 · ${c.flower}` : c.rank === '正册' ? '正册' : c.rank === '又副册' ? '又副册' : '人物小传'}
                    </span>
                    <span className="char-card__more">展读 →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? <p className="empty">册中无此人，请更换辞句再寻。</p> : null}
        </div>
      </section>

      <section className="section characters-families">
        <div className="wrap">
          <div className="characters-families__head">
            <div>
              <p className="eyebrow">FOUR HOUSES · 四大家族</p>
              <h2>贾史王薛</h2>
            </div>
            <p className="small" style={{ maxWidth: 380 }}>
              四家联络有亲，一损俱损，一荣俱荣。护官符所谓「东海缺少白玉床，龙王来请金陵王」。
            </p>
          </div>
          <div className="family-grid">
            {FAMILIES.map((f, i) => (
              <Reveal key={f.key} delay={(i % 4) as 0 | 1 | 2 | 3} as="article">
                <div className={`family-card family-card--${f.key}`}>
                  <div className="family-card__top">
                    <span className="family-card__seal">{f.name}</span>
                    <span className="family-card__en">
                      {f.key === '贾' ? 'JIA' : f.key === '史' ? 'SHI' : f.key === '王' ? 'WANG' : 'XUE'}
                    </span>
                  </div>
                  <p>{f.desc}</p>
                  <div className="family-card__people">
                    {characters
                      .filter((c) => c.family === f.key && c.rank === '正册')
                      .slice(0, 4)
                      .map((c) => (
                        <Link key={c.id} to={`/characters/${c.id}`}>
                          {c.name}
                        </Link>
                      ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="characters-families__foot">
            <Seal char="谱" size={38} ghost />
            <p>「贾不假，白玉为堂金作马。」——葫芦庙门子所诵《护官符》</p>
          </div>
        </div>
      </section>
    </div>
  )
}
