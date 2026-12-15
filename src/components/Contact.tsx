import { useState, type CSSProperties } from 'react'
import { SOCIALS } from '../data/site'
import { SOCIAL_ICONS } from './icons'
import { useLang } from '../i18n'

const FIELD =
  'h-11.5 w-full rounded-lg border border-white/12 bg-black/40 px-3.5 text-[15px] text-zinc-100 outline-none transition focus:border-neon/50 focus:shadow-[0_0_0_3px_rgba(34,211,238,.12)]'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const { t } = useLang()

  return (
    <section id="contacto" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(620px 380px at 72% 48%, rgba(34,211,238,.15), transparent 70%), radial-gradient(420px 300px at 6% 92%, rgba(168,85,247,.12), transparent 70%)',
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-18 lg:gap-20 lg:px-14 lg:grid-cols-[1fr_460px]">
        <div>
          <p className="font-mono text-[12.5px] font-medium tracking-[.26em] text-neon uppercase">
            {t('contactEyebrow')}
          </p>
          <h2 className="mt-4 text-[42px] leading-[1.02] sm:text-[58px] font-bold tracking-[-0.035em] text-zinc-50">
            {t('contactTitleA')}
            <br />
            {t('contactTitleB')}
          </h2>
          <p className="mt-4.5 max-w-[430px] text-[16.5px] leading-relaxed text-zinc-400">
            {t('contactCopy')}
          </p>
          <ul className="mt-6.5 flex flex-col gap-2.5 font-mono text-sm text-zinc-500">
            <li>hoymateo17@gmail.com</li>
            <li>Quito, Ecuador · GMT-5</li>
          </ul>

          <ul className="fan mt-9 ml-3.5 flex">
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

        <form
          className="flex flex-col gap-4.5 rounded-2xl border border-white/10 bg-white/[.045] p-5 sm:p-7.5 shadow-[0_30px_70px_rgba(0,0,0,.5)] backdrop-blur-lg"
          onSubmit={(event) => {
            event.preventDefault()
            setStatus('sending')
            // TODO: conectar a Formspree o a un endpoint serverless
          }}
        >
          <label className="block">
            <span className="mb-2.5 block font-mono text-[11.5px] font-medium tracking-widest text-zinc-500">
              {t('formName')}
            </span>
            <input name="name" required className={FIELD} />
          </label>
          <label className="block">
            <span className="mb-2.5 block font-mono text-[11.5px] font-medium tracking-widest text-zinc-500">
              {t('formEmail')}
            </span>
            <input name="email" type="email" required className={FIELD} />
          </label>
          <label className="block">
            <span className="mb-2.5 block font-mono text-[11.5px] font-medium tracking-widest text-zinc-500">
              {t('formMessage')}
            </span>
            <textarea
              name="message"
              required
              minLength={20}
              rows={4}
              className={`${FIELD} h-27 resize-none py-3`}
            />
          </label>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-lg bg-neon py-3.5 text-[14.5px] font-semibold text-[#06171b] shadow-[0_0_32px_rgba(34,211,238,.3)] transition hover:bg-cyan-300 disabled:opacity-45"
          >
            {status === 'sending' ? t('sending') : t('send')}
          </button>
        </form>
      </div>
    </section>
  )
}
