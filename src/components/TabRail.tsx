import type { CSSProperties } from 'react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { DIVISIONS } from '../data/divisions'

type TabRailProps = {
  currentId: string
  onSearch: () => void
}

/**
 * 索引签：右页边九枚按篇幅裁切的签，当前一枚探进版面。
 * 宽度/高度用 flex-grow 按 extent 分配，窗口缩放时刻度不散。
 */
export function TabRail({ currentId, onSearch }: TabRailProps) {
  const currentRef = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(max-width: 1024px)').matches) return
    currentRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [currentId])

  return (
    <nav className="tab-rail" aria-label="分册索引">
      {DIVISIONS.map((d) => (
        <Link
          key={d.id}
          to={d.to}
          ref={d.id === currentId ? currentRef : undefined}
          className={`tab${d.id === currentId ? ' is-current' : ''}`}
          style={
            {
              '--tab-hue': d.hue,
              '--tab-ink': d.onHue,
              '--extent': d.extent,
            } as CSSProperties
          }
          aria-current={d.id === currentId ? 'page' : undefined}
          title={`${d.no} ${d.label} · ${d.note}`}
        >
          <span className="tab__no">{d.no}</span>
          <span className="tab__label">{d.label}</span>
        </Link>
      ))}
      <button
        type="button"
        className="tab tab--index"
        onClick={onSearch}
        style={{ '--tab-hue': '#f4f1e6', '--tab-ink': '#191919', '--extent': 3 } as CSSProperties}
        title="索引 · Ctrl K"
      >
        <span className="tab__no">10</span>
        <span className="tab__label">索引</span>
      </button>
    </nav>
  )
}
