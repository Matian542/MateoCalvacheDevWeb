import sfcBadge from '../assets/sfc-badge.png'
import { CERTS, TIMELINE } from '../data/site'
import { useLang, type Text } from '../i18n'

type Chapter = {
  title: Text
  points: Text[]
  tags: Text[]
  projects?: string[]
  tone: 'neon' | 'neon-2'
  now?: boolean
}

const STORY: Chapter[] = [
  {
    title: { es: 'Inicios', en: 'Beginnings' },
    points: [
      {
        es: 'Curiosidad por cómo funcionan programas, juegos y sistemas por detrás.',
        en: 'Curious about how programs, games and systems work behind the scenes.',
      },
      {
        es: 'Modding de juegos, instalación de software y personalización de PCs y celulares.',
        en: 'Game modding, installing software and customizing PCs and phones.',
      },
      {
        es: 'Destaqué en matemáticas: la lógica que me llevó a la ingeniería.',
        en: 'I excelled at math: the logic that led me to engineering.',
      },
    ],
    tags: [{ es: 'Curiosidad técnica', en: 'Tech curiosity' }, 'Game modding', { es: 'Lógica', en: 'Logic' }],
    tone: 'neon',
  },
  {
    title: { es: 'Académico', en: 'Academic' },
    points: [
      {
        es: 'Ingeniería de Software en la Escuela Politécnica Nacional (8vo semestre).',
        en: 'Software Engineering at Escuela Politécnica Nacional (8th semester).',
      },
      {
        es: 'Planificación de producto, diseño UI/UX y nuevas tecnologías.',
        en: 'Product planning, UI/UX design and emerging technologies.',
      },
      {
        es: 'Tesis: ThinkAgora, planificación Scrum de un tutor socrático con RAG y LLM.',
        en: 'Thesis: ThinkAgora, Scrum planning for a Socratic tutor with RAG and LLM.',
      },
    ],
    tags: ['Product planning', 'Scrum', 'UI/UX', 'RAG', 'LLM'],
    projects: ['KipuData', 'Orum', 'ThinkAgora'],
    tone: 'neon-2',
  },
  {
    title: { es: 'Profesional', en: 'Professional' },
    points: [
      {
        es: 'Primeras pasantías: IA aplicada a procesos reales del sector construcción.',
        en: 'First internship: AI applied to real processes in the construction sector.',
      },
      {
        es: 'Hoy combino dos roles: construir con IA y planificar producto con clientes.',
        en: 'Today I combine two roles: building with AI and planning products with clients.',
      },
    ],
    tags: [
      { es: 'IA aplicada', en: 'Applied AI' },
      { es: 'Automatización', en: 'Automation' },
      { es: 'Gestión de producto', en: 'Product management' },
    ],
    tone: 'neon',
    now: true,
  },
]

const DOT = {
  neon: 'bg-neon shadow-[0_0_14px_#22d3ee]',
  'neon-2': 'bg-neon-2 shadow-[0_0_14px_rgba(168,85,247,.7)]',
  muted: 'bg-white/30',
} as const

const STATS: { value: Text; label: Text; tone: string }[] = [
  { value: '15+', label: { es: 'repos públicos', en: 'public repos' }, tone: 'text-neon' },
  { value: '6', label: { es: 'proyectos destacados', en: 'featured projects' }, tone: 'text-neon-2' },
  { value: '3', label: { es: 'años programando', en: 'years coding' }, tone: 'text-neon' },
  {
    value: { es: 'Ing. de Software', en: 'Software Eng.' },
    label: { es: '8vo Semestre', en: '8th semester' },
    tone: 'text-neon-2',
  },
]

