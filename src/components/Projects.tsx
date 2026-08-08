import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="mb-6 text-2xl font-bold tracking-tight">Proyectos</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-xl border border-slate-200 p-5 transition hover:border-violet-400 dark:border-slate-800 dark:hover:border-violet-500"
          >
            <h3 className="mb-2 font-semibold">{project.title}</h3>
            <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
              {project.description}
            </p>
            <ul className="mb-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="flex gap-4 text-sm">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-violet-600 hover:underline dark:text-violet-400"
                >
                  Código
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-violet-600 hover:underline dark:text-violet-400"
                >
                  Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
