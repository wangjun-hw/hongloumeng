import { useMemo, useState } from 'react'
import { ClothingArt } from '../components/ClothingArt'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import { clothingItems } from '../data/clothing'
import type { ClothingCategory } from '../data/types'
import { useDocumentTitle } from '../hooks/useReveal'

const CATEGORIES: ClothingCategory[] = ['衣裳', '首服', '配饰', '足服', '材质', '纹样']

const PALETTE = [
  { name: '大红', hex: '#9d2933', note: '凤姐袄、雀金裘' },
  { name: '石青', hex: '#2f4554', note: '银鼠褂、朝服' },
  { name: '藕合', hex: '#b59aa6', note: '绫袄、家常衣' },
  { name: '蜜合', hex: '#d9c39b', note: '宝钗棉袄' },
  { name: '月白', hex: '#dbe2dc', note: '素净之色' },
  { name: '玫瑰紫', hex: '#7c4b5e', note: '褂、坎肩' },
  { name: '葱绿', hex: '#6f7f4c', note: '裙、比甲' },
  { name: '秋香', hex: '#b7a15a', note: '绫、绸' },
  { name: '茄色', hex: '#5b4b63', note: '哆罗呢' },
  { name: '松花', hex: '#b5bd8f', note: '绫、纱' },
]

const FEATURED = ['quejin-qiu', 'fuya-qiu']

