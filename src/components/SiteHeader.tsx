import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Seal } from './Seal'
import { IconClose, IconMenu, IconSearch } from './icons'
import { useScrolled } from '../hooks/useReveal'

export const NAV_ITEMS = [
  { to: '/chapters', label: '章回', num: '一' },
  { to: '/characters', label: '人物', num: '二' },
  { to: '/garden', label: '大观园', num: '三' },
  { to: '/poetry', label: '诗词', num: '四' },
  { to: '/history', label: '历史', num: '五' },
  { to: '/literature', label: '文学', num: '六' },
  { to: '/artifacts', label: '器皿', num: '七' },
  { to: '/clothing', label: '服饰', num: '八' },
  { to: '/film', label: '影像', num: '九' },
]

type HeaderProps = {
  onSearch: () => void
  onMenu: () => void
}

export function SiteHeader({ onSearch, onMenu }: HeaderProps) {
  const scrolled = useScrolled(30)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const dark = isHome && !scrolled
  const solid = !isHome || scrolled

  return (
    <header className={`site-header${solid ? ' is-solid' : ''}${dark ? ' is-dark' : ''}`}>
      <div className="site-header__inner">
        <Link to="/" className="brand" aria-label="红楼梦研习馆首页">
          <Seal char="红" size={38} className="brand__seal" />
          <span className="brand__text">
            <span className="brand__name">红楼梦研习馆</span>
            <span className="brand__sub">Hong Lou Meng · Study</span>
          </span>
        </Link>

        <nav className="nav" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="search-trigger"
            onClick={onSearch}
            aria-label="搜索全书内容（Ctrl K）"
          >
            <IconSearch size={18} />
            <span className="search-trigger__label">搜索</span>
            <kbd className="search-trigger__kbd">Ctrl K</kbd>
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={onMenu}
            aria-label="打开导航菜单"
          >
            <IconMenu size={20} />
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

  const items = [{ to: '/', label: '首页', num: '〇' }, ...NAV_ITEMS]

  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="站点导航">
      <div className="mobile-menu__head">
        <Link to="/" className="brand" onClick={onClose}>
          <Seal char="红" size={38} className="brand__seal" />
          <span className="brand__text">
            <span className="brand__name">红楼梦研习馆</span>
            <span className="brand__sub">Hong Lou Meng · Study</span>
          </span>
        </Link>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭菜单">
          <IconClose size={20} />
        </button>
      </div>

      <nav className="mobile-menu__list" aria-label="移动端导航">
        {items.map((item) => (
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
          <IconSearch size={15} /> 搜索全书
        </button>
        <p style={{ marginTop: 20 }}>
          满纸荒唐言，一把辛酸泪。
          <br />
          都云作者痴，谁解其中味？
        </p>
      </div>
    </div>
  )
}
