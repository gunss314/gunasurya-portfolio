import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { prefersReducedMotion } from '../lib/motion'

const SLIDES = [
  { id: 'dm', Component: DigitalMarketing },
  { id: 'seo', Component: SeoAnalytics },
  { id: 'social', Component: SocialMedia },
  { id: 'ads', Component: GoogleAds },
  { id: 'content', Component: ContentCreation },
  { id: 'analytics', Component: WebAnalytics },
  { id: 'growth', Component: GrowthStrategy },
]

const INTERVAL = 3600

export default function MarketingStage() {
  const reduce = prefersReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL)
    return () => clearInterval(id)
  }, [reduce])

  const { Component } = SLIDES[reduce ? 0 : index]

  return (
    <div className="marketing-stage" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.div
          key={reduce ? 'static' : SLIDES[index].id}
          className="marketing-slide"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Component />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function Svg({ children }) {
  return (
    <svg viewBox="0 0 420 420" className="marketing-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--blue)" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--steel)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--panel)" stopOpacity="0.6" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
          <feOffset dx="0" dy="6" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.35" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {children}
    </svg>
  )
}

function DigitalMarketing() {
  return (
    <Svg>
      <circle cx="210" cy="210" r="150" fill="url(#g2)" opacity="0.35" />
      <g filter="url(#soft)">
        <rect x="95" y="150" width="230" height="140" rx="18" fill="var(--panel)" opacity="0.55" stroke="var(--stroke)" />
        <path d="M120 230 L160 195 L200 210 L240 170 L280 185 L310 150" fill="none" stroke="url(#g1)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="310" cy="150" r="8" fill="var(--accent)" />
      </g>
      <g transform="translate(150,80)">
        <path d="M0 40 L60 0 L60 80 Z" fill="url(#g1)" filter="url(#soft)" />
        <rect x="60" y="28" width="70" height="24" rx="12" fill="var(--panel)" opacity="0.7" />
      </g>
      <circle cx="110" cy="120" r="14" fill="var(--blue)" opacity="0.7" />
      <circle cx="300" cy="290" r="10" fill="var(--accent)" opacity="0.6" />
      <circle cx="130" cy="300" r="8" fill="var(--steel)" opacity="0.6" />
    </Svg>
  )
}

function SeoAnalytics() {
  return (
    <Svg>
      <circle cx="210" cy="210" r="160" fill="var(--panel)" opacity="0.2" />
      <g filter="url(#soft)">
        <circle cx="195" cy="195" r="78" fill="none" stroke="url(#g1)" strokeWidth="8" />
        <line x1="252" y1="252" x2="300" y2="300" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" />
      </g>
      <g transform="translate(120,300)">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={i * 46} y={-(i * 14 + 20)} width="34" height={i * 14 + 20} rx="6" fill={i === 3 ? 'var(--accent)' : 'var(--steel)'} opacity={0.75} />
        ))}
      </g>
      <text x="210" y="120" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text)" opacity="0.8">
        #1 RESULT
      </text>
    </Svg>
  )
}

function SocialMedia() {
  const icons = [
    { x: 120, y: 130, color: '#E1306C', label: 'IG' },
    { x: 230, y: 110, color: '#1877F2', label: 'f' },
    { x: 150, y: 250, color: '#FF0000', label: '▶' },
    { x: 270, y: 240, color: '#0A66C2', label: 'in' },
  ]
  return (
    <Svg>
      <circle cx="210" cy="210" r="150" fill="var(--panel)" opacity="0.25" />
      {icons.map((ic, i) => (
        <g key={i} filter="url(#soft)">
          <circle cx={ic.x} cy={ic.y} r="46" fill={ic.color} opacity="0.9" />
          <text x={ic.x} y={ic.y + 6} textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">
            {ic.label}
          </text>
        </g>
      ))}
      <path d="M120 130 Q210 60 300 110" fill="none" stroke="var(--accent)" strokeWidth="3" strokeDasharray="6 6" opacity="0.6" />
      <path d="M150 250 Q210 320 270 240" fill="none" stroke="var(--blue)" strokeWidth="3" strokeDasharray="6 6" opacity="0.6" />
    </Svg>
  )
}

