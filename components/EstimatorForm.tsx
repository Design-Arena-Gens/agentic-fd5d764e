'use client';

import { useMemo, useState } from "react";
import {
  ConsumptionProfile,
  DimensioningResult,
  dimensionSystem,
  getCities,
  getPeakSunHours,
  defaultCity
} from "@/lib/calculations";
import classNames from "classnames";

const formatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function formatNumber(value: number, fractionDigits = 0) {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  });
}

const PROFILE_LABELS: Record<ConsumptionProfile, string> = {
  residencial: "Residencial",
  comercial: "Comercial",
  industrial: "Industrial"
};

const initialInput = {
  monthlyConsumptionKwh: 650,
  city: defaultCity,
  roofArea: 60,
  tariff: 1.12,
  profile: "residencial" as ConsumptionProfile
};

export function EstimatorForm() {
  const [input, setInput] = useState(initialInput);
  const [result, setResult] = useState<DimensioningResult>(() => dimensionSystem(initialInput));

  const cities = useMemo(() => getCities(), []);
  const sunHours = useMemo(() => getPeakSunHours(input.city), [input.city]);

  function handleChange<T extends keyof typeof input>(field: T, value: (typeof input)[T]) {
    const next = { ...input, [field]: value };
    setInput(next);
    setResult(dimensionSystem(next));
  }

  return (
    <section
      id="dimensionar"
      className="relative mx-auto max-w-6xl rounded-3xl border border-white/10 bg-slate-950/60 px-6 py-16 backdrop-blur-lg lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Configure os dados da instalação
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Ajuste o consumo, localização e características do telhado para descobrir automaticamente
            a potência ideal do seu sistema fotovoltaico.
          </p>

          <form className="mt-10 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-slate-200">
                  Consumo mensal (kWh)
                </span>
                <input
                  type="number"
                  min={50}
                  value={input.monthlyConsumptionKwh}
                  onChange={(event) =>
                    handleChange("monthlyConsumptionKwh", Math.max(50, Number(event.target.value)))
                  }
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-solar-400 focus:ring-2 focus:ring-solar-400/40"
                />
                <span className="text-xs text-slate-400">
                  Informe a média dos últimos 12 meses da fatura de energia.
                </span>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-slate-200">Tarifa (R$/kWh)</span>
                <input
                  type="number"
                  min={0.5}
                  step="0.01"
                  value={input.tariff}
                  onChange={(event) =>
                    handleChange("tariff", Math.max(0.5, Number(event.target.value)))
                  }
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-solar-400 focus:ring-2 focus:ring-solar-400/40"
                />
                <span className="text-xs text-slate-400">
                  Use o valor total com impostos da sua fatura de energia elétrica.
                </span>
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-slate-200">Cidade</span>
              <select
                value={input.city}
                onChange={(event) => handleChange("city", event.target.value)}
                className="w-full appearance-none rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-base text-white outline-none transition focus:border-solar-400 focus:ring-2 focus:ring-solar-400/40"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <span className="text-xs text-slate-400">
                Utilizamos dados médios de irradiância solar de cada região para calcular a geração.
              </span>
            </label>

            <div className="grid gap-6 md:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-slate-200">
                  Área útil disponível (m²)
                </span>
                <input
                  type="number"
                  min={10}
                  step="1"
                  value={input.roofArea}
                  onChange={(event) =>
                    handleChange("roofArea", Math.max(10, Number(event.target.value)))
                  }
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-solar-400 focus:ring-2 focus:ring-solar-400/40"
                />
                <span className="text-xs text-slate-400">
                  Leve em consideração inclinação e sombras para estimar a área útil.
                </span>
              </label>

              <div className="flex flex-col gap-3">
                <span className="text-sm font-medium text-slate-200">
                  Perfil de consumo
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(["residencial", "comercial", "industrial"] as ConsumptionProfile[]).map(
                    (profile) => (
                      <button
                        key={profile}
                        type="button"
                        onClick={() => handleChange("profile", profile)}
                        className={classNames(
                          "rounded-2xl border px-3 py-3 text-sm font-semibold transition",
                          input.profile === profile
                            ? "border-solar-300 bg-solar-500/20 text-solar-100"
                            : "border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/20"
                        )}
                      >
                        {PROFILE_LABELS[profile]}
                      </button>
                    )
                  )}
                </div>
                <span className="text-xs text-slate-400">
                  Ajustamos o custo estimado conforme a complexidade do projeto.
                </span>
              </div>
            </div>
          </form>
        </div>

        <div className="relative rounded-3xl border border-white/10 bg-white/5 p-8 text-white shadow-card">
          <div className="absolute left-8 top-8 rounded-full border border-white/10 bg-solar-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-solar-100">
            Resultado
          </div>
          <div className="mt-10 space-y-6">
            <ResultCard
              title="Potência recomendada"
              value={`${formatNumber(result.requiredPowerKw, 2)} kWp`}
              sub={`Horas de sol pico: ${sunHours.toFixed(1)} h/dia`}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <ResultCard
                title="Módulos necessários"
                value={`${result.panelCount} unidades`}
                sub={`Área útil requerida: ${formatNumber(result.areaRequired, 1)} m²`}
              />
              <ResultCard
                title="Status da cobertura"
                value={result.roofOk ? "Área suficiente" : "Área insuficiente"}
                tone={result.roofOk ? "positive" : "warning"}
                sub={
                  result.roofOk
                    ? "Cadastro dentro dos parâmetros ideais."
                    : "Revise a área ou considere trackers."
                }
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ResultCard
                title="Investimento estimado"
                value={formatter.format(result.investment)}
              />
              <ResultCard
                title="Economia mensal"
                value={formatter.format(result.monthlySavings)}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ResultCard
                title="Payback estimado"
                value={`${result.paybackYears.toFixed(1)} anos`}
                sub="ROI acelerado com tarifas residenciais."
              />
              <ResultCard
                title="CO₂ evitado/ano"
                value={`${formatNumber(result.co2OffsetKg)} kg`}
                sub="Equivalente a +250 árvores plantadas."
              />
            </div>

            <div className="rounded-3xl border border-white/10 bg-solar-400/10 p-6">
              <p className="text-sm font-medium text-white">
                Plano personalizado pronto em poucos cliques
              </p>
              <p className="mt-3 text-sm text-slate-200">
                Exporte o estudo completo, com memorial de cálculo, curva de geração ao longo do ano e
                projeção financeira em PDF ou Excel.
              </p>
              <button className="mt-6 w-full rounded-full bg-solar-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-solar-400">
                Receber estudo detalhado
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ResultCardProps {
  title: string;
  value: string;
  sub?: string;
  tone?: "neutral" | "positive" | "warning";
}

function ResultCard({ title, value, sub, tone = "neutral" }: ResultCardProps) {
  return (
    <div
      className={classNames(
        "h-full rounded-3xl border px-5 py-6 transition",
        tone === "positive" && "border-emerald-400/30 bg-emerald-400/10 text-emerald-100",
        tone === "warning" && "border-amber-400/40 bg-amber-400/10 text-amber-100",
        tone === "neutral" && "border-white/10 bg-slate-900/60 text-white"
      )}
    >
      <p className="text-xs uppercase tracking-wide text-slate-300">{title}</p>
      <p className="mt-3 text-2xl font-semibold">{value}</p>
      {sub && <p className="mt-2 text-xs text-slate-300">{sub}</p>}
    </div>
  );
}
