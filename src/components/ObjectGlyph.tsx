import type { ArtifactCategory, ClothingCategory } from '../data/types'

type Props = { category: ArtifactCategory | ClothingCategory; size?: number }

export function ArtifactGlyph({ category, size = 72 }: { category: ArtifactCategory; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (category) {
    case '茶器':
      return (
        <svg {...common}>
          <path d="M18 24h28v10c0 9-6.3 16-14 16s-14-7-14-16z" />
          <path d="M18 27h-4c-2.2 0-3 1.6-3 3.4 0 5 3.4 8 8 8" />
          <path d="M44 28h4c2.2 0 3 1.6 3 3.4 0 5-3.4 8-8 8" />
          <path d="M13 55h38" />
          <path d="M22 20c2-3 5-4 10-4s8 1 10 4" opacity=".55" />
          <path d="M23 17.5c1.5-2 4-3 9-3" opacity=".4" />
          <circle cx="32" cy="12" r="2.2" opacity=".5" />
        </svg>
      )
    case '酒器':
      return (
        <svg {...common}>
          <path d="M25 14h14l-2 12c4.6 3.4 7 8.4 7 14 0 7-5 11-12 11s-12-4-12-11c0-5.6 2.4-10.6 7-14z" />
          <path d="M25 14c0-3 3-4.5 7-4.5s7 1.5 7 4.5" />
          <path d="M22 31h-4c-2 0-3.4 1.4-3.4 3.4V48c0 2.8 2.2 5 5 5h2" />
          <path d="M42 32c4.6 1.2 7 4.6 7 9.4 0 4-2.4 7-6 8.2" opacity=".7" />
          <path d="M26 51h12" />
        </svg>
      )
    case '陈设':
      return (
        <svg {...common}>
          <path d="M26 12h12M28 12c0 6-1 9-6 14-4 4.4-5 7.6-5 11.4C17 48 23.6 54 32 54s15-6 15-16.6c0-3.8-1-7-5-11.4-5-5-6-8-6-14" />
          <path d="M32 12V7M28 7h8" />
          <path d="M24 30c5.4 2.2 10.6 2.2 16 0" opacity=".55" />
          <path d="M25 38c4 1.4 10 1.4 14 0" opacity=".35" />
          <path d="M22 54h20" />
        </svg>
      )
    case '文房':
      return (
        <svg {...common}>
          <path d="M17 12l22 22-5 5L12 17z" />
          <path d="M12 17l5-5 4 4-5 5z" opacity=".5" />
          <path d="M34 29l5-5 3 3-5 5z" opacity=".5" />
          <path d="M39 33c-2 8-7 14-14 17 4-7 6-12 7-17" />
          <path d="M10 51c8-1 14-3 19-7" opacity=".4" />
          <path d="M15 44c6 1 10 0 14-3" opacity=".4" />
          <path d="M50 16c0 4-2 7-6 7s-6-3-6-7 2-7 6-7 6 3 6 7z" opacity=".55" />
        </svg>
      )
    case '西洋器物':
      return (
        <svg {...common}>
          <circle cx="32" cy="28" r="15" />
          <circle cx="32" cy="28" r="11.5" opacity=".5" />
          <path d="M32 21v7l5 3" />
          <path d="M26 43h12M24 47h16M32 43v4" />
          <path d="M23 55h18" />
          <path d="M17 13c4-3 9-4.5 15-4.5S43 10 47 13" opacity=".45" />
        </svg>
      )
    case '灯具':
      return (
        <svg {...common}>
          <path d="M32 7v6M24 13h16" />
          <path d="M25 13c-1.6 6-6 9-6 16.4C19 40 24.8 46 32 46s13-6 13-16.6C45 22 40.6 19 39 13" />
          <path d="M18 46c9 3.6 19 3.6 28 0" opacity=".55" />
          <path d="M27 22c3-2 7-2 10 0" opacity=".35" />
          <path d="M32 46v6M27 55h10" opacity=".55" />
        </svg>
      )
    case '织物陈设':
      return (
        <svg {...common}>
          <path d="M12 20c8-4 16-4 24 0 6-2 11-2 16 0v24c-8 4-16 4-24 0-6 2-11 2-16 0z" />
          <path d="M12 20v24M52 20v24" opacity=".45" />
          <path d="M20 27c4 2 8 2 12 0s8-2 12 0" opacity=".5" />
          <path d="M20 35c4 2 8 2 12 0s8-2 12 0" opacity=".5" />
          <path d="M32 20v24" opacity=".28" />
          <path d="M46 50c2 3 3 5 3 8M50 49c1 4 1 6-1 9" opacity=".35" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path d="M32 10c5 0 8 3.4 8 7.6 0 3-1.6 5.4-4 6.6 5 2 8 6 8 11.4C44 44 38.6 49 32 49s-12-5-12-13.4c0-5.4 3-9.4 8-11.4-2.4-1.2-4-3.6-4-6.6C24 13.4 27 10 32 10z" />
          <path d="M32 24v25" opacity=".35" />
          <path d="M26 18h12" opacity=".4" />
          <path d="M22 55h20" opacity=".45" />
        </svg>
      )
  }
}

export function ClothingGlyph({ category, size = 72 }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (category) {
    case '衣裳':
      return (
        <svg {...common}>
          <path d="M24 10l-9 6-3 14 6 2v22h28V32l6-2-3-14-9-6" />
          <path d="M24 10c1 4 4 6 8 6s7-2 8-6" />
          <path d="M32 16v38" opacity=".4" />
          <path d="M20 34h8M36 34h8" opacity=".45" />
          <path d="M32 22l3 3-3 3-3-3z" opacity=".6" />
          <path d="M18 44h28" opacity=".25" />
        </svg>
      )
    case '首服':
      return (
        <svg {...common}>
          <path d="M14 32c3-9 9-14 18-14s15 5 18 14" />
          <path d="M14 32c6 4 12 6 18 6s12-2 18-6" />
          <path d="M20 35v8c0 3 2 5 5 5h14c3 0 5-2 5-5v-8" />
          <path d="M26 35v13M38 35v13" opacity=".35" />
          <path d="M32 18v-5M29 13h6" opacity=".5" />
          <circle cx="32" cy="30" r="3" opacity=".6" />
        </svg>
      )
    case '配饰':
      return (
        <svg {...common}>
          <path d="M26 18h12l4 8-8 26h-8l-8-26z" opacity=".6" />
          <circle cx="32" cy="30" r="5" />
          <path d="M32 35v12M28 47h8" opacity=".5" />
          <path d="M27 18c0-4 2-7 5-7s5 3 5 7" />
          <path d="M21 15c4-2 7-2 11 0M43 15c-4-2-7-2-11 0" opacity=".35" />
        </svg>
      )
    case '足服':
      return (
        <svg {...common}>
          <path d="M18 42c2-12 8-21 16-21 6 0 9 4 9 9 0 4-2 6-6 8l-5 3c-2 1-3 2-3 5v4h16" />
          <path d="M18 42c-1 4-1 7 1 9h22" opacity=".7" />
          <path d="M27 30c4-2 8-2 12 0" opacity=".5" />
          <path d="M20 46h12" opacity=".35" />
        </svg>
      )
    case '材质':
      return (
        <svg {...common}>
          <path d="M10 20c7-5 14-5 21 0 7-5 14-5 23 0v10c-9-5-16-5-23 0-7-5-14-5-21 0z" />
          <path d="M10 32c7-5 14-5 21 0 7-5 14-5 23 0v10c-9-5-16-5-23 0-7-5-14-5-21 0z" opacity=".65" />
          <path d="M10 44c7-5 14-5 21 0 7-5 14-5 23 0" opacity=".4" />
          <path d="M16 22c5-2 10-2 14 0M34 22c5-2 10-2 14 0" opacity=".3" />
          <path d="M52 18c2 4 2 8 0 12" opacity=".35" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="8" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="32"
              cy="18"
              rx="4.6"
              ry="9"
              transform={`rotate(${deg} 32 32)`}
              opacity=".55"
            />
          ))}
          <path d="M32 8v6M32 50v6M8 32h6M50 32h6" opacity=".3" />
        </svg>
      )
  }
}
