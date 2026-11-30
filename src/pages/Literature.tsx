import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import { literatureArticles } from '../data/literature'
import { useDocumentTitle } from '../hooks/useReveal'

export function Literature() {
  useDocumentTitle('文学')

  return (
    <div className="page literature-page">
      <PageHeader
        eyebrow="LITERATURE · 读法"
        title="文学"
        en="POETICS"
        seal="文"
        index="卷六 · 文"
        desc={
          <p>
            从一个人的名字，到一座园子的结构；从一句家常话的声口，到一首诗里的谶语。
            八篇专题，拆解《红楼梦》的写法：它如何命名，如何埋伏，如何写人，如何收场。
          </p>
        }
      />

      <section className="section literature-intro">
        <div className="wrap literature-intro__grid">
          <div className="literature-intro__statement">
            <span className="literature-intro__mark">文</span>
            <p>
              把小说写成诗，
              <br />
              也把诗写成命运。
            </p>
          </div>
          <div>
            <p className="lead">
              《红楼梦》的伟大，不只在写了什么，更在怎么写。它用谐音藏起真事，用判词预告结局，
              用一次宴席写尽盛衰，用一句「你放心」写尽深情。八篇文章，是八把钥匙。
            </p>
            <p className="small" style={{ marginTop: 16 }}>
              所引原文以人民文学出版社通行本为参照；脂砚斋批语随文注明，不与正文相混。
            </p>
          </div>
          <div className="literature-intro__count">
            <Seal char="评" size={54} ghost />
            <div>
              <strong>{literatureArticles.length}</strong>
              <span>篇专题</span>
            </div>
            <div>
              <strong>{literatureArticles.reduce((n, a) => n + a.sections.length, 0)}</strong>
              <span>节细读</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section literature-index">
        <div className="wrap">
          <div className="literature-head">
            <div>
              <p className="eyebrow">ESSAYS · 八篇</p>
              <h2>从命名到影响</h2>
            </div>
            <p className="small" style={{ maxWidth: 380 }}>
              可依序读，也可从最感兴趣的一篇入手。每篇皆附原文例证与注解。
            </p>
          </div>

          <div className="lit-grid">
            {literatureArticles.map((article, i) => (
              <Reveal key={article.id} delay={(i % 2) as 0 | 1} as="article">
                <Link to={`/literature/${article.id}`} className="lit-card">
                  <div className="lit-card__top">
                    <span className="lit-card__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="lit-card__meta">{article.sections.length} 节</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p className="lit-card__subtitle">{article.subtitle}</p>
                  <p className="lit-card__intro">{article.intro}</p>
                  <div className="lit-card__foot">
                    <span>展读全文</span>
                    <span>→</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section literature-note">
        <div className="wrap">
          <div className="literature-note__inner">
            <p className="literature-note__quote">「满纸荒唐言，一把辛酸泪。都云作者痴，谁解其中味？」</p>
            <p className="small">
              读法没有唯一。索隐者见史，考证者见家世，批评者见人心。本站所收，偏于文本细读，
              以作品为归，不以猜谜为能。
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
