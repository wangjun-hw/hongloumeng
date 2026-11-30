import { useMemo, useState } from 'react'
import { ArtifactArt } from '../components/ArtifactArt'
import { ClothingArt } from '../components/ClothingArt'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import { artifacts } from '../data/artifacts'
import { clothingItems } from '../data/clothing'
import type { Artifact, ArtifactCategory } from '../data/types'
import { useDocumentTitle } from '../hooks/useReveal'

const CATEGORIES: ArtifactCategory[] = [
  '茶器',
  '酒器',
  '陈设',
  '文房',
  '西洋器物',
  '灯具',
  '织物陈设',
  '杂项',
]

const FEATURED = ['chengyao-wucai-xiaogaizhong', 'boli-kangping', 'zimingzhong']

const CLOTHING_ART = new Map(clothingItems.map((c) => [c.id, c]))

/** 通灵宝玉、金锁、金麒麟、红麝串四件与服饰卷共用形制图 */
function Artwork({ artifact }: { artifact: Artifact }) {
  const clothing = CLOTHING_ART.get(artifact.id)
  if (clothing) return <ClothingArt item={clothing} />
  return <ArtifactArt artifact={artifact} />
}

export function Artifacts() {
  useDocumentTitle('器皿')
  const [category, setCategory] = useState<'全部' | ArtifactCategory>('全部')
  const [query, setQuery] = useState('')

  const counts = useMemo(
    () =>
      CATEGORIES.map((c) => ({
        category: c,
        count: artifacts.filter((a) => a.category === c).length,
      })).filter((c) => c.count > 0),
    [],
  )

  const maxCount = Math.max(...counts.map((c) => c.count), 1)

  const filtered = useMemo(() => {
    const q = query.trim()
    return artifacts.filter((a) => {
      if (category !== '全部' && a.category !== category) return false
      if (!q) return true
      return (
        a.name.includes(q) ||
        a.material.includes(q) ||
        a.description.includes(q) ||
        (a.detail ?? '').includes(q)
      )
    })
  }, [category, query])

  const featured = artifacts.filter((a) => FEATURED.includes(a.id))

  return (
    <div className="page artifacts-page">
      <PageHeader
        eyebrow="ARTIFACTS · 钟鸣鼎食"
        title="器皿"
        en="ARTIFACTS"
        seal="器"
        index="卷七 · 器"
        desc={
          <p>
            茶器、酒器、陈设、文房、西洋器物——「钟鸣鼎食之家，翰墨诗书之族」的日常，
            由一件件器物托起。此卷收录三十五件，《红楼梦》里确有其名者，逐一考其形制、材质与来历，
            每件配一幅依原文描写意绘的彩色形制图。
          </p>
        }
      />

      <section className="section objects-intro">
        <div className="wrap objects-intro__grid">
          <div>
            <p className="objects-intro__quote">「钟鸣鼎食之家，翰墨诗书之族。」</p>
            <p className="objects-intro__source">—— 冷子兴演说荣国府</p>
            <p className="lead" style={{ marginTop: 24 }}>
              妙玉的一只成窑小盏，分出亲疏贵贱；凤姐的一架玻璃炕屏，照见西洋物的稀罕；
              怡红院的自鸣钟，滴答走着另一个世界的时间。器物在《红楼梦》里从不是背景板——
              它们标记身份、暗示命运，也替人物说出不便明说的话。
            </p>
            <p className="small" style={{ marginTop: 16 }}>
              本卷所记，以原文为本；形制、工艺参以明清传世器物与笔记，原文未详者概称「据原文描写」，
              不作凿空之论。
            </p>
          </div>

          <aside className="objects-intro__side">
            <div className="objects-stats">
              <div>
                <strong>{artifacts.length}</strong>
                <span>件器物</span>
              </div>
              <div>
                <strong>{counts.length}</strong>
                <span>个门类</span>
              </div>
            </div>
            <div className="objects-chart" aria-label="器物门类统计">
              {counts.map((c) => (
                <div className="objects-chart__row" key={c.category}>
                  <span>{c.category}</span>
                  <div className="objects-chart__track">
                    <i style={{ width: `${(c.count / maxCount) * 100}%` }} />
                  </div>
                  <em>{c.count}</em>
                </div>
              ))}
            </div>
            <p className="objects-chart__note">据本站收录统计</p>
          </aside>
        </div>
      </section>

      <section className="section objects-featured">
        <div className="wrap">
          <div className="objects-head">
            <div>
              <p className="eyebrow">SELECTED · 三件</p>
              <h2>名物三题</h2>
            </div>
            <p className="small" style={{ maxWidth: 420 }}>
              一只茶盏、一架屏风、一座自鸣钟，分别通向妙玉、凤姐与怡红院的时间。
            </p>
          </div>
          <div className="featured-objects">
            {featured.map((a, i) => (
              <Reveal key={a.id} delay={(i % 3) as 0 | 1 | 2} as="article">
                <div className="featured-object">
                  <div className="featured-object__art">
                    <Artwork artifact={a} />
                  </div>
                  <p className="featured-object__cat">
                    {a.category} · {a.chapter}
                  </p>
                  <h3>{a.name}</h3>
                  <p className="featured-object__material">{a.material}</p>
                  <p className="featured-object__desc">{a.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section objects-index">
        <div className="wrap">
          <div className="objects-toolbar">
            <div className="objects-toolbar__filters">
              <button
                type="button"
                className={`chip${category === '全部' ? ' is-active' : ''}`}
                onClick={() => setCategory('全部')}
              >
                全部 <span className="objects-count">{artifacts.length}</span>
              </button>
              {counts.map((c) => (
                <button
                  type="button"
                  key={c.category}
                  className={`chip${category === c.category ? ' is-active' : ''}`}
                  onClick={() => setCategory(c.category)}
                >
                  {c.category} <span className="objects-count">{c.count}</span>
                </button>
              ))}
            </div>
            <label className="objects-search">
              <input
                className="input"
                type="search"
                placeholder="搜索器物、材质或情节"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="objects-result">
            <span>
              共 <strong>{filtered.length}</strong> 件
            </span>
            <span className="small">每件附形制图 · 按门类排列</span>
          </div>

          <div className="object-grid-3">
            {filtered.map((a, i) => (
              <Reveal key={a.id} delay={(i % 3) as 0 | 1 | 2} as="article">
                <article className="artifact-card">
                  <div className="artifact-card__art artifact-card__art--illustrated">
                    <Artwork artifact={a} />
                    <span className="artifact-card__cat">{a.category}</span>
                  </div>
                  <div className="artifact-card__body">
                    <div className="artifact-card__top">
                      <span>{a.chapter}</span>
                      <span className="artifact-card__seal">
                        <Seal char="器" size={22} ghost />
                      </span>
                    </div>
                    <h3>{a.name}</h3>
                    <p className="artifact-card__material">{a.material}</p>
                    <p className="artifact-card__desc">{a.description}</p>
                    {a.detail ? (
                      <p className="artifact-card__detail">
                        <span>按</span>
                        {a.detail}
                      </p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? <p className="empty">器库中无此物，请更换辞句再寻。</p> : null}
        </div>
      </section>

      <section className="section objects-note">
        <div className="wrap objects-note__inner">
          <Seal char="考" size={36} ghost />
          <p>
            明清瓷器、漆器、珐琅与西洋钟表，多是曹家这样的织造世家方能接触之物。
            读《红楼梦》的器物，不妨也读一读它背后的贡品、贸易与工艺史——那是一个王朝最精致，
            也最脆弱的部分。
          </p>
        </div>
      </section>
    </div>
  )
}
