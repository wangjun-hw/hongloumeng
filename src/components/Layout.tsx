import type { CSSProperties } from 'react'
import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Binding } from './Binding'
import { SiteFooter } from './SiteFooter'
import { SiteHeader, MobileMenu } from './SiteHeader'
import { TabRail } from './TabRail'
import { SearchOverlay } from './SearchOverlay'
import { divisionForPath } from '../data/divisions'

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const division = divisionForPath(pathname)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openSearch = () => {
    setMenuOpen(false)
    setSearchOpen(true)
  }

  return (
    <div
      className={`manual manual--${division.id}`}
      data-division={division.id}
      style={
        {
          '--div-hue': division.hue,
          '--div-ink': division.onHue,
        } as CSSProperties
      }
    >
      <Binding />
      <a className="skip-link" href="#main">
        跳到正文
      </a>
      <SiteHeader division={division} onSearch={openSearch} onMenu={() => setMenuOpen(true)} />
      <TabRail currentId={division.id} onSearch={openSearch} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onSearch={openSearch} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main className="leaf" id="main">
        <Outlet />
      </main>
      <SiteFooter division={division} />
    </div>
  )
}
