import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'es' | 'en'
/** Texto con versión en español e inglés. */
export type Tr = { es: string; en: string }
/** Texto traducible o texto igual en ambos idiomas. */
export type Text = Tr | string

const UI = {
  // Hero
  heroTitle: { es: 'Software e IA para hacer avanzar tu trabajo.', en: 'Software and AI to move your work forward.' },
  heroLead: {
    es: 'Full-stack developer especializado en automatización con IA. Diseño portales corporativos y orquesto procesos internos.',
    en: 'Full-stack developer focused on AI automation. I design corporate portals and orchestrate internal processes.',
  },
  heroTermLabel: { es: 'Terminal ilustrativa con mi stack', en: 'Illustrative terminal with my stack' },
  heroPill: { es: 'Convertir un proceso manual en un flujo con IA', en: 'Turn a manual process into an AI workflow' },
  socials: { es: 'Redes sociales', en: 'Social links' },

  // Header
  homeLink: { es: 'Mateo Calvache, ir al inicio', en: 'Mateo Calvache, go to top' },
  themeLight: { es: 'Modo claro', en: 'Light mode' },
  themeDark: { es: 'Modo oscuro', en: 'Dark mode' },
  langLabel: { es: 'Idioma', en: 'Language' },

  // Sobre mí
  aboutEyebrow: { es: '02 — Sobre mí', en: '02 — About me' },
  aboutLeadA: { es: 'Del', en: 'From' },
  aboutLeadQuote: { es: '“¿cómo funciona esto?”', en: '“how does this work?”' },
  aboutLeadB: { es: 'a planificar, diseñar y construir', en: 'to planning, designing and building' },
  aboutLeadC: { es: 'productos con IA', en: 'AI products' },
  projectsLabel: { es: 'Proyectos:', en: 'Projects:' },
  experience: { es: 'Experiencia', en: 'Experience' },
  certifications: { es: 'Certificaciones', en: 'Certifications' },
  issued: { es: 'Expedición', en: 'Issued' },
  showCredential: { es: 'Mostrar credencial', en: 'Show credential' },
  badgeAlt: { es: 'Insignia Scrum Fundamentals Certified', en: 'Scrum Fundamentals Certified badge' },
  cvTitle: { es: 'CV COMPLETO', en: 'FULL RESUME' },
  cvCopy: { es: 'Todo el detalle, en PDF de una página.', en: 'All the details in a one-page PDF.' },
  cvButton: { es: 'Descargar CV ↓', en: 'Download resume ↓' },

  // Stack
  stackEyebrow: { es: '03 — Stack', en: '03 — Stack' },
  stackTitleA: { es: 'Construyo cosas', en: 'I build things' },
  stackTitleB: { es: 'que sí escalan', en: 'that actually scale' },

  // Proyectos
  projectsEyebrow: { es: '04 — Proyectos', en: '04 — Projects' },
  projectsTitle: { es: 'Cosas que he construido', en: "Things I've built" },
  projectsHint: { es: 'hover → detalles', en: 'hover → details' },
  liveView: { es: '— vista en vivo', en: '— live view' },
  openNewTab: { es: 'Abrir en pestaña nueva ↗', en: 'Open in new tab ↗' },
  close: { es: 'Cerrar ✕', en: 'Close ✕' },
  seeLive: { es: 'Ver en vivo ↗', en: 'See it live ↗' },
  screenshot: { es: 'captura', en: 'screenshot' },
  seeDetails: { es: 'Ver detalles', en: 'See details' },
  livePreview: { es: 'Vista en vivo', en: 'Live preview' },
  goGithub: { es: 'Ir a GitHub ↗', en: 'Go to GitHub ↗' },

  // Contacto
  contactEyebrow: { es: '05 — Contacto', en: '05 — Contact' },
  contactTitleA: { es: '¿Tienes algo', en: 'Got something' },
  contactTitleB: { es: 'en mente?', en: 'in mind?' },
  contactCopy: {
    es: 'Escríbeme y respondo en menos de 24 h. También estoy en GitHub, Instagram y LinkedIn.',
    en: "Write to me and I'll reply within 24 h. You can also find me on GitHub, Instagram and LinkedIn.",
  },
  formName: { es: 'NOMBRE', en: 'NAME' },
  formEmail: { es: 'EMAIL', en: 'EMAIL' },
  formMessage: { es: 'MENSAJE', en: 'MESSAGE' },
  sending: { es: 'Enviando…', en: 'Sending…' },
  send: { es: 'Enviar mensaje', en: 'Send message' },
} satisfies Record<string, Tr>

export type UIKey = keyof typeof UI

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Texto fijo de la interfaz. */
  t: (key: UIKey) => string
  /** Texto de datos (bilingüe o igual en ambos idiomas). */
  tr: (text: Text) => string
}

const LangContext = createContext<LangContextValue | null>(null)

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    /* sin almacenamiento */
  }
  return 'es'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem('lang', next)
    } catch {
      /* sin almacenamiento: el cambio dura solo esta visita */
    }
    setLangState(next)
  }, [])

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (key) => UI[key][lang],
      tr: (text) => (typeof text === 'string' ? text : text[lang]),
    }),
    [lang, setLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang debe usarse dentro de <LangProvider>')
  return ctx
}
