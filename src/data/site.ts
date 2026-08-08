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
    long: 'Frontend en React + TypeScript sobre Vite y backend propio. Modelado y consultas en PostgreSQL.',
    stack: 'React · TypeScript · Vite · PostgreSQL',
    repoUrl: 'https://github.com/Matian542/KipuData-Frontend',
  },
  {
    title: 'CineMax',
    tag: 'Desktop',
    description: 'Gestión integral de un sistema de cines.',
    long: 'Empleados, roles, venta de boletos, salas, reportes y facturación en PDF.',
    stack: 'Java 17 · JavaFX · PostgreSQL',
    repoUrl: 'https://github.com/CineMax-Diseno-De-Software-GR3SW/CineMax',
  },
  {
    title: 'Byte_Click',
    tag: 'E-commerce',
    description: 'Tienda online completa con pagos reales.',
    long: 'Autenticación, carrito, panel de administración, pagos con Stripe y búsqueda con Algolia.',
    stack: 'Next.js 14 · Firebase · Stripe · Algolia',
    repoUrl: 'https://github.com/Matein0411/Byte_Click',
  },
  {
    title: 'Automatizar correos',
    tag: 'Automatización',
    description: 'Scraping y envío programado de correos.',
    long: 'Bot que recolecta datos, los procesa y dispara correos en horarios definidos.',
    stack: 'Python · Selenium',
    repoUrl: 'https://github.com/Matian542/Automatizar-correos',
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
    period: '2023 — ACTUALIDAD',
    title: 'Ingeniería de Software',
    subtitle: 'Escuela Politécnica Nacional · Quito',
    tags: ['Bases de datos', 'Diseño de software', 'Verificación y validación'],
    dot: 'neon',
  },
  {
    period: '2025 — 2026',
    title: 'Proyectos full-stack por encargo',
    subtitle: 'Óptica Latitud Visual · KipuData',
    note: 'Modelado de datos en PostgreSQL, APIs y frontend en React. Del requerimiento al despliegue.',
    dot: 'neon-2',
  },
  {
    period: '2024 — 2025',
    title: 'Proyectos académicos en equipo',
    subtitle: 'CineMax · Byte_Click · Automatización',
    dot: 'muted',
  },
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
