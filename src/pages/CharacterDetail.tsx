import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { RelationGraph } from '../components/RelationGraph'
import { Seal } from '../components/Seal'
import { characters } from '../data/characters'
import type { Family } from '../data/types'
import { useDocumentTitle, useScrollTop } from '../hooks/useReveal'

const ACCENT: Record<Family, string> = {
  贾: '#9c2b25',
  史: '#4d6055',
  王: '#a4814d',
  薛: '#6b5b7a',
  其他: '#5a5348',
}

const RANK_LABEL: Record<string, string> = {
  正册: '金陵十二钗正册',
  副册: '金陵十二钗副册',
  又副册: '金陵十二钗又副册',
  不在册: '不在薄命司册页',
}

export function CharacterDetail() {
  const { id } = useParams<{ id: string }>()
  const character = characters.find((c) => c.id === id)

  useDocumentTitle(character ? character.name : '未找到')
  useScrollTop(id)

  if (!character) {
    return (
      <div className="page">
        <div className="wrap" style={{ paddingBlock: 120 }}>
          <p className="empty">册中无此人。</p>
          <div style={{ textAlign: 'center' }}>
            <Link to="/characters" className="btn">
              返回人物谱
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const c = character
  const accentStyle = { '--accent': ACCENT[c.family] } as CSSProperties
  const familyLabel = c.family === '其他' ? '其他' : `${c.family}府`
  const poemLines = c.poem ? c.poem.split('\n') : []
  const relatedPeople = characters.filter((x) => x.family === c.family && x.id !== c.id).slice(0, 4)
  const linkedRelations = c.relations
    .map((r) => ({ ...r, target: characters.find((x) => x.name === r.name) }))
    .filter((r) => r.target)

  return (
    <div className="page char-detail" style={accentStyle}>
      <div className="wrap char-detail__crumb">
        <Link to="/characters" className="link-underline">
          ← 返回人物谱
        </Link>
        <span className="small">
          {familyLabel} · {RANK_LABEL[c.rank ?? '不在册']}
        </span>
      </div>

      <header className="char-hero">
        <div className="wrap char-hero__grid">
          <div className="char-hero__main">
            <p className="eyebrow">
              {familyLabel} · {RANK_LABEL[c.rank ?? '不在册']}
            </p>
            <h1 className="char-hero__name">{c.name}</h1>
            {c.alias && c.alias.length > 0 ? (
              <p className="char-hero__alias">{c.alias.join(' · ')}</p>
            ) : null}
            <p className="char-hero__role">{c.role}</p>
            <ul className="char-hero__traits">
              {c.traits.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {c.flower ? (
              <p className="char-hero__flower">
                <span>花签</span>
                {c.flower}
              </p>
            ) : null}
          </div>
          <div className="char-hero__seal">
            <Seal char={c.emblem ?? c.name.slice(0, 1)} size={148} />
            <span className="char-hero__seal-label">人物小传</span>
          </div>
        </div>
      </header>

      <div className="wrap char-detail__layout">
        <main className="char-main">
          <section className="char-section">
            <p className="char-section__label">小传</p>
            <p className="char-intro">{c.intro}</p>
          </section>

          <section className="char-section">
            <p className="char-section__label">生平要事</p>
            <ol className="char-events">
              {c.events.map((event, i) => (
                <li key={event}>
                  <span className="char-events__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="char-events__text">{event}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="char-section">
            <p className="char-section__label">结局</p>
            <p className="char-ending">{c.ending}</p>
          </section>

          {poemLines.length > 0 ? (
            <section className="char-poem">
              <div className="char-poem__copy">
                <p className="char-section__label" style={{ color: 'rgba(240,230,210,.5)' }}>
                  判词 / 诗句
                </p>
                <p className="char-poem__hint">「千红一窟，万艳同杯」</p>
              </div>
              <div className="char-poem__lines">
                {poemLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
              <Seal char="谶" size={38} ghost className="char-poem__seal" />
            </section>
          ) : null}

          <section className="char-section char-section--last">
            <p className="char-section__label">回看</p>
            <div className="char-links">
              {c.firstChapter ? (
                <Link to={`/chapters/${c.firstChapter}`} className="char-link">
                  首次出场 · 第{c.firstChapter}回
                </Link>
              ) : null}
              <Link to="/chapters" className="char-link">
                浏览章回
              </Link>
              <Link to="/poetry" className="char-link">
                读大观园诗词
              </Link>
            </div>
          </section>
        </main>

        <aside className="char-aside">
          <div className="char-aside__card">
            <p className="char-section__label">人物档案</p>
            <dl className="char-facts">
              <div>
                <dt>家族</dt>
                <dd>{familyLabel}</dd>
              </div>
              <div>
                <dt>身份</dt>
                <dd>{c.role}</dd>
              </div>
              <div>
                <dt>册页</dt>
                <dd>{RANK_LABEL[c.rank ?? '不在册']}</dd>
              </div>
              {c.firstChapter ? (
                <div>
                  <dt>首见</dt>
                  <dd>第{c.firstChapter}回</dd>
                </div>
              ) : null}
              {c.flower ? (
                <div>
                  <dt>花签</dt>
                  <dd>{c.flower}</dd>
                </div>
              ) : null}
              {c.alias && c.alias.length > 0 ? (
                <div>
                  <dt>别称</dt>
                  <dd>{c.alias.join('、')}</dd>
                </div>
              ) : null}
              <div>
                <dt>性格</dt>
                <dd>{c.traits.join('、')}</dd>
              </div>
            </dl>

            <div className="char-aside__relations">
              <p className="char-facts__title">关系</p>
              {c.relations.map((r) => {
                const target = characters.find((x) => x.name === r.name)
                return (
                  <div className="char-relation" key={`${r.name}-${r.label}`}>
                    <span className="char-relation__label">{r.label}</span>
                    {target ? (
                      <Link to={`/characters/${target.id}`}>{r.name}</Link>
                    ) : (
                      <span>{r.name}</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </aside>
      </div>

      <div className="wrap">
        <RelationGraph character={c} />
      </div>

      {relatedPeople.length > 0 ? (
        <section className="section section--tight char-related">
          <div className="wrap">
            <div className="char-related__head">
              <div>
                <p className="eyebrow">SAME HOUSE · 同族</p>
                <h2>同族人物</h2>
              </div>
              <Link to="/characters" className="link-underline">
                人物全谱 →
              </Link>
            </div>
            <div className="char-related__grid">
              {relatedPeople.map((p) => (
                <Link to={`/characters/${p.id}`} key={p.id} className="char-related__card">
                  <span className="char-related__emblem">{p.emblem ?? p.name.slice(0, 1)}</span>
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {linkedRelations.length > 0 ? (
        <div className="wrap char-detail__footnote">
          <p className="small">
            关系图以人物小传所列主要关系绘制，非全书人物谱系；标灰处为本书未单列小传的人物。
          </p>
        </div>
      ) : null}
    </div>
  )
}
