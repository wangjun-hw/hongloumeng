import type { CSSProperties } from 'react'

type SealProps = {
  char: string
  size?: number
  ghost?: boolean
  className?: string
  style?: CSSProperties
  title?: string
}

/** 朱文印章：网站最具辨识度的年代符号 */
export function Seal({ char, size = 46, ghost = false, className = '', style, title }: SealProps) {
  return (
    <span
      className={`seal${ghost ? ' seal--ghost' : ''} ${className}`.trim()}
      style={{ ['--seal-size' as string]: `${size}px`, ...style }}
      title={title}
      aria-hidden={title ? undefined : true}
    >
      {char}
    </span>
  )
}
