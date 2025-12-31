export function Footer() {
  return (
    <footer
      id="contato"
      className="border-t border-white/5 bg-slate-950/80 py-12 text-sm text-slate-400"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-base font-semibold text-white">SolarMax®</p>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Plataforma inteligente para dimensionamento, gestão e venda de sistemas fotovoltaicos.
            Tecnologia brasileira, desenvolvida para o clima brasileiro.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm text-slate-300">
          <a href="mailto:contato@solarmax.com" className="transition hover:text-white">
            contato@solarmax.com
          </a>
          <a href="tel:+5511999999999" className="transition hover:text-white">
            +55 (11) 99999-9999
          </a>
          <p className="text-xs text-slate-500">
            Atendimento de segunda à sexta-feira, 9h às 18h.
          </p>
        </div>
      </div>
    </footer>
  );
}