function GoogleAds() {
  return (
    <Svg>
      <rect x="70" y="110" width="280" height="180" rx="20" fill="var(--panel)" opacity="0.5" stroke="var(--stroke)" filter="url(#soft)" />
      <rect x="90" y="135" width="120" height="16" rx="8" fill="var(--accent)" opacity="0.85" />
      <text x="95" y="148" fontSize="11" fontWeight="700" fill="#fff">Ad · Sponsored</text>
      <rect x="90" y="165" width="200" height="12" rx="6" fill="var(--text)" opacity="0.5" />
      <rect x="90" y="185" width="160" height="10" rx="5" fill="var(--text)" opacity="0.35" />
      <rect x="90" y="215" width="90" height="34" rx="10" fill="url(#g1)" />
      <text x="135" y="237" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">Learn more</text>
      <g transform="translate(240,215)">
        <text x="0" y="14" fontSize="11" fill="var(--muted)">Clicks</text>
        <text x="0" y="32" fontSize="20" fontWeight="800" fill="var(--accent)">1.2k</text>
      </g>
      <circle cx="320" cy="140" r="18" fill="#FBBC04" opacity="0.9" />
      <text x="320" y="146" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">G</text>
    </Svg>
  )
}

function ContentCreation() {
  return (
    <Svg>
      <g filter="url(#soft)">
        <rect x="110" y="120" width="200" height="220" rx="16" fill="var(--panel)" opacity="0.55" stroke="var(--stroke)" />
      </g>
      <rect x="135" y="150" width="150" height="10" rx="5" fill="var(--text)" opacity="0.5" />
      <rect x="135" y="175" width="120" height="10" rx="5" fill="var(--text)" opacity="0.35" />
      <rect x="135" y="200" width="140" height="10" rx="5" fill="var(--text)" opacity="0.35" />
      <rect x="135" y="225" width="100" height="10" rx="5" fill="var(--text)" opacity="0.35" />
      <g transform="translate(285,100) rotate(25)">
        <rect x="0" y="0" width="18" height="120" rx="9" fill="url(#g1)" />
        <polygon points="9,120 0,140 18,140" fill="var(--accent)" />
        <rect x="0" y="0" width="18" height="18" rx="4" fill="var(--steel)" />
      </g>
      <circle cx="130" cy="110" r="22" fill="#FBBF24" opacity="0.9" />
      <path d="M130 96 L134 108 L146 108 L136 116 L140 128 L130 120 L120 128 L124 116 L114 108 L126 108 Z" fill="#fff" />
    </Svg>
  )
}

function WebAnalytics() {
  return (
    <Svg>
      <rect x="70" y="120" width="280" height="180" rx="18" fill="var(--panel)" opacity="0.45" stroke="var(--stroke)" filter="url(#soft)" />
      <path d="M90 260 L130 220 L170 235 L210 180 L250 195 L290 150 L330 165" fill="none" stroke="url(#g1)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="330" cy="165" r="7" fill="var(--accent)" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={90 + i * 90} y={130} width="70" height="34" rx="8" fill="var(--steel)" opacity="0.35" />
      ))}
      <text x="125" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Users</text>
      <text x="215" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Sessions</text>
      <text x="305" y="152" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Conv.</text>
      <text x="125" y="178" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--accent)">8.4k</text>
    </Svg>
  )
}

function GrowthStrategy() {
  return (
    <Svg>
      <circle cx="210" cy="210" r="150" fill="var(--panel)" opacity="0.25" />
      <g filter="url(#soft)">
        <path d="M120 290 L170 230 L210 250 L260 180 L300 200" fill="none" stroke="url(#g1)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="300,200 320,175 325,205" fill="var(--accent)" />
      </g>
      <g transform="translate(150,110)">
        <circle cx="0" cy="0" r="26" fill="var(--steel)" opacity="0.6" />
        <circle cx="60" cy="-20" r="20" fill="var(--blue)" opacity="0.7" />
        <circle cx="110" cy="10" r="16" fill="var(--accent)" opacity="0.8" />
      </g>
      <g transform="translate(200,290)">
        <rect x="-40" y="-16" width="80" height="32" rx="16" fill="var(--panel)" opacity="0.7" stroke="var(--stroke)" />
        <text x="0" y="6" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Growth</text>
      </g>
      <path d="M95 150 L120 120 L145 150" fill="none" stroke="var(--blue)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </Svg>
  )
}
