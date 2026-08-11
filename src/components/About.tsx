import { CERTS, TIMELINE } from '../data/site'
import portrait from '../assets/yo.jpg'

const DOT = {
  neon: 'bg-neon shadow-[0_0_14px_#22d3ee]',
  'neon-2': 'bg-neon-2 shadow-[0_0_14px_rgba(168,85,247,.7)]',
  muted: 'bg-white/30',
} as const

const STATS = [
  { value: '15+', label: 'repos públicos', tone: 'text-neon' },
  { value: '6', label: 'proyectos destacados', tone: 'text-neon-2' },
  { value: '3', label: 'años programando', tone: 'text-neon' },
  { value: 'Ing. de Software', label: '8vo Semestre', tone: 'text-neon-2' },
]

export function About() {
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

      <div className="relative mx-auto max-w-6xl px-14 pt-13">
        <p className="font-mono text-[12.5px] font-medium tracking-[.26em] text-neon uppercase">
          02 — Sobre mí
        </p>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_330px]">
          <div>
            <h2 className="text-[128px] leading-[0.84] font-bold tracking-[-0.055em] text-zinc-50">
              FULL
              <br />
              STACK<span className="text-neon">.</span>
            </h2>
            <dl className="mt-10 flex flex-col divide-y divide-white/[.09] border-t border-white/[.09]">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex items-center justify-between gap-4 py-4">
                  <dt className={`text-[28px] font-bold ${stat.tone}`}>{stat.value}</dt>
                  <dd className="font-mono text-xs text-zinc-500">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-5">
            <img
              src={portrait}
              alt="Mateo Calvache"
              className="h-[410px] w-full rounded-2xl border border-white/10 object-cover object-top"
            />
            <p className="rounded-2xl border border-white/10 bg-white/[.045] p-5 text-[14.5px] leading-relaxed text-zinc-400 backdrop-blur">
              Estudiante de Ingeniería de Software en la Escuela Politécnica Nacional y Full-stack
              developer con foco en automatización de procesos e integración de sistemas impulsados
              por IA, apasionado por el diseño UI/UX.
            </p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-6xl gap-18 border-t border-white/[.08] px-14 pt-16 pb-18 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h3 className="text-[52px] leading-none font-bold tracking-[-0.03em] text-zinc-50">
            Experiencia y estudios
          </h3>
          <ol className="mt-9 flex flex-col gap-8 border-l border-white/10 pl-7">
            {TIMELINE.map((entry) => (
              <li key={entry.title} className="relative">
                <span
                  className={`absolute top-[7px] -left-[33px] h-2.5 w-2.5 rounded-full ${DOT[entry.dot]}`}
                />
                <p className="font-mono text-xs font-medium tracking-wider text-zinc-600">
                  {entry.period}
                </p>
                <h4 className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-50">
                  {entry.title}
                </h4>
                <p className="mt-1 text-[15px] text-zinc-400">{entry.subtitle}</p>
                {entry.note && (
                  <p className="mt-2.5 max-w-[520px] text-[14.5px] leading-relaxed text-zinc-500">
                    {entry.note}
                  </p>
                )}
                {entry.tags && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[.04] px-2.5 py-1 font-mono text-[11.5px] text-zinc-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <p className="font-mono text-[12.5px] font-medium tracking-[.26em] text-neon-2 uppercase">
            Credenciales
          </p>
          <h3 className="mt-3.5 text-[32px] leading-tight font-bold tracking-tight text-zinc-50">
            Certificaciones
          </h3>
          <ul className="mt-6 flex flex-col gap-3">
            {CERTS.map((cert, i) => (
              <li
                key={i}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[.04] px-4.5 py-4 backdrop-blur"
              >
                {/* TODO: sustituir por el badge real */}
                <span className="stripes flex h-11.5 w-11.5 flex-none items-center justify-center rounded-lg font-mono text-[9.5px] text-zinc-600">
                  badge
                </span>
                <span>
                  <span className="block font-semibold text-zinc-50">{cert.title}</span>
                  <span className="mt-0.5 block font-mono text-xs text-zinc-600">
                    {cert.issuer} · {cert.year}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5.5 rounded-xl border border-dashed border-neon/35 bg-neon/5 p-5">
            <p className="font-mono text-xs font-medium text-neon">CV COMPLETO</p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Todo el detalle, en PDF de una página.
            </p>
            <a
              href="/cv.pdf"
              download
              className="mt-3.5 inline-block rounded-lg bg-neon px-5 py-2.5 text-[13.5px] font-semibold text-[#06171b] transition hover:bg-cyan-300"
            >
              Descargar CV ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
