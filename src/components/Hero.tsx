export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-4xl px-6 py-24 text-center">
      <p className="mb-3 text-sm font-medium text-violet-600 dark:text-violet-400">
        Hola, soy
      </p>
      <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Tu Nombre
      </h1>
      <p className="mx-auto max-w-xl text-lg text-slate-600 dark:text-slate-300">
        Desarrollador de software. Construyo aplicaciones web con React,
        TypeScript y Node.js.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700"
        >
          Ver proyectos
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium transition hover:border-violet-600 hover:text-violet-600 dark:border-slate-700 dark:hover:border-violet-400 dark:hover:text-violet-400"
        >
          Contactar
        </a>
      </div>
    </section>
  )
}