export function Clothing() {
  useDocumentTitle('服饰')
  const [category, setCategory] = useState<'全部' | ClothingCategory>('全部')
  const [query, setQuery] = useState('')

  const counts = useMemo(
    () =>
      CATEGORIES.map((c) => ({
        category: c,
        count: clothingItems.filter((x) => x.category === c).length,
      })).filter((c) => c.count > 0),
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim()
    return clothingItems.filter((x) => {
      if (category !== '全部' && x.category !== category) return false
      if (!q) return true
      return (
        x.name.includes(q) ||
        x.description.includes(q) ||
        x.wornBy.some((n) => n.includes(q)) ||
        (x.detail ?? '').includes(q)
      )
    })
  }, [category, query])

  const featured = clothingItems.filter((x) => FEATURED.includes(x.id))

  return (
    <div className="page clothing-page">
      <PageHeader
        eyebrow="COSTUME · 衣冠与身份"
        title="服饰"
        en="COSTUME"
        seal="衣"
        index="卷八 · 衣"
        desc={
          <p>
            「头上戴着束发嵌宝紫金冠，齐眉勒着二龙抢珠金抹额。」第三回宝玉出场，衣饰先于言语。
            此卷收录三十二项服饰与材质，每项均配一幅依原文描写意绘的形制图，从雀金裘、凫靥裘到缂丝、红麝串，
            看针线与颜色如何写人。
          </p>
        }
      />

      <section className="section objects-intro clothing-intro">
        <div className="wrap objects-intro__grid">
          <div>
            <p className="objects-intro__quote">
              「头上戴着束发嵌宝紫金冠，齐眉勒着二龙抢珠金抹额。」
            </p>
            <p className="objects-intro__source">—— 第三回 林黛玉初进荣国府，宝玉出场</p>
            <p className="lead" style={{ marginTop: 24 }}>
              曹家世代任江宁织造，织机与绣针是曹雪芹最熟悉的器物。他写服饰，从不只是写颜色：
              雀金裘写贾母的偏爱与晴雯的勇，凫靥裘写宝琴的明艳，一条石榴裙写香菱的委屈，
              一串红麝串写元妃的赐予与宝钗的克制。
            </p>
            <p className="small" style={{ marginTop: 16 }}>
              清代服饰满汉并存，书中既有旗装箭袖，也有汉式袄裙。本卷服饰名物以原文为本，
              形制、工艺参以清代织造与传世实物，不确定处概称「据原文描写」。
            </p>
          </div>

          <aside className="objects-intro__side">
            <div className="objects-stats">
              <div>
                <strong>{clothingItems.length}</strong>
                <span>项服饰</span>
              </div>
              <div>
                <strong>{counts.length}</strong>
                <span>个门类</span>
              </div>
            </div>
            <div className="clothing-summary">
              {counts.map((c) => (
                <div className="clothing-summary__row" key={c.category}>
                  <span>{c.category}</span>
                  <em>{c.count}</em>
                </div>
              ))}
            </div>
            <p className="objects-chart__note">据本站收录统计</p>
          </aside>
        </div>
      </section>

      <section className="section clothing-featured">
        <div className="wrap">
          <div className="objects-head">
            <div>
              <p className="eyebrow">SELECTED · 两件</p>
              <h2>一裘一氅</h2>
            </div>
            <p className="small" style={{ maxWidth: 430 }}>
              两件最名贵的冬衣，一件给宝玉，一件给宝琴，都出自贾母的私藏。
            </p>
          </div>

          <div className="clothing-feature-grid">
            {featured.map((item, i) => (
              <Reveal key={item.id} delay={(i % 2) as 0 | 1} as="article">
                <article className="clothing-feature">
                  <div className="clothing-feature__art">
                    <ClothingArt item={item} />
                  </div>
                  <div className="clothing-feature__body">
                    <p className="clothing-feature__meta">
                      {item.category} · {item.chapter}
                    </p>
                    <h3>{item.name}</h3>
                    <p className="clothing-feature__worn">着者 · {item.wornBy.join('、')}</p>
                    <p>{item.description}</p>
                    {item.detail ? <p className="clothing-feature__detail">{item.detail}</p> : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section clothing-palette">
        <div className="wrap">
          <div className="objects-head">
            <div>
              <p className="eyebrow">PALETTE · 色</p>
              <h2>书中的颜色</h2>
            </div>
            <p className="small" style={{ maxWidth: 380 }}>
              大红、石青、藕合、蜜合、月白……色名既是工艺，也是等级与性情。
            </p>
          </div>

          <div className="palette-grid">
            {PALETTE.map((c) => (
              <div className="palette-card" key={c.name}>
                <span className="palette-card__swatch" style={{ background: c.hex }} />
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.note}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="palette-note">色值为示意，非严格复原；用于呈现书中常见的色名与色调。</p>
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
                全部 <span className="objects-count">{clothingItems.length}</span>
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
                placeholder="搜索服饰、材质、人物"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="objects-result">
            <span>
              共 <strong>{filtered.length}</strong> 项
            </span>
            <span className="small">每项附形制图 · 按门类排列</span>
          </div>

          <div className="object-grid-3">
            {filtered.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) as 0 | 1 | 2} as="article">
                <article className="artifact-card clothing-card">
                  <div className="artifact-card__art clothing-card__art">
                    <ClothingArt item={item} />
                    <span className="artifact-card__cat">{item.category}</span>
                  </div>
                  <div className="artifact-card__body">
                    <div className="artifact-card__top">
                      <span>{item.chapter}</span>
                      <span className="artifact-card__seal">
                        <Seal char="衣" size={22} ghost />
                      </span>
                    </div>
                    <h3>{item.name}</h3>
                    <p className="artifact-card__material">
                      {item.wornBy.length > 0 ? `着者 · ${item.wornBy.join('、')}` : '材质 / 工艺'}
                    </p>
                    <p className="artifact-card__desc">{item.description}</p>
                    {item.detail ? (
                      <p className="artifact-card__detail">
                        <span>按</span>
                        {item.detail}
                      </p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? <p className="empty">衣库中无此物，请更换辞句再寻。</p> : null}
        </div>
      </section>

      <section className="section clothing-note">
        <div className="wrap clothing-note__inner">
          <div>
            <p className="eyebrow">TEXTURE · 织造</p>
            <h2>针线里的家世</h2>
          </div>
          <div>
            <p>
              江宁织造局为宫廷采办绸缎、绣品，曹寅时代更是四次接驾的接待者。曹雪芹从小见惯的，
              是缂丝的「通经断纬」、妆花缎的挖梭、孔雀羽拈线的雀金呢。他写服饰时那种不厌其烦的精确，
              正来自一个织造世家的日常。
            </p>
            <p>
              更深的用意在人物：宝钗家常穿「蜜合色棉袄、玫瑰紫二色金银鼠比肩褂」，颜色温厚而有节制；
              凤姐一出场「彩绣辉煌，恍若神妃仙子」，衣饰即是权柄；黛玉的衣色常是素淡的，
              与她寄人篱下的身份相合。服饰是《红楼梦》最贴身的一层叙事。
            </p>
            <div className="clothing-note__tags">
              <span>江宁织造</span>
              <span>缂丝</span>
              <span>妆花</span>
              <span>雀金呢</span>
              <span>满汉交融</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
