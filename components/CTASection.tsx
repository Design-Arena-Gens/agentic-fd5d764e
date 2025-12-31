export function CTASection() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24 text-center lg:px-12">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-primary-900/80 via-primary-800/70 to-primary-900/80 px-6 py-14 shadow-card sm:px-16">
        <div className="absolute -top-20 right-10 h-48 w-48 rounded-full bg-solar-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-16 h-56 w-56 rounded-full bg-primary-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Inicie hoje mesmo seu próximo projeto fotovoltaico
          </h2>
          <p className="mt-4 text-base text-slate-200">
            Tenha acesso às ferramentas que os líderes do setor usam para vender, projetar e entregar
            sistemas solares com rapidez e transparência.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="w-full rounded-full bg-solar-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-solar-400 sm:w-auto">
              Fazer teste gratuito
            </button>
            <button className="w-full rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10 sm:w-auto">
              Agendar demonstração
            </button>
          </div>
          <p className="mt-6 text-xs text-slate-400">
            Sem cartão de crédito • Cancelamento a qualquer momento • Suporte técnico especializado
          </p>
        </div>
      </div>
    </section>
  );
}
