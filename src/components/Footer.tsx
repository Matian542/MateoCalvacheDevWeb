export function Footer() {
  return (
    <footer className="border-t border-white/[.08]">
      <div className="mx-auto max-w-6xl px-6 lg:px-14 py-6.5 font-mono text-[12.5px] text-zinc-600">
        <span>© {new Date().getFullYear()} Mateo Calvache · Quito, EC</span>
      </div>
    </footer>
  )
}
