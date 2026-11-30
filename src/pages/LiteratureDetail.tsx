import { Link, useParams } from 'react-router-dom'
import { Seal } from '../components/Seal'
import { literatureArticles } from '../data/literature'
import { useDocumentTitle, useScrollTop } from '../hooks/useReveal'

export function LiteratureDetail() {
  const { id } = useParams<{ id: string }>()
  const index = literatureArticles.findIndex((a) => a.id === id)
  const article = index >= 0 ? literatureArticles[index] : undefined

  useDocumentTitle(article ? article.title : '未找到')
  useScrollTop(id)

  if (!article) {
    return (
      <div className="page">
        <div className="wrap" style={{ paddingBlock: 120 }}>
          <p className="empty">卷中无此文。</p>
          <div style={{ textAlign: 'center' }}>
            <Link to="/literature" className="btn">
              返回文学卷
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const prev = literatureArticles[(index - 1 + literatureArticles.length) % literatureArticles.length]
  const next = literatureArticles[(index + 1) % literatureArticles.length]

  return (
    <div className="page lit-detail-page">
      <div className="wrap lit-detail__crumb">
        <Link to="/literature" className="link-underline">
          ← 返回文学卷
        </Link>
        <span className="small">
          第 {index + 1} / {literatureArticles.length} 篇
        </span>
      </div>

      <header className="lit-hero">
        <div className="wrap lit-hero__inner">
          <div>
            <p className="eyebrow">POETICS · 第{['一', '二', '三', '四', '五', '六', '七', '八'][index]}篇</p>
            <h1>{article.title}</h1>
            <p className="lit-hero__subtitle">{article.subtitle}</p>
            <p className="lit-hero__intro">{article.intro}</p>
          </div>
          <Seal char="文" size={78} />
        </div>
      </header>

      <div className="wrap lit-detail__layout">
        <main className="lit-main">
          {article.sections.map((section, i) => (
            <section className="lit-section" key={section.heading} id={`sec-${i + 1}`}>
              <div className="lit-section__head">
                <span className="lit-section__num">{String(i + 1).padStart(2, '0')}</span>
                <h2>{section.heading}</h2>
              </div>
              <p className="lit-section__body">{section.body}</p>

              {section.examples && section.examples.length > 0 ? (
                <div className="lit-examples">
                  {section.examples.map((ex) => (
                    <figure className="lit-example" key={ex.quote}>
                      <blockquote>{ex.quote}</blockquote>
                      <figcaption>{ex.note}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
            </section>
          ))}

          <nav className="lit-pager" aria-label="上下篇">
            <Link to={`/literature/${prev.id}`} className="lit-pager__item">
              <span>上一篇</span>
              <strong>{prev.title}</strong>
            </Link>
            <Link to={`/literature/${next.id}`} className="lit-pager__item lit-pager__item--next">
              <span>下一篇</span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </main>

        <aside className="lit-aside">
          <div className="lit-aside__card">
            <p className="lit-aside__title">本篇目录</p>
            <ol>
              {article.sections.map((s, i) => (
                <li key={s.heading}>
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById(`sec-${i + 1}`)?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {s.heading}
                  </button>
                </li>
              ))}
            </ol>
            <div className="lit-aside__foot">
              <Link to="/literature" className="link-underline">
                全部专题 →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
