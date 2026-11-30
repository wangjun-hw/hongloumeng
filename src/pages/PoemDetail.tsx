import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Seal } from '../components/Seal'
import { getPoem, poems } from '../data/poems'
import { useDocumentTitle, useScrollTop } from '../hooks/useReveal'
import { IconArrow } from '../components/icons'

export function PoemDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const poem = id ? getPoem(id) : undefined
  const [layout, setLayout] = useState<'vertical' | 'horizontal'>('vertical')
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useDocumentTitle(poem ? poem.title : '未找到')
  useScrollTop(id)

  useEffect(() => {
    const el = scrollRef.current
    if (el && layout === 'vertical') {
      el.scrollLeft = 0
    }
  }, [id, layout])

  if (!poem) {
    return (
      <div className="page">
        <div className="wrap" style={{ paddingBlock: 120 }}>
          <p className="empty">卷中无此诗。</p>
          <div style={{ textAlign: 'center' }}>
            <Link to="/poetry" className="btn">
              返回诗词卷
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const index = poems.findIndex((p) => p.id === poem.id)
  const prev = poems[(index - 1 + poems.length) % poems.length]
  const next = poems[(index + 1) % poems.length]
  const related = poems.filter((p) => p.author === poem.author && p.id !== poem.id).slice(0, 3)

  const scrollBy = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <div className="page poem-detail-page">
      <div className="wrap poem-detail__crumb">
        <Link to="/poetry" className="link-underline">
          ← 返回诗词卷
        </Link>
        <span className="small">
          卷四 · 诗 · 第 {index + 1} / {poems.length} 篇
        </span>
      </div>

      <header className="poem-detail__head wrap">
        <div className="poem-detail__headmain">
          <div className="poem-detail__tags">
            <span className="tag tag--red">{poem.genre}</span>
            {poem.chapter ? <span className="tag">{poem.chapter}</span> : null}
          </div>
          <h1 className="poem-detail__title">{poem.title}</h1>
          <p className="poem-detail__author">
            <span>{poem.author}</span>
            {poem.chapter ? <em>{poem.chapter}</em> : null}
          </p>
        </div>
        <Seal char={poem.genre === '判词' ? '命' : poem.genre === '曲' ? '曲' : '诗'} size={72} />
      </header>

      <section className="section section--tight poem-reader-section">
        <div className="wrap">
          <div className="poem-reader">
            <div className="poem-reader__bar">
              <span className="poem-reader__count">共 {poem.lines.length} 句</span>
              <div className="poem-reader__toggle" role="group" aria-label="排版方式">
                <button
                  type="button"
                  className={layout === 'vertical' ? 'is-active' : ''}
                  onClick={() => setLayout('vertical')}
                >
                  竖排
                </button>
                <button
                  type="button"
                  className={layout === 'horizontal' ? 'is-active' : ''}
                  onClick={() => setLayout('horizontal')}
                >
                  横排
                </button>
              </div>
              {layout === 'vertical' ? (
                <div className="poem-reader__scroll">
                  <button type="button" onClick={() => scrollBy(280)} aria-label="向前卷">
                    ‹
                  </button>
                  <span>拖动展卷</span>
                  <button type="button" onClick={() => scrollBy(-280)} aria-label="向后卷">
                    ›
                  </button>
                </div>
              ) : (
                <span className="small">细读</span>
              )}
            </div>

            {layout === 'vertical' ? (
              <div className="poem-vertical" ref={scrollRef} tabIndex={0}>
                {poem.lines.map((line, i) => (
                  <p className="poem-vertical__line" key={`${line}-${i}`}>
                    {line}
                  </p>
                ))}
                <p className="poem-vertical__sign">
                  {poem.author}
                  {poem.chapter ? ` · ${poem.chapter}` : ''}
                </p>
              </div>
            ) : (
              <div className="poem-horizontal">
                {poem.lines.map((line, i) => (
                  <p key={`${line}-${i}`}>{line}</p>
                ))}
                <p className="poem-horizontal__sign">
                  {poem.author}
                  {poem.chapter ? ` · ${poem.chapter}` : ''}
                </p>
              </div>
            )}
          </div>

          <div className="poem-notes">
            {poem.note ? (
              <div className="poem-note">
                <span className="poem-note__mark">注</span>
                <p>{poem.note}</p>
              </div>
            ) : null}
            {poem.appreciation ? (
              <div className="poem-note poem-note--appreciation">
                <span className="poem-note__mark">赏</span>
                <p>{poem.appreciation}</p>
              </div>
            ) : null}
          </div>

          <nav className="poem-nav" aria-label="上下篇">
            <button type="button" className="poem-nav__item" onClick={() => navigate(`/poetry/${prev.id}`)}>
              <span className="poem-nav__dir">上一篇</span>
              <span className="poem-nav__title">{prev.title}</span>
            </button>
            <button
              type="button"
              className="poem-nav__item poem-nav__item--next"
              onClick={() => navigate(`/poetry/${next.id}`)}
            >
              <span className="poem-nav__dir">下一篇</span>
              <span className="poem-nav__title">{next.title}</span>
            </button>
          </nav>

          {related.length > 0 ? (
            <div className="poem-related">
              <div className="poem-related__head">
                <h2>同为 {poem.author} 之作</h2>
                <Link to="/poetry" className="link-underline">
                  全部诗词 <IconArrow size={15} />
                </Link>
              </div>
              <div className="poem-related__grid">
                {related.map((p) => (
                  <Link key={p.id} to={`/poetry/${p.id}`} className="poem-related__card">
                    <span>{p.genre}</span>
                    <h3>{p.title}</h3>
                    <p>{p.lines.slice(0, 2).join(' / ')}</p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  )
}
