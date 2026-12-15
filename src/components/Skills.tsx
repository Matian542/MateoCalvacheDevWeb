import type { CSSProperties } from 'react'
import { SKILLS } from '../data/site'
import { STACK_ICONS } from './icons'
import { useLang } from '../i18n'

const CARD_W = 130
const CARD_H = 130
const TRANSLATE_Z = Math.round((CARD_W + CARD_H) * 1.7)

export function Skills({ speed = '24s' }: { speed?: string }) {
  const { t } = useLang()
  return (
    <section id="stack" className="relative overflow-hidden py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(760px 500px at 50% 62%, rgba(34,211,238,.14), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
      />

      <div className="relative text-center">
        <p className="font-mono text-[13px] font-medium tracking-[.28em] text-neon uppercase">
          {t('stackEyebrow')}
        </p>
        <h2 className="mt-4 px-6 text-[40px] leading-tight sm:text-[64px] font-bold tracking-[-0.035em] text-zinc-50">
          {t('stackTitleA')}
          <br />
          <span className="text-transparent [-webkit-text-stroke:1.5px_#a855f7]">{t('stackTitleB')}</span>
        </h2>
      </div>

      <div className="relative flex h-[280px] items-center justify-center sm:h-[400px]">
        <div className="scale-[.6] sm:scale-[.8] lg:scale-100">
        <ul
          className="carousel"
          style={
            {
              width: CARD_W,
              height: CARD_H,
              '--speed': speed,
              '--total': SKILLS.length,
              '--z': `${TRANSLATE_Z}px`,
            } as CSSProperties
          }
        >
          {SKILLS.map((skill, i) => {
            const Icon = STACK_ICONS[skill.label]
            return (
              <li
                key={skill.label}
                className="carousel-card flex flex-col items-center justify-center gap-1.5"
                style={{ '--i': i, '--card': skill.rgb } as CSSProperties}
              >
                <Icon className="h-7 w-7 text-zinc-950" />
                <span className="font-mono text-[12.5px] font-bold text-zinc-950">
                  {skill.label}
                </span>
              </li>
            )
          })}
        </ul>
        </div>
      </div>
    </section>
  )
}
