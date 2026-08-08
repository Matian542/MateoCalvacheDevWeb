import { NAV } from '../data/site'

export function Header({ active = 'inicio' }: { active?: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/[.07] bg-zinc-950/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-14 py-[30px]">
        <a href="#inicio" className="font-mono text-[15px] font-bold text-zinc-50">
          M/C
        </a>
        <ul className="flex gap-8 font-mono text-[13.5px] text-zinc-300/60">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={
                  active === item.id
                    ? 'text-neon'
                    : 'transition-colors hover:text-zinc-100'
                }
              >
                {item.num} {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="font-mono text-[13px] font-medium text-white/45">
          <button type="button" className="text-white">
            ES
          </button>
          <span className="mx-1">/</span>
          <button type="button" className="transition-colors hover:text-white">
            EN
          </button>
        </div>
      </nav>
    </header>
  )
}
