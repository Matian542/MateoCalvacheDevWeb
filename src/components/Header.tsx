import { useEffect, useState } from 'react'
import { LuMoon, LuSun } from 'react-icons/lu'
import { NAV } from '../data/site'
import { useLang, type Lang } from '../i18n'

function readTheme(): 'dark' | 'light' {
  return document.documentElement.classList.contains('light') ? 'light' : 'dark'
}

export function Header({ active = 'inicio' }: { active?: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(readTheme)
  const { lang, setLang, t, tr } = useLang()

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('light', next === 'light')
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* sin almacenamiento: el cambio dura solo esta visita */
    }
    setTheme(next)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-20 h-20 border-b transition-colors duration-300 ${
        scrolled ? 'border-white/[.07] bg-zinc-950/85 backdrop-blur' : 'sh-on-photo border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-6 lg:px-14">
        <a href="#inicio" className="sh-logo" aria-label={t('homeLink')}>
          Mateo Calvache
        </a>
        <ul className="hidden gap-4 lg:flex font-mono text-[12.5px] whitespace-nowrap text-white/75 lg:gap-8 lg:text-[13.5px]">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={
                  active === item.id
                    ? scrolled
                      ? 'text-neon'
                      : 'text-white'
                    : 'text-white/75 transition-colors hover:text-white'
                }
              >
                {item.num} {tr(item.label)}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'light'}
            aria-label={t('themeLight')}
            title={theme === 'light' ? t('themeDark') : t('themeLight')}
            onClick={toggleTheme}
            className="theme-switch"
          >
            <span className="theme-switch-knob" aria-hidden />
            <LuMoon aria-hidden />
            <LuSun aria-hidden />
          </button>
        <div
          role="group"
          aria-label={t('langLabel')}
          className="font-mono text-[13px] font-medium whitespace-nowrap text-white/50"
        >
          {(['es', 'en'] as Lang[]).map((code, i) => (
            <span key={code}>
              {i > 0 && <span className="mx-1">/</span>}
              <button
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={lang === code ? 'text-white' : 'transition-colors hover:text-white'}
              >
                {code.toUpperCase()}
              </button>
            </span>
          ))}
        </div>
        </div>
      </nav>
    </header>
  )
}
