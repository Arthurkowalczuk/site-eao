import type { Metadata } from "next";
import CardapioExplorer from "./CardapioExplorer";

export const metadata: Metadata = {
  title: "Cardápio Escolar | Ernesto Alves de Oliveira",
  description:
    "Consulte o cardápio escolar de 2026 da Escola Estadual de Ensino Médio Ernesto Alves de Oliveira.",
};

const menuFacts = [
  { value: "5", label: "semanas no ciclo" },
  { value: "Seg-Sex", label: "dias de atendimento" },
  { value: "2026", label: "cardápio vigente" },
];

export default function CardapioPage() {
  return (
    <div className="bg-[#f4f7f1]">
      <section className="menu-hero relative overflow-hidden bg-[#062e22] py-16 text-white sm:py-20">
        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_390px] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8fbd58]">
              Alimentação escolar
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.06] sm:text-5xl">
              O cardápio da escola, fácil de consultar todos os dias.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/72">
              Veja as refeições previstas para cada dia do ciclo de 2026,
              elaborado pela Divisão de Alimentação Escolar da SEDUC/RS.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {menuFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-md border border-white/12 bg-white/[0.055] p-3 backdrop-blur sm:p-4"
              >
                <p className="text-xl font-black text-[#b7d889] sm:text-2xl">{fact.value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase leading-4 text-white/58">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-7xl">
          <CardapioExplorer />
        </div>
      </section>

      <section className="border-t border-[#0b3f2e]/10 bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black text-[#43874c]">Fonte oficial</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">
              Cardápio de turno parcial, uma refeição, emitido em 5 de janeiro de 2026.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              Documento elaborado pelo quadro técnico e pela nutricionista
              responsável da Divisão de Alimentação Escolar da SEDUC/RS.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-slate-500">
              <span>Responsável: Elaine Bif de Lagos Rodrigues, CRN-2 11258</span>
              <span>Elaboração: Duanne de Menezes Capeleto, CRN 8013</span>
              <span>Código de verificação: 26151129155dc</span>
            </div>
          </div>
          <a
            href="https://alimentacaoescolar.educacao.rs.gov.br/AreaAberta/Verificar.aspx"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#43874c] px-5 text-sm font-black text-white transition hover:bg-[#062e22]"
          >
            Verificar documento
          </a>
        </div>
      </section>
    </div>
  );
}
