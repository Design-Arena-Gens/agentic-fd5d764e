import Link from "next/link";

const NAV_ITEMS = [
  { href: "#dimensionar", label: "Simulador" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#cases", label: "Cases" },
  { href: "#contato", label: "Contato" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/75 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="flex items-center gap-2 text-white">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-solar-500/20 text-lg font-bold text-solar-200">
            ☀️
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-solar-200">
              SolarMax
            </span>
            <span className="text-xs text-slate-300">Dimensionamento fotovoltaico</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-100 transition hover:border-white/30 hover:bg-white/10">
            Entrar
          </button>
          <button className="rounded-full bg-solar-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-950 transition hover:bg-solar-400">
            Criar conta
          </button>
        </div>

        <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white md:hidden">
          ☰
        </button>
      </div>
    </header>
  );
}
