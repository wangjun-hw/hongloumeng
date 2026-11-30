import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { chapters, CHAPTER_PHASES, chapterLabel, detailedChapters, phaseOf } from '../data/chapters'
import type { ChapterPhase } from '../data/chapters'
import type { Chapter } from '../data/types'
import { useDocumentTitle } from '../hooks/useReveal'

export function Chapters() {
  useDocumentTitle('章回')
  const [phaseId, setPhaseId] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [detailOnly, setDetailOnly] = useState(false)
  const [activePhase, setActivePhase] = useState<ChapterPhase | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim()
    return chapters.filter((c) => {
      if (phaseId !== 'all' && phaseOf(c.id).id !== phaseId) return false
      if (detailOnly && !c.detail) return false
      if (!q) return true
      return (
        c.title.includes(q) ||
        c.summary.includes(q) ||
        c.people.some((p) => p.includes(q)) ||
        c.places.some((p) => p.includes(q))
      )
    })
  }, [phaseId, query, detailOnly])

  const groups = useMemo(() => {
    if (phaseId !== 'all') {
      const phase = CHAPTER_PHASES.find((p) => p.id === phaseId)
      return phase ? [{ phase, items: filtered }] : []
    }
    return CHAPTER_PHASES.map((phase) => ({
      phase,
      items: filtered.filter((c) => c.id >= phase.range[0] && c.id <= phase.range[1]),
    })).filter((g) => g.items.length > 0)
  }, [filtered, phaseId])

  const hover = activePhase ?? CHAPTER_PHASES[0]

  const pickPhase = (p: ChapterPhase) => {
    setPhaseId(p.id)
    setActivePhase(p)
    document.getElementById('chapters-index')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page chapters-page">
      <PageHeader
        eyebrow="CHAPTERS · 一百二十回"
        title="章回"
        en="CHAPTERS"
        seal="回"
        index="卷一 · 回"
        desc={
          <p>
            一百二十回，回回有本末。此卷按回次编次，收全书回目、梗概、人物、地点与名场面；
            其中三十余回附深度导读，可作精读之用。回目以人民文学出版社通行本为参照。
          </p>
        }
      />

      <section className="section chapters-structure">
        <div className="wrap">
          <div className="chapters-structure__grid">
            <div className="chapters-structure__intro">
              <p className="eyebrow">STRUCTURE · 全书结构</p>
              <h2>从太虚幻境<br />到白茫茫大地</h2>
              <p className="lead">
                全书一百二十回，依情节大势可分为八个段落：五回序幕、元妃省亲、大观园黄金时代、
                盛衰转折、余韵、抄检、续书衰败与抄家结局。
              </p>
              <div className="chapter-stats">
                <div>
                  <strong>{chapters.length}</strong>
                  <span>回</span>
                </div>
                <div>
                  <strong>{detailedChapters.length}</strong>
                  <span>回精读</span>
                </div>
                <div>
                  <strong>{CHAPTER_PHASES.length}</strong>
                  <span>个段落</span>
                </div>
              </div>
            </div>

            <div className="chapters-structure__chart">
              <div className="chapter-chart">
                <div className="chapter-chart__bar">
                  {CHAPTER_PHASES.map((p) => {
                    const count = p.range[1] - p.range[0] + 1
                    return (
                      <button
                        type="button"
                        key={p.id}
                        className={`chapter-chart__seg${phaseId === p.id ? ' is-active' : ''}${
                          p.sequel ? ' is-sequel' : ''
                        }`}
                        style={{ flexGrow: count }}
                        onMouseEnter={() => setActivePhase(p)}
                        onFocus={() => setActivePhase(p)}
                        onClick={() => pickPhase(p)}
                        aria-label={`${p.name}，第${p.range[0]}至${p.range[1]}回`}
                      >
                        <span className="chapter-chart__seg-name">{p.name}</span>
                        <span className="chapter-chart__seg-range">
                          {p.range[0]}–{p.range[1]}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="chapter-chart__axis">
                  <span>一回</span>
                  <span>二十回</span>
                  <span>四十回</span>
                  <span>六十回</span>
                  <span>八十回</span>
                  <span>一百回</span>
                  <span>一百二十回</span>
                </div>

                <div className="chapter-chart__desc">
                  <p className="chapter-chart__desc-title">
                    {hover.name}
                    <span>
                      {chapterLabel(hover.range[0])} — {chapterLabel(hover.range[1])}
                    </span>
                  </p>
                  <p>{hover.desc}</p>
                  {hover.sequel ? <span className="tag tag--red">后四十回 · 续书</span> : null}
                </div>

                <p className="chapter-chart__hint">点击段落可筛选回目 · 悬停查看提要</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section chapters-index" id="chapters-index">
        <div className="wrap">
          <div className="chapters-toolbar">
            <div className="chapters-toolbar__filters">
              <button
                type="button"
                className={`chip${phaseId === 'all' ? ' is-active' : ''}`}
                onClick={() => setPhaseId('all')}
              >
                全部 <span className="chapters-count">{chapters.length}</span>
              </button>
              {CHAPTER_PHASES.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  className={`chip${phaseId === p.id ? ' is-active' : ''}`}
                  onClick={() => setPhaseId(p.id)}
                >
                  {p.name}
                </button>
              ))}
              <button
                type="button"
                className={`chip${detailOnly ? ' is-active' : ''}`}
                onClick={() => setDetailOnly((v) => !v)}
              >
                只看精读 <span className="chapters-count">{detailedChapters.length}</span>
              </button>
            </div>
            <label className="chapters-search">
              <input
                className="input"
                type="search"
                placeholder="搜索回目、人物、地点或情节"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>

          <div className="chapters-result">
            <span>
              共 <strong>{filtered.length}</strong> 回
              {phaseId !== 'all' ? ` · ${CHAPTER_PHASES.find((p) => p.id === phaseId)?.name}` : ''}
            </span>
            <span className="small">三十余回附精读导读</span>
          </div>

          {filtered.length === 0 ? <p className="empty">卷中无此回，请更换辞句再寻。</p> : null}

          {groups.map((group) => (
            <div className="chapter-group" key={group.phase.id} id={`phase-${group.phase.id}`}>
              <div className="chapter-group__head">
                <div className="chapter-group__title">
                  <span className="chapter-group__name">{group.phase.name}</span>
                  {group.phase.sequel ? <span className="tag tag--red">续书</span> : null}
                  <span className="chapter-group__range">
                    {chapterLabel(group.phase.range[0])} — {chapterLabel(group.phase.range[1])}
                  </span>
                </div>
                <p className="chapter-group__desc">{group.phase.desc}</p>
              </div>

              <div className="chapter-grid">
                {group.items.map((c, i) => (
                  <Reveal key={c.id} delay={(i % 2) as 0 | 1} as="article">
                    <ChapterCard chapter={c} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ChapterCard({ chapter: c }: { chapter: Chapter }) {
  const [first, second] = c.title.split(/\s+/)
  return (
    <Link to={`/chapters/${c.id}`} className="chapter-card">
      <span className="chapter-card__num">{String(c.id).padStart(3, '0')}</span>
      <div className="chapter-card__body">
        <div className="chapter-card__top">
          <p className="chapter-card__label">{chapterLabel(c.id)}</p>
          {c.detail ? <span className="chapter-card__badge">精读</span> : null}
        </div>
        <h3 className="chapter-card__title">
          {first}
          {second ? <em>{second}</em> : null}
        </h3>
        <p className="chapter-card__summary">{c.summary}</p>
        <div className="chapter-card__foot">
          <span>{c.people.slice(0, 3).join(' · ')}</span>
          <span className="chapter-card__more">展读 →</span>
        </div>
      </div>
    </Link>
  )
}
