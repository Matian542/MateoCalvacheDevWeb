export const NAV = [
  { id: 'inicio', num: '01', label: 'inicio' },
  { id: 'sobre-mi', num: '02', label: 'sobre mí' },
  { id: 'stack', num: '03', label: 'stack' },
  { id: 'proyectos', num: '04', label: 'proyectos' },
  { id: 'contacto', num: '05', label: 'contacto' },
] as const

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
  description: string
  long: string
  stack: string
  repoUrl: string
  liveUrl?: string
  image?: string
}

export const PROJECTS: Project[] = [
  {
    title: 'KipuData',
    tag: 'Full-stack',
    description: 'Plataforma de datos con panel propio.',
    long: 'Gestión para tiendas de barrio: ventas, inventario, fiados con scoring de riesgo crediticio y recomendaciones vía reglas de asociación (Apriori).',
    stack: 'React · TypeScript · Vite · PostgreSQL',
    repoUrl: 'https://github.com/Matian542/KipuData-Frontend',
    liveUrl: 'https://kipudata.mateocalvache.dev/login',
  },
  {
    title: 'Orum',
    tag: 'Fintech',
    description: 'Finanzas personales automatizadas desde tu correo.',
    long: 'Finanzas personales automatizadas: lee tus correos bancarios de Gmail, clasifica movimientos y comercio, y arma un dashboard con reportes diarios y recordatorios de pagos recurrentes.',
    stack: 'React · Vite · Supabase · Recharts',
    repoUrl: 'https://github.com/Matian542/Orum',
    liveUrl: 'https://orum-eta.vercel.app',
  },
]

export interface TimelineEntry {
  period: string
  title: string
  subtitle: string
  note?: string
  tags?: string[]
  dot: 'neon' | 'neon-2' | 'muted'
}

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2026 — ACTUALIDAD',
    title: 'AI Engineer',
    subtitle: 'Manticore Labs',
    note: 'Desarrollo de portales corporativos y automatización de procesos internos orquestados con IA. Integración avanzada multiplataforma con diversas tecnologías.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Notion API', 'OpenSpec'],
    dot: 'neon',
  },
  {
    period: '2025 — 2026',
    title: 'Desarrollador Full Stack',
    subtitle: 'ACCIA S.A.',
    note: 'Automatización de procesos de contratación pública (SERCOP) para el sector constructor. Desarrollo de aplicación de escritorio con web scraping en tiempo real, motor de coincidencia de presupuestos y generación automatizada de ofertas.',
    tags: ['Python', 'PostgreSQL', 'Selenium', 'Tkinter', 'PyMuPDF'],
    dot: 'neon-2',
  }
  
]

export const CERTS = [
  { title: 'Nombre de la certificación', issuer: 'Emisor', year: '2025' },
  { title: 'Nombre de la certificación', issuer: 'Emisor', year: '2025' },
  { title: 'Nombre de la certificación', issuer: 'Emisor', year: '2024' },
]

export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/Matian542', rotate: -12 },
  { id: 'x', label: 'X', href: 'https://x.com/', rotate: 0 },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/tu-usuario', rotate: 12 },
] as const
