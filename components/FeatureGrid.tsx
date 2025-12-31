const FEATURES = [
  {
    title: "Matriz solar atualizada",
    description:
      "Integramos dados de irradiação e temperatura de 5.562 cidades brasileiras para dimensionar com precisão a geração real do sistema."
  },
  {
    title: "Simulações financeiras",
    description:
      "Analise cenários de financiamento, taxas de juros e impactos das bandeiras tarifárias no payback do projeto."
  },
  {
    title: "Biblioteca de equipamentos",
    description:
      "Compare módulos, inversores string e microinversores com eficiência, dimensões e garantias detalhadas."
  },
  {
    title: "Relatórios completos",
    description:
      "Exporte memorial descritivo com curva de geração mensal, quadro de cargas e recomendações de infraestrutura."
  },
  {
    title: "Integração CRM",
    description:
      "Sincronize leads e acompanhe o status do projeto diretamente no seu CRM em tempo real."
  },
  {
    title: "IA de proposta",
    description:
      "Gere propostas personalizadas com argumentação comercial e resumo executivo em segundos."
  }
];

export function FeatureGrid() {
  return (
    <section id="beneficios" className="mx-auto max-w-6xl px-6 py-20 lg:px-12">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-solar-200">
          Plataforma completa
        </span>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
          Do primeiro contato ao fechamento com inteligência sustentável
        </h2>
        <p className="mt-4 text-base text-slate-300">
          Reduza o tempo de orçamento, aumente a taxa de conversão e impressione seus clientes com
          dados confiáveis e projeções realistas.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60 p-8 transition hover:border-solar-300/30 hover:bg-slate-900/80"
          >
            <div className="absolute -top-20 -right-16 h-32 w-32 rounded-full bg-solar-400/10 blur-2xl transition group-hover:bg-solar-400/20" />
            <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
