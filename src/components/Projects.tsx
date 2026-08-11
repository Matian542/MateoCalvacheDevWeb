import { useEffect, useState } from 'react'
import { PROJECTS, type Project } from '../data/site'
import { GithubIcon } from './icons'

function LivePreviewModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-[0_30px_70px_rgba(0,0,0,.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/[.03] px-5 py-3">
          <span className="font-mono text-[13px] text-zinc-300">
            {project.title} <span className="text-zinc-600">— vista en vivo</span>
          </span>
          <div className="flex items-center gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs font-medium text-neon hover:underline"
            >
              Abrir en pestaña nueva ↗
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-xs text-zinc-300 transition hover:border-neon/50 hover:text-neon"
            >
              Cerrar ✕
            </button>
          </div>
        </div>
        <iframe src={project.liveUrl} title={project.title} className="flex-1 bg-white" />
      </div>
    </div>
  )
}

export function Projects() {
  const [preview, setPreview] = useState<Project | null>(null)

  return (
    <section id="proyectos" className="relative overflow-hidden py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(700px 380px at 80% 0%, rgba(34,211,238,.1), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-14">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-[12.5px] font-medium tracking-[.26em] text-neon uppercase">
              04 — Proyectos
            </p>
            <h2 className="mt-3.5 text-[52px] leading-none font-bold tracking-[-0.03em] text-zinc-50">
              Cosas que he construido
            </h2>
          </div>
          <p className="font-mono text-[13.5px] text-zinc-500">hover → detalles</p>
        </div>

        <ul className="mt-11 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {PROJECTS.map((project) => (
            <li key={project.title} className="flip h-[400px]">
              <div className="flip-inner">
                <article className="flip-face flex flex-col justify-between border border-zinc-700 bg-zinc-900 p-4 shadow-[0_4px_8px_rgba(0,0,0,.5)]">
                  {project.liveUrl ? (
                    <button
                      type="button"
                      onClick={() => setPreview(project)}
                      className="group relative h-[150px] w-full overflow-hidden rounded-lg border border-white/10 bg-zinc-950"
                    >
                      <iframe
                        src={project.liveUrl}
                        title={project.title}
                        loading="lazy"
                        tabIndex={-1}
                        className="pointer-events-none absolute top-0 left-0 origin-top-left"
                        style={{ width: '400%', height: '400%', transform: 'scale(0.25)' }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/0 font-mono text-[11px] font-medium text-white opacity-0 backdrop-blur-[1px] transition group-hover:bg-black/55 group-hover:opacity-100">
                        Ver en vivo ↗
                      </span>
                    </button>
                  ) : (
                    <div className="stripes flex h-[150px] items-center justify-center rounded-lg font-mono text-[11.5px] text-zinc-500">
                      [ captura {project.title} ]
                    </div>
                  )}
                  <div>
                    <span className="inline-block rounded-full bg-neon/15 px-2.5 py-1 font-mono text-[11px] font-medium text-neon">
                      {project.tag}
                    </span>
                    <div className="mt-3 flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                      <span
                        aria-hidden
                        className="h-4 w-3 bg-[#20c997]"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)' }}
                      />
                    </div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                    <p className="mt-3 font-mono text-[11.5px] text-zinc-600">{project.stack}</p>
                  </div>
                </article>

                <div className="flip-face flip-face-back flex flex-col items-center justify-center border border-cyan-500/40 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 text-center shadow-[0_4px_8px_rgba(0,0,0,.5)]">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-neon text-neon">
                    <GithubIcon className="h-6.5 w-6.5" />
                  </span>
                  <strong className="mt-4 text-[21px] font-bold text-white">Ver detalles</strong>
                  <p className="mt-3.5 text-[13.5px] leading-relaxed text-zinc-400">{project.long}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    {project.liveUrl && (
                      <button
                        type="button"
                        onClick={() => setPreview(project)}
                        className="rounded-lg bg-neon px-5 py-2.5 font-mono text-[13px] font-medium text-[#06171b] transition hover:bg-cyan-300"
                      >
                        Vista en vivo
                      </button>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-neon/35 bg-neon/10 px-5 py-2.5 font-mono text-[13px] font-medium text-neon transition hover:bg-neon/20"
                    >
                      Ir a GitHub ↗
                    </a>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {preview && <LivePreviewModal project={preview} onClose={() => setPreview(null)} />}
    </section>
  )
}
