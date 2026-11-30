import type { ReactNode } from 'react'
import { Seal } from './Seal'

type PageHeaderProps = {
  eyebrow: string
  title: string
  en?: string
  desc: ReactNode
  seal?: string
  index?: string
}

export function PageHeader({ eyebrow, title, en, desc, seal = '梦', index }: PageHeaderProps) {
  return (
    <header className="page-head">
      <div className="page-head__deco" aria-hidden="true">
        <span className="page-head__watermark">{seal}</span>
        <span className="page-head__orb" />
        <span className="page-head__mist page-head__mist--a" />
        <span className="page-head__mist page-head__mist--b" />
        <svg className="page-head__hills" viewBox="0 0 1440 260" preserveAspectRatio="none" focusable="false">
          <path
            d="M0 206 C 140 168 240 118 380 136 C 520 154 596 218 736 212 C 876 206 952 132 1092 126 C 1232 120 1340 172 1440 196 L1440 260 L0 260 Z"
            fill="currentColor"
            opacity="0.6"
          />
          <path
            d="M0 238 C 190 204 360 190 540 208 C 720 226 864 202 1044 202 C 1210 202 1340 230 1440 242 L1440 260 L0 260 Z"
            fill="currentColor"
            opacity="0.38"
          />
        </svg>
      </div>
      <div className="wrap page-head__inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-head__title">
            {title}
            {en ? <em>{en}</em> : null}
          </h1>
          <div className="page-head__desc">{desc}</div>
        </div>
        <div className="page-head__seal">
          <Seal char={seal} size={86} />
        </div>
      </div>
      {index ? <span className="page-head__index">{index}</span> : null}
    </header>
  )
}
