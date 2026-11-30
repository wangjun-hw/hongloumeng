/** 首页巨幅水墨夜景：月、山、水、楼阁、梅枝、灯影 */
export function HeroScene() {
  return (
    <svg
      className="hero__scene"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12100c" />
          <stop offset="46%" stopColor="#1c1710" />
          <stop offset="78%" stopColor="#2a2117" />
          <stop offset="100%" stopColor="#16120d" />
        </linearGradient>

        <radialGradient id="hs-moonglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d9c193" stopOpacity="0.5" />
          <stop offset="34%" stopColor="#b79a6a" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#8a6f45" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="hs-moon" cx="38%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#f4e8cb" />
          <stop offset="55%" stopColor="#e4d0a6" />
          <stop offset="100%" stopColor="#c9ae7f" />
        </radialGradient>

        <linearGradient id="hs-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5b4f3d" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#2a2319" stopOpacity="0.05" />
        </linearGradient>

        <linearGradient id="hs-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3125" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#1d1811" stopOpacity="0.2" />
        </linearGradient>

        <linearGradient id="hs-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241d14" stopOpacity="0" />
          <stop offset="35%" stopColor="#19150f" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#100d09" />
        </linearGradient>

        <radialGradient id="hs-lantern" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e08a5c" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#b4492f" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#8a2f20" stopOpacity="0" />
        </radialGradient>

        <filter id="hs-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="18" />
        </filter>

        <filter id="hs-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>

        <filter id="hs-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>

        <linearGradient id="hs-veil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0e0b08" stopOpacity="0.74" />
          <stop offset="46%" stopColor="#0e0b08" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0e0b08" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <rect width="1600" height="1000" fill="url(#hs-sky)" />

      {/* 星子 */}
      <g fill="#e9dcc0">
        {[
          [180, 150, 1.1], [320, 96, 0.9], [520, 180, 1.2], [760, 120, 0.8],
          [980, 90, 1], [1360, 150, 1.1], [1480, 250, 0.8], [420, 280, 0.7],
          [700, 260, 0.9], [880, 320, 0.7], [1560, 90, 0.9], [120, 330, 0.7],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity={0.22 + (i % 4) * 0.08} />
        ))}
      </g>

      {/* 月 */}
      <circle cx="1205" cy="248" r="230" fill="url(#hs-moonglow)" />
      <circle cx="1205" cy="248" r="78" fill="url(#hs-moon)" />
      <circle cx="1205" cy="248" r="78" fill="#8b744e" opacity="0.12" filter="url(#hs-soft)" />
      <g fill="#9c875f" opacity="0.12">
        <circle cx="1183" cy="230" r="13" />
        <circle cx="1226" cy="262" r="9" />
        <circle cx="1230" cy="222" r="5" />
      </g>

      {/* 云带 */}
      <g filter="url(#hs-blur)" opacity="0.42">
        <ellipse cx="360" cy="330" rx="290" ry="34" fill="#6d5c44" />
        <ellipse cx="980" cy="390" rx="360" ry="30" fill="#5d4e3a" />
        <ellipse cx="1420" cy="330" rx="240" ry="26" fill="#6d5c44" />
      </g>

      {/* 远山 */}
      <path
        d="M0 636 C 96 588 168 536 268 542 C 372 548 424 600 528 588 C 636 576 684 500 792 498 C 902 496 952 574 1064 572 C 1174 570 1216 492 1322 494 C 1418 496 1490 552 1600 548 L1600 1000 L0 1000 Z"
        fill="url(#hs-far)"
      />
      {/* 中山 */}
      <path
        d="M0 742 C 112 706 206 646 318 654 C 430 662 472 724 590 714 C 702 704 744 640 862 642 C 982 644 1026 704 1144 702 C 1262 700 1332 652 1444 658 C 1518 662 1566 684 1600 694 L1600 1000 L0 1000 Z"
        fill="url(#hs-mid)"
      />

      {/* 水 */}
      <rect x="0" y="838" width="1600" height="162" fill="url(#hs-water)" />
      <g stroke="#c9a86a" strokeLinecap="round" opacity="0.26" fill="none">
        <path d="M1080 848 h180" strokeWidth="1" />
        <path d="M1116 866 h110" strokeWidth="0.8" />
        <path d="M1058 884 h220" strokeWidth="0.8" />
        <path d="M1122 904 h96" strokeWidth="0.7" />
        <path d="M1074 928 h190" strokeWidth="0.6" />
        <path d="M1146 950 h72" strokeWidth="0.6" />
      </g>
      <g stroke="#b08a55" strokeLinecap="round" opacity="0.1">
        <path d="M120 872 h220" strokeWidth="1" />
        <path d="M210 896 h160" strokeWidth="0.8" />
        <path d="M96 920 h300" strokeWidth="0.7" />
      </g>

      {/* 右岸楼阁 */}
      <path
        d="M880 878 C 988 806 1110 780 1240 790 C 1360 798 1480 834 1600 886 L1600 1000 L880 1000 Z"
        fill="#100d09"
        opacity="0.94"
      />
      <g transform="translate(1252 774)" fill="#0b0906">
        <path d="M-132 0 C -98 -38 -52 -56 0 -56 C 52 -56 98 -38 132 0 C 90 -14 46 -21 0 -21 C -46 -21 -90 -14 -132 0 Z" />
        <path d="M-96 -56 C -70 -68 -38 -74 0 -74 C 38 -74 70 -68 96 -56 C 60 -62 30 -64 0 -64 C -30 -64 -60 -62 -96 -56 Z" opacity="0.9" />
        <rect x="-58" y="0" width="116" height="8" />
        <rect x="-47" y="8" width="7" height="50" />
        <rect x="40" y="8" width="7" height="50" />
        <rect x="-14" y="8" width="7" height="50" opacity="0.7" />
        <rect x="8" y="8" width="7" height="50" opacity="0.7" />
        <path d="M-72 58 h144 v6 h-144z" />
        <path d="M-86 64 C -50 58 -18 56 0 56 C 18 56 50 58 86 64 L86 69 C 50 63 18 61 0 61 C -18 61 -50 63 -86 69 Z" />
        <path d="M-100 70 h200" stroke="#0b0906" strokeWidth="4" />
      </g>

      {/* 左岸小亭 */}
      <path
        d="M0 908 C 110 862 236 856 350 886 C 428 906 470 940 486 1000 L0 1000 Z"
        fill="#0d0a07"
        opacity="0.95"
      />
      <g transform="translate(352 842)" fill="#09070563">
        <path
          d="M-78 0 C -56 -24 -30 -34 0 -34 C 30 -34 56 -24 78 0 C 52 -9 26 -13 0 -13 C -26 -13 -52 -9 -78 0 Z"
          fill="#0a0806"
        />
        <rect x="-33" y="0" width="66" height="6" fill="#0a0806" />
        <rect x="-27" y="6" width="5" height="34" fill="#0a0806" />
        <rect x="22" y="6" width="5" height="34" fill="#0a0806" />
        <path d="M-42 40 h84 v5 h-84z" fill="#0a0806" />
      </g>

      {/* 灯笼 */}
      <g>
        <g>
          <circle cx="1162" cy="706" r="56" fill="url(#hs-lantern)" />
          <path d="M1162 640 v22" stroke="#7d5a3a" strokeWidth="1" />
          <ellipse cx="1162" cy="674" rx="9" ry="11" fill="#b4492f" opacity="0.9" />
          <circle cx="1162" cy="674" r="3" fill="#f0c78d" opacity="0.85" />
        </g>
        <g>
          <circle cx="1368" cy="712" r="44" fill="url(#hs-lantern)" />
          <path d="M1368 652 v18" stroke="#7d5a3a" strokeWidth="1" />
          <ellipse cx="1368" cy="682" rx="7.5" ry="9.5" fill="#b4492f" opacity="0.85" />
          <circle cx="1368" cy="682" r="2.4" fill="#f0c78d" opacity="0.8" />
        </g>
      </g>

      {/* 梅枝 */}
      <g opacity="0.9">
        <path
          d="M-20 92 C 150 74 240 118 330 196 C 384 244 420 268 486 286"
          fill="none"
          stroke="#4d3d2c"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M212 122 C 236 176 254 214 306 248"
          fill="none"
          stroke="#4d3d2c"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M96 84 C 110 128 104 166 78 198"
          fill="none"
          stroke="#4d3d2c"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M356 226 C 388 238 410 262 424 296"
          fill="none"
          stroke="#4d3d2c"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <g fill="#d9b3a4">
          {[
            [64, 118, 5], [96, 154, 4.2], [150, 96, 4.6], [186, 142, 4], [232, 108, 4.4],
            [258, 190, 4.8], [304, 236, 4], [352, 208, 4.2], [392, 258, 3.8], [420, 300, 3.6],
            [120, 186, 3.6], [44, 72, 3.8], [210, 220, 3.4], [330, 250, 3.2],
          ].map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} opacity="0.85" />
              <circle cx={x - r * 0.9} cy={y - r * 0.5} r={r * 0.55} opacity="0.7" />
              <circle cx={x + r * 0.8} cy={y - r * 0.3} r={r * 0.5} opacity="0.6" />
              <circle cx={x} cy={y + r * 0.8} r={r * 0.5} opacity="0.55" />
            </g>
          ))}
        </g>
        <g fill="#b25a4d" opacity="0.8">
          {[
            [132, 122, 2.4], [204, 168, 2.2], [284, 152, 2], [368, 188, 2.2], [430, 284, 1.8],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
        </g>
      </g>

      {/* 飞鸟 */}
      <g stroke="#b8a583" strokeWidth="1.4" fill="none" opacity="0.45" strokeLinecap="round">
        <path d="M1012 190 q9 -8 18 0 q9 -8 18 0" />
        <path d="M1072 158 q7 -6 14 0 q7 -6 14 0" />
        <path d="M968 232 q6 -5 12 0 q6 -5 12 0" />
      </g>

      {/* 萤火 */}
      <g fill="#e8c88c">
        <circle className="hs-firefly" cx="300" cy="720" r="2.2" opacity="0.5" />
        <circle className="hs-firefly hs-firefly--b" cx="700" cy="650" r="1.8" opacity="0.4" />
        <circle className="hs-firefly hs-firefly--c" cx="1000" cy="770" r="2" opacity="0.45" />
        <circle className="hs-firefly hs-firefly--b" cx="520" cy="786" r="1.6" opacity="0.35" />
      </g>

      {/* 前景雾与暗角 */}
      <rect width="1600" height="1000" fill="url(#hs-veil)" />
      <ellipse cx="800" cy="980" rx="1000" ry="120" fill="#0d0a07" opacity="0.5" filter="url(#hs-blur)" />
    </svg>
  )
}
