import { useRef, useState } from 'react'
import { FilmStage } from '../components/FilmStage'
import { Reveal } from '../components/Reveal'
import { Seal } from '../components/Seal'
import type { VideoScene } from '../data/types'
import { useDocumentTitle } from '../hooks/useReveal'

const SCENES: VideoScene[] = [
  {
    id: 'spring',
    season: '春',
    title: '葬花',
    subtitle: '第二十七回 · 埋香冢飞燕泣残红',
    lines: ['花谢花飞花满天', '红消香断有谁怜', '侬今葬花人笑痴', '他年葬侬知是谁'],
  },
  {
    id: 'summer',
    season: '夏',
    title: '扑蝶',
    subtitle: '第二十七回 · 滴翠亭杨妃戏彩蝶',
    lines: ['一双玉色蝴蝶', '大如团扇', '一上一下', '迎风翩跹'],
  },
  {
    id: 'autumn',
    season: '秋',
    title: '联诗',
    subtitle: '第七十六回 · 凹晶馆联诗悲寂寞',
    lines: ['寒塘渡鹤影', '冷月葬花魂', '三五中秋夕', '清游拟上元'],
  },
  {
    id: 'winter',
    season: '冬',
    title: '咏雪',
    subtitle: '第四十九回 · 琉璃世界白雪红梅',
    lines: ['琉璃世界', '白雪红梅', '割腥啖膻', '脂粉香娃'],
  },
]

const ADAPTATIONS = [
  { year: '1924', title: '《黛玉葬花》', note: '民新影片公司 · 梅兰芳饰黛玉（京剧片段）' },
  { year: '1944', title: '《红楼梦》', note: '中华电影联合 · 周璇饰黛玉' },
  { year: '1962', title: '越剧《红楼梦》', note: '徐玉兰饰宝玉 · 王文娟饰黛玉' },
  { year: '1977', title: '《金玉良缘红楼梦》', note: '邵氏 · 林青霞饰宝玉 · 张艾嘉饰黛玉' },
  { year: '1987', title: '央视电视剧《红楼梦》', note: '陈晓旭饰黛玉 · 欧阳奋强饰宝玉' },
  { year: '2010', title: '新版电视剧《红楼梦》', note: '蒋梦婕饰黛玉 · 于小彤饰宝玉' },
]

