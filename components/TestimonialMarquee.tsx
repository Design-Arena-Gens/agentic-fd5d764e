import classNames from "classnames";

const TESTIMONIALS = [
  {
    name: "Juliana Martins",
    role: "Diretora Comercial • SolBright Energia",
    quote:
      "Transformamos nossa operação com a plataforma. Hoje nossos orçamentos saem em menos de 10 minutos com memorial completo e assinatura digital."
  },
  {
    name: "Ricardo Nascimento",
    role: "Eng. Eletricista • SunPrime Projetos",
    quote:
      "Os cálculos são consistentes e confiáveis. Nunca tivemos uma divergência relevante entre o previsto e o medido em campo."
  },
  {
    name: "Carolina Prado",
    role: "CEO • Nexus Renováveis",
    quote:
      "A integração com o CRM nos permitiu dobrar a taxa de fechamento. Além disso, os relatórios impressionam o cliente final."
  },
  {
    name: "Thiago Moreira",
    role: "Consultor Sênior • BrightUp",
    quote:
      "Excelente para equipes de pré-venda. Dimensionamento rápido, visual intuitivo e recomendações claras para o cliente."
  }
];

export function TestimonialMarquee() {
  return (
    <section id="cases" className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900/60 via-slate-950 to-primary-900/60" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:px-12">
        <header className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-solar-200">
            Clientes satisfeitos
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
            Empresas solares em todo o Brasil confiam no SolarMax
          </h2>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              className={classNames(
                "h-full rounded-3xl border border-white/10 bg-white/5 p-8 text-white shadow-card transition hover:border-solar-300/30 hover:bg-white/10",
                index % 2 === 0 && "md:-translate-y-4"
              )}
            >
              <blockquote className="text-sm leading-relaxed text-slate-100">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                <p className="text-xs text-slate-300">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
