import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconClose, IconMenu, IconSearch } from './icons'
import { DIVISIONS, type Division } from '../data/divisions'

export const NAV_ITEMS = DIVISIONS.filter((d) => d.id !== 'home').map((d) => ({
  to: d.to,
  label: d.label,
  num: d.no,
}))

type HeaderProps = {
  division: Division
  onSearch: () => void
  onMenu: () => void
}

export function SiteHeader({ division, onSearch, onMenu }: HeaderProps) {
  return (
    <header className="site-header masthead">
      <div className="site-header__inner masthead__inner">
        <Link to="/" className="brand" aria-label="红楼梦研习馆首页">
          <span className="brand__name">红楼梦研习馆</span>
          <span className="brand__sub">HONGLOUMENG STUDIES · REFERENCE MANUAL · FIRST EDITION</span>
        </Link>

        <p className="masthead__vol">
          <span className="masthead__vol-no">{division.no}</span>
          <span className="masthead__vol-name">{division.label}</span>
          <span className="masthead__vol-note">{division.note}</span>
        </p>

        <div className="header-actions">
          <button
            type="button"
            className="search-trigger"
            onClick={onSearch}
            aria-label="检索全书（Ctrl K）"
          >
            <IconSearch size={15} />
            <span className="search-trigger__label">索引</span>
            <kbd className="search-trigger__kbd">Ctrl K</kbd>
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={onMenu}
            aria-label="打开分册目录"
          >
            <IconMenu size={19} />
          </button>
        </div>
      </div>
    </header>
  )
}

type MobileMenuProps = {
  open: boolean
  onClose: () => void
  onSearch: () => void
}

export function MobileMenu({ open, onClose, onSearch }: MobileMenuProps) {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!open) return
    onClose()
    // 路由变化时自动收起（仅在打开状态下触发一次）
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="分册目录">
      <div className="mobile-menu__head">
        <span className="mobile-menu__title">分册目录</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭目录">
          <IconClose size={20} />
        </button>
      </div>

      <nav className="mobile-menu__list" aria-label="分册">
        {[{ to: '/', label: '总目', num: '00' }, ...NAV_ITEMS].map((item) => (
          <div className="mobile-menu__item" key={item.to}>
            <Link
              to={item.to}
              className={`mobile-menu__link${pathname === item.to ? ' is-active' : ''}`}
              onClick={onClose}
            >
              <span className="mobile-menu__num">{item.num}</span>
              {item.label}
            </Link>
          </div>
        ))}
      </nav>

      <div className="mobile-menu__foot">
        <button type="button" className="link-underline" onClick={onSearch}>
          <IconSearch size={15} /> 检索全书
        </button>
        <p>
          满纸荒唐言，一把辛酸泪。
          <br />
          都云作者痴，谁解其中味。
        </p>
      </div>
    </div>
  )
}
