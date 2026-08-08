const socials = [
  { label: 'Email', href: 'mailto:tu-email@example.com' },
  { label: 'GitHub', href: 'https://github.com/tu-usuario' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/tu-usuario' },
]

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-16 text-center">
      <h2 className="mb-4 text-2xl font-bold tracking-tight">Contacto</h2>
      <p className="mx-auto mb-6 max-w-xl text-slate-600 dark:text-slate-300">
        ¿Tienes un proyecto en mente o quieres charlar? Escríbeme.
      </p>
      <ul className="flex justify-center gap-6 text-sm font-medium">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-violet-600 hover:underline dark:text-violet-400"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
