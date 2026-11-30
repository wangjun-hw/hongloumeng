import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconSearch } from './icons'
import { chapters, chapterLabel } from '../data/chapters'
import { characters } from '../data/characters'
import { poems } from '../data/poems'
import { gardenSpots } from '../data/garden'
import { artifacts } from '../data/artifacts'
import { clothingItems } from '../data/clothing'
import { literatureArticles } from '../data/literature'

type Entry = {
  type: string
  title: string
  sub: string
  to: string
  keywords: string
}

const SEARCH_INDEX: Entry[] = [
  ...chapters.map((c) => ({
    type: '章回',
    title: `${chapterLabel(c.id)} ${c.title}`,
    sub: c.summary,
    to: `/chapters/${c.id}`,
    keywords: [...c.people, ...c.places, ...c.tags].join(' '),
  })),
  ...characters.map((c) => ({
    type: '人物',
    title: c.name,
    sub: c.role,
    to: `/characters/${c.id}`,
    keywords: [...(c.alias ?? []), ...c.traits, c.intro.slice(0, 80)].join(' '),
  })),
  ...poems.map((p) => ({
    type: '诗词',
    title: p.title,
    sub: `${p.author} · ${p.chapter ?? ''}`,
    to: `/poetry/${p.id}`,
    keywords: `${p.author} ${p.lines.slice(0, 4).join(' ')} ${p.note ?? ''}`,
  })),
  ...gardenSpots.map((s) => ({
    type: '园景',
    title: s.name,
    sub: `${s.type}${s.residents.length ? ` · ${s.residents.join('、')}` : ''}`,
    to: `/garden?spot=${s.id}`,
    keywords: `${(s.alias ?? []).join(' ')} ${s.scenes.join(' ')} ${s.description.slice(0, 80)}`,
  })),
  ...artifacts.map((a) => ({
    type: '器物',
    title: a.name,
    sub: `${a.category} · ${a.material}`,
    to: '/artifacts',
    keywords: `${a.material} ${a.chapter} ${a.description.slice(0, 80)}`,
  })),
  ...clothingItems.map((c) => ({
    type: '服饰',
    title: c.name,
    sub: `${c.category}${c.wornBy.length ? ` · ${c.wornBy.join('、')}` : ''}`,
    to: '/clothing',
    keywords: `${c.wornBy.join(' ')} ${c.chapter} ${c.description.slice(0, 80)}`,
  })),
  ...literatureArticles.map((a) => ({
    type: '文学',
    title: a.title,
    sub: a.subtitle,
    to: `/literature/${a.id}`,
    keywords: a.intro,
  })),
]

const SUGGESTIONS = ['葬花吟', '林黛玉', '大观园', '雀金裘', '判词', '元妃省亲', '刘姥姥', '缂丝']

type SearchOverlayProps = {
  open: boolean
  onClose: () => void
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActive(0)
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
    return () => {
      document.body.style.overflow = ''
      window.clearTimeout(timer)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const q = query.trim().toLowerCase()

  const results = useMemo(() => {
    if (!q) return []
    return SEARCH_INDEX.map((item) => {
      const title = item.title.toLowerCase()
      const sub = item.sub.toLowerCase()
      const keywords = item.keywords.toLowerCase()
      if (!(title.includes(q) || sub.includes(q) || keywords.includes(q))) return null
      let score = 0
      if (title === q) score += 200
      else if (title.startsWith(q)) score += 120
      else if (title.includes(q)) score += 80
      if (item.type === '人物') score += 30
      if (item.type === '诗词' || item.type === '园景') score += 4
      if (sub.includes(q)) score += 5
      return { item, score }
    })
      .filter((entry): entry is { item: Entry; score: number } => entry !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map((entry) => entry.item)
  }, [q])

  const list = q ? results : []

  useEffect(() => {
    setActive(0)
  }, [q])

  if (!open) return null

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => (list.length ? (i + 1) % list.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (list.length ? (i - 1 + list.length) % list.length : 0))
    } else if (e.key === 'Enter') {
      const target = list[active]
      if (target) {
        onClose()
        navigate(target.to)
      }
    }
  }

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="全书搜索">
      <button type="button" className="search-overlay__backdrop" onClick={onClose} aria-label="关闭搜索" />
      <div className="search-panel">
        <div className="search-panel__head">
          <IconSearch size={20} />
          <input
            ref={inputRef}
            className="search-panel__input"
            type="search"
            placeholder="搜索章回、人物、诗词、园景、器物、衣饰……"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="搜索关键词"
          />
          <button type="button" className="search-panel__esc" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="search-panel__body">
          {!q ? (
            <div className="search-suggest">
              <p className="search-suggest__label">试从这些辞句入梦</p>
              <div className="search-suggest__chips">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <p className="search-suggest__hint">
                可搜回目、人物别称、诗句、器物名、园景名；结果可直接跳转。
              </p>
            </div>
          ) : list.length === 0 ? (
            <p className="search-empty">「{query}」未见记载，换个辞句试试。</p>
          ) : (
            <ul className="search-results">
              {list.map((item, i) => (
                <li key={`${item.type}-${item.title}-${i}`}>
                  <Link
                    to={item.to}
                    className={`search-result${i === active ? ' is-active' : ''}`}
                    onClick={onClose}
                    onMouseEnter={() => setActive(i)}
                  >
                    <span className="search-result__type">{item.type}</span>
                    <span className="search-result__main">
                      <strong>{item.title}</strong>
                      <em>{item.sub}</em>
                    </span>
                    <span className="search-result__arrow">↵</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="search-panel__foot">
          <span>↑↓ 选择</span>
          <span>Enter 打开</span>
          <span>Esc 关闭</span>
          <span className="search-panel__count">{q ? `${list.length} 条结果` : '全书索引'}</span>
        </div>
      </div>
    </div>
  )
}
