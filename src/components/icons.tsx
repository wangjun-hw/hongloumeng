import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Svg({ size = 22, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function IconSearch(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="10.5" cy="10.5" r="6.2" />
      <path d="M15.2 15.2 21 21" />
    </Svg>
  )
}

export function IconMenu(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 8h16M4 15h16" />
    </Svg>
  )
}

export function IconClose(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </Svg>
  )
}

export function IconArrow(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Svg>
  )
}

export function IconArrowDown(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 4v15M6 13l6 6 6-6" />
    </Svg>
  )
}

export function IconChevron(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8 4l8 8-8 8" />
    </Svg>
  )
}

export function IconBook(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 5.2c2.6-.9 5.2-.9 7.8.2v14c-2.6-1.1-5.2-1.1-7.8-.2z" />
      <path d="M20.5 5.2c-2.6-.9-5.2-.9-7.8.2v14c2.6-1.1 5.2-1.1 7.8-.2z" />
      <path d="M12 5.4v14" opacity=".45" />
    </Svg>
  )
}

export function IconPerson(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20c.6-4 3.1-6 7-6s6.4 2 7 6" />
      <path d="M9.8 4.4c1.5-1.2 3-1.2 4.4 0" opacity=".5" />
    </Svg>
  )
}

export function IconPavilion(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 9.5c2.4-3.6 5.4-5.4 9-5.4s6.6 1.8 9 5.4" />
      <path d="M4.6 9.5c2.2 1.4 4.8 2.1 7.4 2.1s5.2-.7 7.4-2.1" />
      <path d="M7 11.6v8M17 11.6v8M12 11.6v8M3.5 20h17" />
      <path d="M7.6 14.6h8.8" opacity=".5" />
    </Svg>
  )
}

export function IconScroll(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 4h10v16H7z" />
      <path d="M9.5 8h5M9.5 11h5M9.5 14h3.5" opacity=".6" />
      <path d="M4.5 4h2.5v16H4.5" opacity=".5" />
      <path d="M17 4h2.5v16H17" opacity=".5" />
    </Svg>
  )
}

export function IconBrush(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M15.8 3.5 20.5 8.2 10 18.7l-4.7-.4-.4-4.7z" />
      <path d="M13.5 5.8l4.7 4.7" opacity=".5" />
      <path d="M5.3 18.3c-1.6.3-2.4 1.4-2.6 3.2 1.8-.2 2.9-1 3.2-2.6" />
    </Svg>
  )
}

export function IconVase(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 3.5h6M10 3.5c0 2.2-.4 3.4-2.3 5.3C5.5 11 5 12.6 5 14.2 5 18 8.1 20.5 12 20.5s7-2.5 7-6.3c0-1.6-.5-3.2-2.7-5.4C14.4 6.9 14 5.7 14 3.5" />
      <path d="M8 13.2c2.6 1 5.4 1 8 0" opacity=".5" />
    </Svg>
  )
}

export function IconRobe(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 3.5 4 6.2l-1 5.3 3 .8V21h12v-8.7l3-.8-1-5.3-5-2.7" />
      <path d="M9 3.5c.6 1.8 1.6 2.7 3 2.7s2.4-.9 3-2.7" />
      <path d="M12 6.2V21M8.4 12.5h7.2" opacity=".5" />
    </Svg>
  )
}

export function IconCompass(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z" />
      <path d="M12 3.4v1.6M12 19v1.6M3.4 12H5M19 12h1.6" opacity=".5" />
    </Svg>
  )
}

export function IconPlay(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M10 8.6 16 12l-6 3.4z" />
    </Svg>
  )
}

export function IconFlower(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 9.6c0-3.2 1-5.1 3-5.1s2.5 3.2-.6 5.4" />
      <path d="M12 14.4c0 3.2-1 5.1-3 5.1s-2.5-3.2.6-5.4" />
      <path d="M9.6 12c-3.2 0-5.1-1-5.1-3s3.2-2.5 5.4.6" />
      <path d="M14.4 12c3.2 0 5.1 1 5.1 3s-3.2 2.5-5.4-.6" />
    </Svg>
  )
}

export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7v5.3l3.4 2" />
    </Svg>
  )
}

export function IconLamp(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2.8v3.4M8.4 6.2h7.2M9.4 6.2c-.5 2.2-1.9 3.4-1.9 6.3 0 4 2 6.7 4.5 6.7s4.5-2.7 4.5-6.7c0-2.9-1.4-4.1-1.9-6.3" />
      <path d="M9 13h6" opacity=".5" />
      <path d="M12 19.4v2.2" opacity=".5" />
    </Svg>
  )
}

export function IconYinYang(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 3.4A4.3 4.3 0 0 0 12 12a4.3 4.3 0 0 1 0 8.6" />
      <circle cx="12" cy="7.7" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="16.3" r="1.1" />
    </Svg>
  )
}

export function IconFeather(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M19.8 4.2C15 4 9.2 6.2 6.6 9.4c-1.6 2-1.9 4.4-1.2 6.2l8-8" />
      <path d="M5.4 15.6C4.7 18 3.6 19.7 2.6 20.6c1.9.2 3.9-.4 5.6-1.6" />
      <path d="M8.6 13.8h6.2M10.4 10.9h5" opacity=".5" />
    </Svg>
  )
}
