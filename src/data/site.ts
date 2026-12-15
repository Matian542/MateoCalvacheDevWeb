import type { Text, Tr } from '../i18n'

export const NAV: { id: string; num: string; label: Text }[] = [
  { id: 'inicio', num: '01', label: { es: 'inicio', en: 'home' } },
  { id: 'sobre-mi', num: '02', label: { es: 'sobre mí', en: 'about' } },
  { id: 'stack', num: '03', label: 'stack' },
  { id: 'proyectos', num: '04', label: { es: 'proyectos', en: 'projects' } },
  { id: 'contacto', num: '05', label: { es: 'contacto', en: 'contact' } },
]

export const SKILLS: { label: string; rgb: string }[] = [
  { label: 'Next.js', rgb: '142, 249, 252' },
  { label: 'TypeScript', rgb: '142, 252, 204' },
  { label: 'React', rgb: '142, 252, 157' },
  { label: 'PostgreSQL', rgb: '215, 252, 142' },
  { label: 'Node.js', rgb: '252, 252, 142' },
  { label: 'Python', rgb: '252, 208, 142' },
  { label: 'Java', rgb: '252, 142, 142' },
  { label: 'Docker', rgb: '252, 142, 239' },
  { label: 'Tailwind', rgb: '204, 142, 252' },
  { label: 'Git', rgb: '142, 202, 252' },
]

export interface Project {
  title: string
  tag: string
  description: Text
  long: Text
  stack: string
  repoUrl: string
  liveUrl?: string
  image?: string
}

export const PROJECTS: Project[] = [
  {
    title: 'KipuData',
    tag: 'Full-stack',
    description: {
      es: 'Plataforma de datos con panel propio.',
      en: 'Data platform with its own dashboard.',
    },
    long: {
      es: 'Gestión para tiendas de barrio: ventas, inventario, fiados con scoring de riesgo crediticio y recomendaciones vía reglas de asociación (Apriori).',
      en: 'Management for neighborhood stores: sales, inventory, store credit with credit-risk scoring and recommendations via association rules (Apriori).',
    },
    stack: 'React · TypeScript · Vite · PostgreSQL',
    repoUrl: 'https://github.com/Matian542/KipuData-Frontend',
    liveUrl: 'https://kipudata.mateocalvache.dev/login',
  },
  {
    title: 'Orum',
    tag: 'Fintech',
    description: {
      es: 'Finanzas personales automatizadas desde tu correo.',
      en: 'Personal finance, automated from your inbox.',
    },
    long: {
      es: 'Finanzas personales automatizadas: lee tus correos bancarios de Gmail, clasifica movimientos y comercio, y arma un dashboard con reportes diarios y recordatorios de pagos recurrentes.',
      en: 'Automated personal finance: reads your bank emails from Gmail, classifies transactions and merchants, and builds a dashboard with daily reports and reminders for recurring payments.',
    },
    stack: 'React · Vite · Supabase · Recharts',
    repoUrl: 'https://github.com/Matian542/Orum',
    liveUrl: 'https://orum-eta.vercel.app',
  },
]

export interface TimelineEntry {
  period: Text
  title: Text
  subtitle: Text
  note?: Text
  tags?: Text[]
  dot: 'neon' | 'neon-2' | 'muted'
}

const PRESENT: Tr = { es: '2026 — ACTUALIDAD', en: '2026 — PRESENT' }

export const TIMELINE: TimelineEntry[] = [
  {
    period: PRESENT,
    title: 'AI Engineer (Entry)',
    subtitle: 'Manticore Labs',
    note: {
      es: 'Participo en la creación del framework interno de la empresa: un sistema con RAG y LangGraph que centraliza la gestión de productos y proyectos con clientes. También desarrollo portales corporativos y automatizo procesos internos orquestados con IA, integrando distintas plataformas y tecnologías.',
      en: "I help build the company's internal framework: a RAG and LangGraph system that centralizes product and project management with clients. I also develop corporate portals and automate AI-orchestrated internal processes, integrating different platforms and technologies.",
    },
    tags: ['RAG', 'LangGraph', 'LLM', 'Next.js', 'TypeScript', 'Notion API'],
    dot: 'neon',
  },
  {
    period: PRESENT,
    title: 'PM Junior',
    subtitle: 'Manticore Labs',
    note: {
      es: 'Apoyo la planificación de proyectos con metodologías ágiles: levanto y priorizo requerimientos, diseño mockups UI/UX y mantengo contacto directo con clientes y usuarios finales para validar cada entrega.',
      en: 'I support project planning with agile methods: I gather and prioritize requirements, design UI/UX mockups and stay in direct contact with clients and end users to validate every delivery.',
    },
    tags: ['Scrum', 'Agile', { es: 'Requerimientos', en: 'Requirements' }, 'Mockups', 'UI/UX'],
    dot: 'neon-2',
  },
  {
    period: '2025 — 2026',
    title: { es: 'Pasantías · Desarrollo de software', en: 'Internship · Software development' },
    subtitle: { es: 'ACCIA S.A. · Constructora', en: 'ACCIA S.A. · Construction company' },
    note: {
      es: 'Automaticé procesos de contratación pública (SERCOP) para el sector construcción. Integré IA para gestionar correos, interpretar datos y autollenar documentos de ofertas, y desarrollé una aplicación de escritorio con web scraping en tiempo real y un motor de coincidencia de presupuestos.',
      en: 'I automated public procurement processes (SERCOP) for the construction sector. I integrated AI to manage emails, interpret data and auto-fill bid documents, and built a desktop app with real-time web scraping and a budget-matching engine.',
    },
    tags: [{ es: 'IA aplicada', en: 'Applied AI' }, 'Python', 'PostgreSQL', 'Selenium', 'Tkinter', 'PyMuPDF'],
    dot: 'muted',
  },
]

export interface Cert {
  title: Text
  issuer: Text
  year: Text
  credentialId?: string
  href?: string
}

const CERT_PLACEHOLDER = { title: { es: 'Nombre de la certificación', en: 'Certification name' }, issuer: { es: 'Emisor', en: 'Issuer' } }

export const CERTS: Cert[] = [
  {
    title: 'Scrum Fundamentals Certified (SFC)',
    issuer: 'SCRUMstudy · Global Accreditation Body for Scrum and Agile',
    year: { es: 'ago. 2026', en: 'Aug 2026' },
    credentialId: '1181494',
    href: 'https://www.scrumstudy.com/certification/verify?type=SFC&number=1181494',
  },
  { ...CERT_PLACEHOLDER, year: '2025' },
  { ...CERT_PLACEHOLDER, year: '2024' },
]

export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Matian542', rotate: -12 },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/_ballinn', rotate: 0 },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mateo-calvache-heredia-132346276', rotate: 12 },
] as const
