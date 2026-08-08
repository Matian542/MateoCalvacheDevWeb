import type { CSSProperties } from 'react'
import { SOCIALS } from '../data/site'
import { SOCIAL_ICONS } from './icons'

const STACK_CHIPS = [
  { label: 'PostgreSQL', tone: 'neon' },
  { label: 'Next.js', tone: 'neon-2' },
  { label: 'TypeScript', tone: 'neon' },
  { label: 'Java', tone: 'neon-2' },
  { label: 'Python', tone: 'neon' },
  { label: 'Docker', tone: 'neon-2' },
] as const

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(700px 420px at 18% 12%, rgba(34,211,238,.16), transparent 70%), radial-gradient(600px 400px at 88% 78%, rgba(168,85,247,.16), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-14 pt-9 pb-20 lg:grid-cols-[1fr_520px]">
        <div>
          

          <h1 className="mt-6 text-[64px] leading-[0.98] font-bold tracking-[-0.035em] whitespace-nowrap text-zinc-50">
            Mateo Calvache
          </h1>

          <p className="mt-9 max-w-[460px] font-mono text-[16px] leading-relaxed font-medium text-zinc-400">
            Full-stack dev &amp; estudiante de <span className="text-zinc-200">Ing. de Software</span>{' '}
            en la <span className="text-neon-2">EPN</span>. Apasionado por la automatizacion con IA, UI/UX y el desarrollo de software de calidad.
          </p>

          <div className="mt-9 flex gap-3.5">
            <a
              href="#proyectos"
              className="rounded-xl bg-neon px-6 py-4 text-[15px] font-semibold text-[#06171b] shadow-[0_0_34px_rgba(34,211,238,.35)] transition hover:bg-cyan-300"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-[15px] font-semibold text-zinc-200 backdrop-blur transition hover:border-neon/50 hover:text-neon"
            >
              Hablemos →
            </a>
          </div>

          <ul className="fan mt-13 flex">
            {SOCIALS.map((social) => {
              const Icon = SOCIAL_ICONS[social.id]
              return (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="fan-card"
                    style={{ '--r': `${social.rotate}deg` } as CSSProperties}
                  >
                    <Icon className="mb-5 h-8 w-8" />
                    <span className="absolute bottom-0 flex h-[30px] w-full items-center justify-center bg-white/5 font-mono text-[11px] font-bold tracking-wide text-white">
                      {social.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="floaty overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 shadow-[0_30px_70px_rgba(0,0,0,.55)] backdrop-blur-lg">
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[.04] px-4 py-3">
            <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f57]" />
            <span className="h-[11px] w-[11px] rounded-full bg-[#febc2e]" />
            <span className="h-[11px] w-[11px] rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-white/40">~/mateo — psql</span>
          </div>
          <div className="px-6 py-5 font-mono text-[14.5px] leading-loose text-zinc-300">
            <p>
              <span className="text-neon">mateo@epn</span>:<span className="text-neon-2">~</span>$ whoami
            </p>
            <p className="text-zinc-400">full_stack · postgres · next.js · automation</p>
            <p className="mt-2.5">
              <span className="text-neon">mateo@epn</span>:<span className="text-neon-2">~</span>$ SELECT * FROM
              stack LIMIT 6;
            </p>
            <ul className="mt-2 grid grid-cols-3 gap-2">
              {STACK_CHIPS.map((chip) => (
                <li
                  key={chip.label}
                  className={`rounded-md border px-2.5 py-1.5 text-center text-[12.5px] ${
                    chip.tone === 'neon'
                      ? 'border-neon/30 bg-neon/10 text-cyan-300'
                      : 'border-neon-2/30 bg-neon-2/10 text-purple-300'
                  }`}
                >
                  {chip.label}
                </li>
              ))}
            </ul>
            <p className="mt-3">
              <span className="text-neon">mateo@epn</span>:<span className="text-neon-2">~</span>${' '}
              <span className="caret inline-block h-[17px] w-[9px] -mb-[3px] bg-neon" />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
