import type { CSSProperties } from 'react'
import heroPhoto from '../assets/paisaje2.jpeg'
import { SOCIALS } from '../data/site'
import { SOCIAL_ICONS } from './icons'
import { useLang } from '../i18n'

const STACK_CHIPS = ['PostgreSQL', 'Next.js', 'TypeScript', 'Java', 'Python', 'Docker'] as const

export function Hero() {
  const { t } = useLang()
  return (
    <section id="inicio" className="sh-hero">
      <img className="sh-hero-photo" src={heroPhoto} alt="" aria-hidden="true" />
      <div className="sh-hero-veil" aria-hidden="true" />

      <div className="sh-hero-inner">
        <div className="sh-hero-copy">
          <h1>{t('heroTitle')}</h1>
          <p className="sh-hero-lead">
            {t('heroLead')}
          </p>
        </div>

        <div className="sh-hero-float floaty">
        <div className="sh-hero-term" aria-label={t('heroTermLabel')}>
          <div className="sh-hero-term-bar">
            <span />
            <span />
            <span />
            <em>~/mateo — psql</em>
          </div>
          <div className="sh-hero-term-body">
            <p>
              <b>mateo@epn</b>:<i>~</i>$ whoami
            </p>
            <p className="muted">full_stack · postgres · next.js · automation</p>
            <p className="gap">
              <b>mateo@epn</b>:<i>~</i>$ SELECT * FROM stack LIMIT 6;
            </p>
            <ul>
              {STACK_CHIPS.map((chip, i) => (
                <li key={chip} className={i % 2 ? 'alt' : ''}>
                  {chip}
                </li>
              ))}
            </ul>
            <p className="gap">
              <b>mateo@epn</b>:<i>~</i>$ <span className="caret" />
            </p>
          </div>
        </div>

        <p className="sh-hero-pill">
          <span aria-hidden="true">✦</span> {t('heroPill')}
        </p>
        </div>

        <ul className="fan sh-hero-fan" aria-label={t('socials')}>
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
                  <Icon className="sh-fan-icon" />
                  <span className="sh-fan-label">{social.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
