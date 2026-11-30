import { useEffect, useRef, useState } from 'react'

/** 进入视口时添加 is-in，供 .reveal 使用 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true)
            io.disconnect()
          }
        })
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return { ref, shown }
}

/** 页面切换后回到顶部 */
export function useScrollTop(dep: unknown) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [dep])
}

/** 根据滚动位置给页眉切换实底样式 */
export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · 红楼梦研习馆` : '红楼梦研习馆 · 满纸荒唐言，一把辛酸泪'
    return () => {
      document.title = '红楼梦研习馆 · 满纸荒唐言，一把辛酸泪'
    }
  }, [title])
}
