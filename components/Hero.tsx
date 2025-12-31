import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute top-20 -left-24 h-[28rem] w-[28rem] rounded-full bg-solar-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-28 pt-24 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-xl">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-solar-200">
            Dimensionamento Inteligente
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            Dimensione seu sistema{" "}
            <span className="bg-gradient-to-r from-solar-300 via-solar-400 to-solar-200 bg-clip-text text-transparent">
              fotovoltaico em minutos
            </span>
          </h1>
          <p className="mt-6 text-lg text-slate-200">
            Descubra a potência ideal, quantidade de módulos, investimento estimado e tempo de
            retorno com nossa calculadora inteligente, projetada para projetos residenciais e
            comerciais no Brasil.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#dimensionar"
              className="rounded-full bg-solar-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-solar-400"
            >
              Começar agora
            </Link>
            <Link
              href="#beneficios"
              className="rounded-full border border-white/15 px-8 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
            >
              Ver benefícios
            </Link>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-6 text-slate-200">
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-400">Projetos otimizados</dt>
              <dd className="mt-2 text-2xl font-semibold text-white">+2.500</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-400">
                Economia média anual
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-white">R$ 8.400</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-400">
                Satisfação dos clientes
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-white">4,9/5</dd>
            </div>
          </dl>
        </div>
        <div className="relative flex-1 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-300">Simulação em tempo real</p>
              <p className="text-2xl font-semibold text-white">Sistema Premium 8,2 kWp</p>
            </div>
            <div className="rounded-full bg-solar-500/20 px-4 py-2 text-xs font-medium uppercase tracking-wide text-solar-100">
              12x sem juros
            </div>
          </div>
          <div className="mt-8 space-y-5">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">Potência ideal</p>
                  <p className="mt-2 text-3xl font-semibold text-solar-200">8,2 kWp</p>
                </div>
                <Image
                  src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=200&q=80"
                  alt="Placa solar"
                  width={80}
                  height={80}
                  className="h-16 w-16 rounded-xl object-cover"
                />
              </div>
              <p className="mt-4 text-sm text-slate-300">
                Capaz de gerar até 900 kWh/mês com fator de performance otimizado para região Sudeste.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                <p className="text-xs uppercase tracking-wide text-slate-400">Economia anual</p>
                <p className="mt-2 text-2xl font-semibold text-white">R$ 9.840</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                <p className="text-xs uppercase tracking-wide text-slate-400">Payback médio</p>
                <p className="mt-2 text-2xl font-semibold text-white">3,6 anos</p>
              </div>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-solar-500/10 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-solar-500/20 text-white">
              ⚡️
            </div>
            <div>
              <p className="text-sm font-medium text-white">Inteligência climática integrada</p>
              <p className="text-xs text-slate-300">
                Ajustamos automaticamente a produção estimada conforme a irradiação de cada região do
                Brasil.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
