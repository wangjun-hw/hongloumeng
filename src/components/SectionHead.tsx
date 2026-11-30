import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { IconArrow } from './icons'

type SectionHeadProps = {
  num: string
  eyebrow: string
  title: string
  desc?: ReactNode
  link?: { to: string; label: string }
  light?: boolean
}

export function SectionHead({ num, eyebrow, title, desc, link, light = false }: SectionHeadProps) {
  return (
    <div className={`sec-head${light ? ' sec-head--light' : ''}`}>
      <div className="sec-head__main">
        <span className="sec-head__num" aria-hidden="true">
          {num}
        </span>
        <div>
          <p className="sec-head__eyebrow">{eyebrow}</p>
          <h2 className="sec-head__title">{title}</h2>
        </div>
      </div>
      <div className="sec-head__side">
        {desc ? <p className="sec-head__desc">{desc}</p> : null}
        {link ? (
          <Link to={link.to} className="sec-head__link">
            {link.label}
            <IconArrow size={16} className="btn__arrow" />
          </Link>
        ) : null}
      </div>
    </div>
  )
}
