import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Seal } from './Seal'
import { divisionForPath } from '../data/divisions'

type PageHeaderProps = {
  eyebrow: string
  title: string
  en?: string
  desc: ReactNode
  seal?: string
  index?: string
}

/** 分册扉页：编号、分册名、大标题、拉丁副题、说明 */
export function PageHeader({ eyebrow, title, en, desc, seal = '梦', index }: PageHeaderProps) {
  const { pathname } = useLocation()
  const division = divisionForPath(pathname)

  return (
    <header className="page-head">
      <div className="wrap page-head__inner">
        <div className="page-head__no" aria-hidden="true">
          {division.no}
        </div>
        <div className="page-head__main">
          <h1 className="page-head__title">
            {title}
            {en ? <em>{en}</em> : null}
          </h1>
          <p className="page-head__meta">
            <span>{eyebrow}</span>
            <span>
              {division.label} · {division.note}
            </span>
          </p>
          <div className="page-head__desc">{desc}</div>
        </div>
        <div className="page-head__mark">
          <Seal char={seal} size={64} />
          <span className="page-head__plate">PLATE {division.no}</span>
        </div>
      </div>
      {index ? <span className="page-head__index">{index}</span> : null}
    </header>
  )
}