export function About() {
  const { t, tr } = useLang()
  return (
    <section id="sobre-mi" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(620px 420px at 78% 20%, rgba(168,85,247,.2), transparent 70%), radial-gradient(520px 380px at 8% 88%, rgba(34,211,238,.16), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-14 pt-13">
        <p className="font-mono text-[12.5px] font-medium tracking-[.26em] text-neon uppercase">
          {t('aboutEyebrow')}
        </p>
        <div className="mt-6 grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[52px] leading-[0.86] sm:text-[72px] lg:text-[88px] font-bold tracking-[-0.05em] text-zinc-50">
              AI Product
              <br />
              Engineer<span className="text-neon">.</span>
            </h2>
            <p className="mt-7 max-w-[440px] text-[17px] leading-relaxed text-zinc-400">
              {t('aboutLeadA')} <span className="text-zinc-200">{t('aboutLeadQuote')}</span>{' '}
              {t('aboutLeadB')} <span className="text-neon-2">{t('aboutLeadC')}</span>.
            </p>
            <dl className="mt-10 flex flex-col divide-y divide-white/[.09] border-t border-white/[.09]">
              {STATS.map((stat) => (
                <div key={tr(stat.label)} className="flex items-center justify-between gap-4 py-4">
                  <dt className={`text-[22px] font-bold sm:text-[28px] ${stat.tone}`}>{tr(stat.value)}</dt>
                  <dd className="font-mono text-xs text-zinc-500">{tr(stat.label)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ol className="relative flex flex-col gap-10 border-l border-white/10 pl-6 sm:pl-8">
            {STORY.map((chapter, index) => (
              <li key={tr(chapter.title)} className="relative">
                <span
                  className={`absolute top-[11px] -left-[30px] h-2.5 sm:-left-[38px] w-2.5 rounded-full ${DOT[chapter.tone]} ${
                    chapter.now ? 'animate-pulse' : ''
                  }`}
                />
                <h3 className="flex items-baseline gap-3 text-[24px] sm:text-[28px] font-semibold tracking-tight text-zinc-50">
                  <span
                    className={`font-mono text-[12px] font-medium ${
                      chapter.tone === 'neon' ? 'text-neon' : 'text-neon-2'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  {tr(chapter.title)}
                </h3>
                <ul className="mt-3 flex max-w-[500px] flex-col gap-2">
                  {chapter.points.map((point) => (
                    <li key={tr(point)} className="flex gap-3 text-[14.5px] leading-relaxed text-zinc-400">
                      <span
                        aria-hidden
                        className={`mt-[9px] h-1.5 w-1.5 flex-none rounded-full ${
                          chapter.tone === 'neon' ? 'bg-neon' : 'bg-neon-2'
                        }`}
                      />
                      {tr(point)}
                    </li>
                  ))}
                </ul>
                {chapter.projects && (
                  <p className="mt-2.5 flex flex-wrap items-center gap-2 text-[13px] text-zinc-500">
                    {t('projectsLabel')}
                    {chapter.projects.map((project) => (
                      <span
                        key={project}
                        className="rounded-md border border-neon-2/30 bg-neon-2/10 px-2 py-0.5 font-mono text-[12px] text-purple-300"
                      >
                        {project}
                      </span>
                    ))}
                  </p>
                )}
                <ul className="mt-3 flex flex-wrap gap-2">
                  {chapter.tags.map((tag) => (
                    <li
                      key={tr(tag)}
                      className="rounded-full border border-white/10 bg-white/[.04] px-2.5 py-1 font-mono text-[11.5px] text-zinc-400"
                    >
                      {tr(tag)}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-6xl gap-18 border-t border-white/[.08] px-6 lg:px-14 pt-16 pb-18 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          <h3 className="text-[40px] leading-none sm:text-[52px] font-bold tracking-[-0.03em] text-zinc-50">
            {t('experience')}
          </h3>
          <ol className="mt-9 flex flex-col gap-8 border-l border-white/10 pl-7">
            {TIMELINE.map((entry) => (
              <li key={tr(entry.title)} className="relative">
                <span
                  className={`absolute top-[7px] -left-[33px] h-2.5 w-2.5 rounded-full ${DOT[entry.dot]}`}
                />
                <p className="font-mono text-xs font-medium tracking-wider text-zinc-600">
                  {tr(entry.period)}
                </p>
                <h4 className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-50">
                  {tr(entry.title)}
                </h4>
                <p className="mt-1 text-[15px] text-zinc-400">{tr(entry.subtitle)}</p>
                {entry.note && (
                  <p className="mt-2.5 max-w-[520px] text-[14.5px] leading-relaxed text-zinc-500">
                    {tr(entry.note)}
                  </p>
                )}
                {entry.tags && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <li
                        key={tr(tag)}
                        className="rounded-full border border-white/10 bg-white/[.04] px-2.5 py-1 font-mono text-[11.5px] text-zinc-400"
                      >
                        {tr(tag)}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="text-[32px] leading-tight font-bold tracking-tight text-zinc-50">
            {t('certifications')}
          </h3>
          <ul className="mt-6 flex flex-col gap-3">
            {CERTS.map((cert, i) =>
              cert.href ? (
                <li
                  key={i}
                  className="group relative flex items-start gap-4 overflow-hidden rounded-xl border border-neon-2/30 bg-white/[.04] px-4.5 py-4 backdrop-blur transition hover:border-neon-2/60"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-neon-2/15 blur-2xl"
                  />
                  <img
                    src={sfcBadge}
                    alt={t('badgeAlt')}
                    className="relative h-16 w-auto flex-none drop-shadow-[0_6px_14px_rgba(0,0,0,.45)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                  />
                  <span className="relative min-w-0">
                    <span className="block font-semibold text-zinc-50">{tr(cert.title)}</span>
                    <span className="mt-0.5 block text-[13px] text-zinc-400">{tr(cert.issuer)}</span>
                    <span className="mt-1 block font-mono text-xs text-zinc-500">
                      {t('issued')}: {tr(cert.year)}
                      {cert.credentialId && <> · ID {cert.credentialId}</>}
                    </span>
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[13px] font-semibold text-zinc-100 transition hover:border-neon hover:text-neon"
                    >
                      {t('showCredential')} <span aria-hidden>↗</span>
                    </a>
                  </span>
                </li>
              ) : (
                <li
                  key={i}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[.04] px-4.5 py-4 backdrop-blur"
                >
                  {/* TODO: sustituir por el badge real */}
                  <span className="stripes flex h-11.5 w-11.5 flex-none items-center justify-center rounded-lg font-mono text-[9.5px] text-zinc-600">
                    badge
                  </span>
                  <span>
                    <span className="block font-semibold text-zinc-50">{tr(cert.title)}</span>
                    <span className="mt-0.5 block font-mono text-xs text-zinc-600">
                      {tr(cert.issuer)} · {tr(cert.year)}
                    </span>
                  </span>
                </li>
              ),
            )}
          </ul>

          <div className="mt-5.5 rounded-xl border border-dashed border-neon/35 bg-neon/5 p-5">
            <p className="font-mono text-xs font-medium text-neon">{t('cvTitle')}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              {t('cvCopy')}
            </p>
            <a
              href="/cv.pdf"
              download
              className="mt-3.5 inline-block rounded-lg bg-neon px-5 py-2.5 text-[13.5px] font-semibold text-[#06171b] transition hover:bg-cyan-300"
            >
              {t('cvButton')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
