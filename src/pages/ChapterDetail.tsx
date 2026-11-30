import { Link, useParams } from 'react-router-dom'
import { Seal } from '../components/Seal'
import { chapters, chapterLabel, detailedChapters, getChapter, phaseOf, toCn } from '../data/chapters'
import { characters } from '../data/characters'
import { gardenSpots } from '../data/garden'
import { useDocumentTitle, useScrollTop } from '../hooks/useReveal'

export function ChapterDetail() {
  const { id } = useParams<{ id: string }>()
  const num = Number(id)
  const chapter = Number.isFinite(num) ? getChapter(num) : undefined

  useDocumentTitle(chapter ? `${chapterLabel(chapter.id)} ${chapter.title}` : '未找到')
  useScrollTop(id)

  if (!chapter) {
    return (
      <div className="page">
        <div className="wrap" style={{ paddingBlock: 120 }}>
          <p className="empty">卷中无此回。</p>
          <div style={{ textAlign: 'center' }}>
            <Link to="/chapters" className="btn">
              返回章回卷
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const phase = phaseOf(chapter.id)
  const index = chapters.findIndex((c) => c.id === chapter.id)
  const prev = chapters[(index - 1 + chapters.length) % chapters.length]
  const next = chapters[(index + 1) % chapters.length]
  const [first, second] = chapter.title.split(/\s+/)
  const detail = chapter.detail

  const charLink = (name: string) => characters.find((c) => c.name === name)
  const placeLink = (name: string) => gardenSpots.find((s) => s.name === name)

  const nearestDetail = (dir: -1 | 1) => {
    let i = index + dir
    const len = chapters.length
    for (let k = 0; k < len; k += 1) {
      const c = chapters[((i % len) + len) % len]
      if (c.detail) return c
      i += dir
    }
    return detailedChapters[0]
  }

  const before = nearestDetail(-1)
  const after = nearestDetail(1)

  return (
    <div className="page chapter-detail-page">
      <div className="wrap chapter-detail__crumb">
        <Link to="/chapters" className="link-underline">
          ← 返回章回卷
        </Link>
        <span className="small">
          第 {chapter.id} / {chapters.length} 回
        </span>
      </div>

      <header className="chapter-detail__head wrap">
        <div className="chapter-detail__headmain">
          <div className="chapter-detail__tags">
            <span className="chapter-detail__num">{chapterLabel(chapter.id)}</span>
            <span className="tag">{phase.name}</span>
            {detail ? <span className="tag tag--red">精读</span> : <span className="tag">提要</span>}
            {phase.sequel ? <span className="tag">后四十回</span> : null}
          </div>
          <h1 className="chapter-detail__title">
            {first}
            {second ? <em>{second}</em> : null}
          </h1>
          <div className="chapter-detail__meta">
            <span>{chapter.people.slice(0, 4).join(' · ')}</span>
            {chapter.places.length > 0 ? <span>{chapter.places.join(' · ')}</span> : null}
          </div>
        </div>
        <Seal char={toCn(chapter.id).slice(-1)} size={92} className="chapter-detail__seal" />
      </header>

      <div className="wrap chapter-detail__layout">
        <main className="chapter-main">
          <section className="chapter-block">
            <p className="chapter-block__label">本回提要</p>
            <p className="chapter-summary">{chapter.summary}</p>
          </section>

          {detail ? (
            <>
              <section className="chapter-block chapter-block--overview">
                <p className="chapter-block__label">导读</p>
                <p className="chapter-overview">{detail.overview}</p>
              </section>

              <section className="chapter-scenes">
                <p className="chapter-block__label">场景细读</p>
                <div className="chapter-scenes__list">
                  {detail.scenes.map((scene, i) => (
                    <div className="chapter-scene" key={scene.title}>
                      <div className="chapter-scene__marker">
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        <i />
                      </div>
                      <div className="chapter-scene__body">
                        <h3>{scene.title}</h3>
                        <p>{scene.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="chapter-block chapter-block--analysis">
                <p className="chapter-block__label">赏析</p>
                <p className="chapter-analysis">{detail.analysis}</p>
              </section>

              {detail.quotes && detail.quotes.length > 0 ? (
                <section className="chapter-quotes">
                  <p className="chapter-block__label">原文摘句</p>
                  {detail.quotes.map((q) => (
                    <blockquote key={q.text} className="chapter-quote">
                      <p>{q.text}</p>
                      {q.speaker ? <cite>—— {q.speaker}</cite> : null}
                    </blockquote>
                  ))}
                </section>
              ) : null}
            </>
          ) : (
            <section className="chapter-block chapter-block--notice">
              <p className="chapter-block__label">按</p>
              <p>
                本回为全书脉络中的一环，尚未单列精读。以上提要已勾勒主要情节，
                若欲深入，可循下方「最近的精读」继续展卷。
              </p>
              <div className="chapter-nearby">
                <Link to={`/chapters/${before.id}`}>
                  <span>前一精读</span>
                  {chapterLabel(before.id)} · {before.title.split(/\s+/)[0]}
                </Link>
                <Link to={`/chapters/${after.id}`}>
                  <span>后一精读</span>
                  {chapterLabel(after.id)} · {after.title.split(/\s+/)[0]}
                </Link>
              </div>
            </section>
          )}

          <nav className="chapter-pager" aria-label="上下回">
            <Link to={`/chapters/${prev.id}`} className="chapter-pager__item">
              <span>上一回</span>
              <strong>{chapterLabel(prev.id)}</strong>
              <em>{prev.title}</em>
            </Link>
            <Link to={`/chapters/${next.id}`} className="chapter-pager__item chapter-pager__item--next">
              <span>下一回</span>
              <strong>{chapterLabel(next.id)}</strong>
              <em>{next.title}</em>
            </Link>
          </nav>
        </main>

        <aside className="chapter-aside">
          <div className="chapter-aside__card">
            <p className="chapter-block__label">回目档案</p>
            <dl className="chapter-facts">
              <div>
                <dt>回次</dt>
                <dd>
                  {chapterLabel(chapter.id)} · 共 {chapters.length} 回
                </dd>
              </div>
              <div>
                <dt>段落</dt>
                <dd>{phase.name}</dd>
              </div>
              <div>
                <dt>人物</dt>
                <dd className="chapter-facts__links">
                  {chapter.people.map((name) => {
                    const c = charLink(name)
                    return c ? (
                      <Link key={name} to={`/characters/${c.id}`}>
                        {name}
                      </Link>
                    ) : (
                      <span key={name}>{name}</span>
                    )
                  })}
                </dd>
              </div>
              <div>
                <dt>地点</dt>
                <dd className="chapter-facts__links">
                  {chapter.places.map((name) => {
                    const p = placeLink(name)
                    return p ? (
                      <Link key={name} to={`/garden?spot=${p.id}`}>
                        {name}
                      </Link>
                    ) : (
                      <span key={name}>{name}</span>
                    )
                  })}
                </dd>
              </div>
              <div>
                <dt>标签</dt>
                <dd>{chapter.tags.join(' · ')}</dd>
              </div>
              {chapter.famous ? (
                <div>
                  <dt>名场面</dt>
                  <dd>{chapter.famous}</dd>
                </div>
              ) : null}
            </dl>

            <div className="chapter-progress">
              <div className="chapter-progress__bar">
                <i style={{ width: `${(chapter.id / chapters.length) * 100}%` }} />
              </div>
              <span>阅读进度 {Math.round((chapter.id / chapters.length) * 100)}%</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
