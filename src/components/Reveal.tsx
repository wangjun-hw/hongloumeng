import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

type RevealProps = {
  children: ReactNode
  delay?: 0 | 1 | 2 | 3
  className?: string
  as?: 'div' | 'section' | 'article' | 'li' | 'figure'
}

export function Reveal({ children, delay = 0, className = '', as = 'div' }: RevealProps) {
  const { ref, shown } = useReveal<HTMLDivElement>()
  const Tag = as as 'div'
  const delayClass = delay ? ` reveal-delay-${delay}` : ''
  return (
    <Tag ref={ref} className={`reveal${shown ? ' is-in' : ''}${delayClass} ${className}`.trim()}>
      {children}
    </Tag>
  )
}
