import { createContext, useContext, useEffect, useState } from 'react'

/* Five built-in themes. Colours live in CSS; the stops drive the hero name gradient. */
export const THEMES = [
  {
    id: 'navy',
    name: 'Midnight Navy',
    note: 'Deep navy & steel blue',
    swatch: 'linear-gradient(135deg, #080d18 0%, #1c2f4a 50%, #52677f 100%)',
    stops: ['#7dd3fc', '#93c5fd', '#a5b4fc', '#c4b5fd'],
    meta: '#080d18',
  },
  {
    id: 'black',
    name: 'Pure Black',
    note: 'Black & silver accents',
    swatch: 'linear-gradient(135deg, #050505 0%, #1f1f22 50%, #d4d4d8 100%)',
    stops: ['#e5e7eb', '#cbd5e1', '#a1a1aa', '#f1f5f9'],
    meta: '#050505',
  },
  {
    id: 'purple',
    name: 'Dark Purple',
    note: 'Charcoal & violet glow',
    swatch: 'linear-gradient(135deg, #0d0a14 0%, #3b1d6e 50%, #a855f7 100%)',
    stops: ['#c4b5fd', '#a78bfa', '#c084fc', '#e9d5ff'],
    meta: '#0d0a14',
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    note: 'Deep ocean & cyan light',
    swatch: 'linear-gradient(135deg, #041420 0%, #0b3a52 50%, #22d3ee 100%)',
    stops: ['#67e8f9', '#7dd3fc', '#38bdf8', '#a5f3fc'],
    meta: '#041420',
  },
  {
    id: 'light',
    name: 'Light Minimal',
    note: 'Clean white & soft blue',
    swatch: 'linear-gradient(135deg, #ffffff 0%, #e8eef7 55%, #93c5fd 100%)',
    stops: ['#2563eb', '#3b82f6', '#4f46e5', '#7c3aed'],
    meta: '#f6f8fb',
  },
]

const STORAGE_KEY = 'gs-theme'
const ThemeCtx = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof document === 'undefined') return 'navy'
    const attr = document.documentElement.getAttribute('data-theme')
    return THEMES.some((t) => t.id === attr) ? attr : 'navy'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* storage can be blocked; the theme still works for this visit */
    }
    const current = THEMES.find((t) => t.id === theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta && current) meta.setAttribute('content', current.meta)
  }, [theme])

  const selectTheme = (id) => {
    if (id === theme || !THEMES.some((t) => t.id === id)) return
    const root = document.documentElement
    root.classList.add('theme-switching')
    root.setAttribute('data-theme', id)
    setThemeState(id)
    window.clearTimeout(window.__gsThemeTimer)
    window.__gsThemeTimer = window.setTimeout(() => root.classList.remove('theme-switching'), 520)
  }

  const current = THEMES.find((t) => t.id === theme) || THEMES[0]

  return (
    <ThemeCtx.Provider value={{ theme, selectTheme, current }}>{children}</ThemeCtx.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeCtx) || { theme: 'navy', selectTheme: () => {}, current: THEMES[0] }
}