export function Film() {
  useDocumentTitle('影像')
  const [index, setIndex] = useState(0)
  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [playing, setPlaying] = useState(!prefersReduced)
  const [progress, setProgress] = useState(0)
  const [restartKey, setRestartKey] = useState(0)
  const frameRef = useRef<HTMLDivElement | null>(null)
  const scene = SCENES[index]

  const select = (i: number) => {
    setIndex(i)
    setRestartKey((k) => k + 1)
    setPlaying(true)
  }

  const next = () => {
    setIndex((i) => (i + 1) % SCENES.length)
    setRestartKey((k) => k + 1)
    setPlaying(true)
  }

  const toggleFullscreen = async () => {
    const el = frameRef.current
    if (!el) return
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await el.requestFullscreen()
      }
    } catch {
      /* 浏览器不支持时忽略 */
    }
  }

  const seconds = Math.floor(progress * 18)
  const timeLabel = `00:${String(seconds).padStart(2, '0')}`

  return (
    <div className="page film-page">
      <section className="film-cinema">
        <div className="wrap film-cinema__head">
          <div>
            <h1>一梦四季</h1>
            <p className="film-cinema__eyebrow">FILM · 四时水墨 · 第九分册</p>
          </div>
          <div className="film-cinema__intro">
            <p>
              春葬花，夏扑蝶，秋联诗，冬咏雪。四幕水墨动画，以 Canvas 逐帧绘制，
              无外部影像、无需联网。每一幕十八秒，可循环观看。
            </p>
            <div className="film-cinema__meta">
              <span>四幕</span>
              <span>4 × 18 秒</span>
              <span>本地渲染</span>
            </div>
          </div>
        </div>

        <div className="wrap">
          <div className="film-frame" ref={frameRef}>
            <FilmStage
              scene={scene}
              playing={playing}
              restartKey={restartKey}
              onEnd={next}
              onProgress={setProgress}
            />

            <div className="film-overlay">
              <div className="film-overlay__top">
                <span className="film-overlay__chapter">
                  第 {['一', '二', '三', '四'][index]} 幕
                </span>
                <span className="film-overlay__season">{scene.season}</span>
              </div>

              <div className="film-overlay__caption">
                <h2>{scene.title}</h2>
                <p>{scene.subtitle}</p>
              </div>

              <div className="film-overlay__verse">
                {scene.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            </div>

            <span className="film-frame__badge">动画 · Canvas 绘制</span>
          </div>

          <div className="film-controls">
            <button
              type="button"
              className="film-controls__play"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? '暂停' : '播放'}
            >
              {playing ? '❙❙' : '▶'}
            </button>

            <div className="film-controls__tabs" role="tablist" aria-label="选择场景">
              {SCENES.map((s, i) => (
                <button
                  type="button"
                  key={s.id}
                  role="tab"
                  aria-selected={i === index}
                  className={`film-tab${i === index ? ' is-active' : ''}`}
                  onClick={() => select(i)}
                >
                  <span>{s.season}</span>
                  {s.title}
                </button>
              ))}
            </div>

            <div className="film-controls__progress">
              <span>{timeLabel}</span>
              <div className="film-progress">
                <i style={{ width: `${progress * 100}%` }} />
              </div>
              <span>00:18</span>
            </div>

            <div className="film-controls__actions">
              <button
                type="button"
                className="film-action"
                onClick={() => {
                  setRestartKey((k) => k + 1)
                  setPlaying(true)
                }}
              >
                重播
              </button>
              <button type="button" className="film-action" onClick={toggleFullscreen}>
                全屏
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section film-scenes">
        <div className="wrap">
          <div className="film-scenes__head">
            <div>
              <p className="eyebrow">FOUR SCENES · 四幕</p>
              <h2>园中四时</h2>
            </div>
            <p className="small" style={{ maxWidth: 420 }}>
              四幕各有主色与物象：桃花、绿荷、冷月、红梅。点选任一幕，可在上方重看。
            </p>
          </div>

          <div className="film-scene-grid">
            {SCENES.map((s, i) => (
              <Reveal key={s.id} delay={(i % 4) as 0 | 1 | 2 | 3} as="article">
                <button
                  type="button"
                  className={`film-scene-card film-scene-card--${s.season}${
                    i === index ? ' is-active' : ''
                  }`}
                  onClick={() => {
                    select(i)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  <span className="film-scene-card__num">0{i + 1}</span>
                  <span className="film-scene-card__season">{s.season}</span>
                  <h3>{s.title}</h3>
                  <p className="film-scene-card__sub">{s.subtitle}</p>
                  <p className="film-scene-card__lines">{s.lines.join(' · ')}</p>
                  <span className="film-scene-card__more">观看此幕 →</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section film-notes">
        <div className="wrap film-notes__grid">
          <div>
            <p className="eyebrow">NOTE · 手记</p>
            <h2>为什么用动画</h2>
            <p>
              关于《红楼梦》的影像已足够多：1924 年的京剧片段、1944 年的周璇、1962 年的越剧电影、
              1987 年的电视剧。这个网站不再重复它们，而以水墨动画留白：不拍人脸，只拍花、月、水、雪，
              把想象交还给读者。
            </p>
            <p>
              四幕场景全部由代码绘制——山形是正弦曲线叠出来的，花瓣是极坐标里的椭圆，
              月光是径向渐变。技术并不复杂，只想证明：一部古典小说的气氛，也可以用浏览器重新长出来。
            </p>
          </div>

          <div className="film-notes__spec">
            <div>
              <span>绘制</span>
              <p>HTML Canvas 2D · 逐帧</p>
            </div>
            <div>
              <span>时长</span>
              <p>每幕 18 秒 · 自动轮播</p>
            </div>
            <div>
              <span>配乐</span>
              <p>无 · 留白</p>
            </div>
            <div>
              <span>素材</span>
              <p>零外部图片与视频</p>
            </div>
            <div className="film-notes__seal">
              <Seal char="影" size={44} ghost />
              <p>一梦四季</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section film-adaptations">
        <div className="wrap">
          <div className="film-scenes__head">
            <div>
              <p className="eyebrow">ADAPTATIONS · 改编</p>
              <h2>百年影像</h2>
            </div>
            <p className="small" style={{ maxWidth: 400 }}>
              从京剧短片到电视剧，《红楼梦》被反复搬上银幕。以下仅作索引，不附片源。
            </p>
          </div>

          <div className="adaptation-list">
            {ADAPTATIONS.map((a) => (
              <div className="adaptation" key={a.year}>
                <span className="adaptation__year">{a.year}</span>
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="film-adaptations__links">
            <a
              href="https://search.bilibili.com/all?keyword=87%E7%89%88%E7%BA%A2%E6%A5%BC%E6%A2%A6"
              target="_blank"
              rel="noreferrer noopener"
            >
              站外搜索 · 87 版《红楼梦》 ↗
            </a>
            <a
              href="https://search.bilibili.com/all?keyword=%E8%B6%8A%E5%89%A7%E7%BA%A2%E6%A5%BC%E6%A2%A6"
              target="_blank"
              rel="noreferrer noopener"
            >
              站外搜索 · 越剧《红楼梦》 ↗
            </a>
            <a
              href="https://search.bilibili.com/all?keyword=1962%E7%BA%A2%E6%A5%BC%E6%A2%A6"
              target="_blank"
              rel="noreferrer noopener"
            >
              站外搜索 · 1962 年电影 ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
