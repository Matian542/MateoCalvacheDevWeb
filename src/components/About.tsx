const skills = ['TypeScript', 'React', 'Node.js', 'Vite', 'Tailwind CSS', 'Git']

export function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="mb-4 text-2xl font-bold tracking-tight">Sobre mí</h2>
      <p className="max-w-2xl text-slate-600 dark:text-slate-300">
        Escribe aquí una breve presentación: tu experiencia, qué tipo de
        proyectos te interesan y qué te diferencia como desarrollador.
      </p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
