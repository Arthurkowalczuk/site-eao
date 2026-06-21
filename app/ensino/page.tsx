import Link from "next/link";
import { evaluationBreakdown, stageStats, transversalThemes } from "../data/school";

const support = [
  "Direção e financeiro",
  "Secretaria e Conselho Escolar",
  "Orientação Educacional",
  "Supervisão Escolar",
  "Biblioteca e audiovisual",
  "Alimentação e conservação",
];

export default function Ensino() {
  return (
    <div className="bg-[#f4f7f1]">
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Ensino</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">
            Uma escola ampla, organizada e presente em cada etapa.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            Ensino Fundamental e Ensino Médio distribuídos em 41 turmas e três turnos no ano letivo de 2026.
          </p>
        </div>
      </section>

      <section className="border-b border-[#0b3f2e]/10 bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 sm:px-6 md:grid-cols-3">
          {stageStats.map((stage) => (
            <article key={stage.title} className="border border-[#0b3f2e]/10 bg-[#f4f7f1] p-6">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">{stage.detail}</p>
              <h2 className="mt-3 text-2xl font-black text-slate-950">{stage.title}</h2>
              <p className="mt-2 text-lg font-black text-[#062e22]">{stage.value}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Avaliação em 2026</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">Critérios claros ao longo dos três trimestres.</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Cada trimestre totaliza 10 pontos, combinando avaliação escrita, atividades, desenvolvimento socioemocional, frequência e avaliações externas.
            </p>
            <a
              href="/documentos/instrumentos-avaliativos-2026.docx"
              target="_blank"
              className="mt-7 inline-flex min-h-12 items-center rounded-md bg-[#062e22] px-5 text-sm font-black text-white transition hover:bg-[#43874c]"
            >
              Baixar critérios completos
            </a>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#0b3f2e]/10 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[#0b3f2e]/10 bg-[#eef6e9] p-5 sm:p-6">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">Composição</p>
                <h3 className="mt-1 text-xl font-black text-[#062e22]">Pontuação trimestral</h3>
              </div>
              <p className="text-3xl font-black text-[#062e22]">10,0</p>
            </div>
            <div className="divide-y divide-[#0b3f2e]/10">
              {evaluationBreakdown.map((item) => (
                <div key={item.label} className="p-5 sm:px-6">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="font-bold text-slate-700">{item.label}</span>
                    <span className="font-black text-[#062e22]">{item.value}</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e5ebe3]">
                    <div className="h-full rounded-full bg-[#43874c]" style={{ width: item.width }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-9 grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Formação integral</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">Temas transversais de 2026.</h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              Cidadania, diversidade, ambiente e direitos humanos são trabalhados de forma interdisciplinar ao longo do calendário.
            </p>
          </div>
          <div className="grid gap-x-8 border-y border-[#0b3f2e]/10 sm:grid-cols-2 lg:grid-cols-3">
            {transversalThemes.map((theme) => (
              <article key={`${theme.date}-${theme.title}`} className="grid grid-cols-[5.25rem_1fr] gap-4 border-b border-[#0b3f2e]/10 py-5">
                <p className="text-xs font-black text-[#43874c]">{theme.date}</p>
                <div>
                  <h3 className="text-sm font-black text-slate-950">{theme.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{theme.audience}</p>
                </div>
              </article>
            ))}
          </div>
          <a href="/documentos/temas-transversais-2026.pdf" target="_blank" className="mt-6 inline-flex min-h-12 items-center rounded-md border border-[#0b3f2e]/20 px-5 text-sm font-black text-[#0b3f2e] transition hover:bg-[#0b3f2e] hover:text-white">
            Abrir normativa e cronograma
          </a>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Rede de apoio</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">Setores que mantêm a escola em movimento.</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              A organização administrativa, pedagógica e de apoio trabalha de forma integrada para acompanhar estudantes e professores.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {support.map((item, index) => (
              <div key={item} className="grid grid-cols-[2rem_1fr] items-center gap-3 border-b border-[#0b3f2e]/10 bg-white p-5 text-sm font-black text-slate-800">
                <span className="text-[#43874c]">{String(index + 1).padStart(2, "0")}</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eef6e9] py-12 text-[#0b3f2e]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-black">Estudantes e famílias</p>
            <h2 className="mt-2 text-3xl font-black leading-tight">Consulte horários, calendário e formulários.</h2>
          </div>
          <Link href="/rotina" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#0b3f2e] px-5 text-center text-sm font-black text-white transition hover:bg-[#43874c]">
            Abrir rotina escolar
          </Link>
        </div>
      </section>
    </div>
  );
}
