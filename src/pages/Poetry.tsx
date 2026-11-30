import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import { getPoem, poems, POEM_GENRES } from '../data/poems'
import type { PoemGenre } from '../data/types'
import { useDocumentTitle } from '../hooks/useReveal'

type Filter = '全部' | PoemGenre

const FEATURED = ['zanghua-yin', 'wang-ninmei', 'qiu-chuang-feng-yu-xi', 'feiniao-ge-toulin']
  .map((id) => getPoem(id))
  .filter(Boolean)

export function Poetry() {
  useDocumentTitle('诗词')
  const [filter, setFilter] = useState<Filter>('全部')
  const [query, setQuery] = useState('')

  const genreCounts = useMemo(
    () =>
      POEM_GENRES.map((genre) => ({
        genre,
        count: poems.filter((p) => p.genre === genre).length,
      })).filter((g) => g.count > 0),
    [],
  )

  const maxCount = Math.max(...genreCounts.map((g) => g.count), 1)

  const filtered = useMemo(() => {
    const q = query.trim()
    return poems.filter((p) => {
      if (filter !== '全部' && p.genre !== filter) return false
      if (!q) return true
      return (
        p.title.includes(q) ||
        p.author.includes(q) ||
        p.lines.join('').includes(q)
      )
    })
  }, [filter, query])

  return (
    <div className="page poetry-page">
      <PageHeader
        eyebrow="POETRY · 诗谶"
        title="诗词"
        en="POETRY"
        seal="诗"
        index="卷四 · 诗"
        desc={
          <p>
            《红楼梦》中的诗，从不是闲笔。判词预告命运，花签暗藏结局，诗社唱和照见性情。
            这一卷收录六十余首（篇）诗词曲赋，配以背景与赏析，可竖排展卷，亦可横排细读。
          </p>
        }
      />

      <section className="section poem-intro">
        <div className="wrap poem-intro__grid">
          <div className="poem-intro__statement">
            <span className="poem-intro__mark">「</span>
            <p>诗是命运的草稿，<br />花是女儿的谶语。</p>
            <span className="poem-intro__seal">
              <Seal char="诗" size={40} ghost />
            </span>
          </div>

          <div className="poem-intro__body">
            <p className="lead">
              第五回太虚幻境中，宝玉翻开册页，先看到的是画与判词；群芳夜宴上，每人抽一支花签，
              签上又是一句诗。诗的次序，就是命运的次序。
            </p>
            <p className="small" style={{ marginTop: 16 }}>
              本站所收，以人民文学出版社通行本为参照。组诗如《咏白海棠》《菊花诗》《柳絮词》分别列出；
              《葬花吟》《秋窗风雨夕》《桃花行》等长篇收录全文，可左右拖动展卷。
            </p>

            <div className="poem-stats">
              <div>
                <strong>{poems.length}</strong>
                <span>首 · 篇</span>
              </div>
              <div>
                <strong>{genreCounts.length}</strong>
                <span>种体裁</span>
              </div>
              <div>
                <strong>13</strong>
                <span>支判词</span>
              </div>
              <div>
                <strong>14</strong>
                <span>支红楼梦曲</span>
              </div>
            </div>
          </div>

          <aside className="poem-intro__chart" aria-label="本站收录诗词体裁统计">
            <p className="poem-intro__chart-title">体裁分布</p>
            {genreCounts.map((g) => (
              <div className="poem-chart__row" key={g.genre}>
                <span className="poem-chart__label">{g.genre}</span>
                <div className="poem-chart__track">
                  <i style={{ width: `${(g.count / maxCount) * 100}%` }} />
                </div>
                <span className="poem-chart__count">{g.count}</span>
              </div>
            ))}
            <p className="poem-chart__note">据本站收录统计</p>
          </aside>
        </div>
      </section>

      <section className="section section--tight poem-featured">
        <div className="wrap">
          <div className="poem-featured__head">
            <div>
              <p className="eyebrow">SELECTED · 名篇</p>
              <h2>四篇必读</h2>
            </div>
            <p className="small">从长歌到短曲，见《红楼梦》诗词的四种写法。</p>
          </div>
          <div className="poem-featured__grid">
            {FEATURED.map((poem, i) =>
              poem ? (
                <Reveal key={poem.id} delay={(i % 4) as 0 | 1 | 2 | 3} as="article">
                  <Link to={`/poetry/${poem.id}`} className="featured-poem">
                    <span className="featured-poem__num">0{i + 1}</span>
                    <p className="featured-poem__genre">
                      {poem.genre} · {poem.chapter ?? ''}
                    </p>
                    <h3>{poem.title}</h3>
                    <p className="featured-poem__author">{poem.author}</p>
                    <p className="featured-poem__excerpt">
                      {poem.lines.slice(0, 2).join(' / ')}
                    </p>
                    <span className="featured-poem__more">展卷 →</span>
                  </Link>
                </Reveal>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <section className="section poetry-index" id="poetry-index">
        <div className="wrap">
          <div className="poetry-toolbar">
            <div className="poetry-toolbar__filters">
              <button
                type="button"
                className={`chip${filter === '全部' ? ' is-active' : ''}`}
                onClick={() => setFilter('全部')}
              >
                全部 <span className="poetry-count">{poems.length}</span>
              </button>
              {genreCounts.map((g) => (
                <button
                  type="button"
                  key={g.genre}
                  className={`chip${filter === g.genre ? ' is-active' : ''}`}
                  onClick={() => setFilter(g.genre)}
                >
                  {g.genre} <span className="poetry-count">{g.count}</span>
                </button>
              ))}
            </div>
            <label className="poetry-search">
              <input
                className="input"
                type="search"
                placeholder="搜索诗题、作者或诗句"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="poetry-result-line">
            <span>
              共 <strong>{filtered.length}</strong> 篇
              {filter !== '全部' ? ` · ${filter}` : ''}
            </span>
            <span className="small">点击展卷 · 可竖排阅读</span>
          </div>

          <div className="poem-grid">
            {filtered.map((poem, i) => (
              <Reveal key={poem.id} delay={(i % 3) as 0 | 1 | 2} as="article">
                <Link to={`/poetry/${poem.id}`} className="poem-card">
                  <div className="poem-card__head">
                    <span className="poem-card__genre">{poem.genre}</span>
                    <span className="poem-card__chapter">{poem.chapter}</span>
                  </div>
                  <h3 className="poem-card__title">{poem.title}</h3>
                  <p className="poem-card__author">{poem.author}</p>
                  <p className="poem-card__excerpt">
                    {poem.lines.slice(0, 2).join(' / ')}
                  </p>
                  <div className="poem-card__foot">
                    <span>{poem.lines.length} 句</span>
                    <span className="poem-card__more">展卷 →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="empty">卷中无此诗，请更换辞句再寻。</p>
          ) : null}
        </div>
      </section>
    </div>
  )
}
