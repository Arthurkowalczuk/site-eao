import Link from "next/link";

const guidance = [
  {
    title: "Horários",
    text: "Confira com a secretaria os horários atualizados de entrada, saída, recreio e atividades especiais.",
  },
  {
    title: "Vida escolar",
    text: "Mantenha dados de contato atualizados e acompanhe recados oficiais da escola.",
  },
  {
    title: "Convivência",
    text: "Respeito, responsabilidade e cuidado com o patrimônio escolar fazem parte da rotina coletiva.",
  },
  {
    title: "Documentos",
    text: "Solicitações de atestados, transferências e registros devem ser encaminhadas à secretaria.",
  },
];

export default function Estudantes() {
  return (
    <div className="bg-[#f7faf7]">
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Estudantes e famílias</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight">
            Orientações para acompanhar a rotina escolar.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            Um espaço para centralizar combinados, horários e informações úteis
            para estudantes, responsáveis e comunidade escolar.
          </p>
        </div>
      </section>

      <section className="border-b border-[#0b3f2e]/10 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid overflow-hidden rounded-lg bg-[#062e22] text-white shadow-[0_18px_45px_rgba(6,46,34,0.16)] lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="p-6 sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#8fbd58]">
                Alimentação escolar
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight">
                Veja o que será servido em cada dia do cardápio.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
                Consulte as cinco semanas do ciclo de 2026 em uma página feita
                para funcionar bem no celular.
              </p>
            </div>
            <div className="border-t border-white/10 p-5 lg:border-l lg:border-t-0 lg:p-8">
              <Link
                href="/cardapio"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#8fbd58] px-6 text-sm font-black uppercase text-[#062e22] transition hover:bg-white lg:w-auto"
              >
                Consultar cardápio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-4">
          {guidance.map((item) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-700">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-black text-emerald-800">Acompanhamento</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              Família e escola próximas durante o ano letivo.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              A participação dos responsáveis fortalece a aprendizagem, a
              permanência escolar e a convivência. Em caso de dúvidas, procure
              os canais oficiais da escola.
            </p>
          </div>
          <div className="rounded-lg bg-[#eef6e9] p-8 text-[#0b3f2e]">
            <p className="text-sm font-black">Precisa de atendimento?</p>
            <h3 className="mt-3 text-2xl font-black leading-tight">
              A secretaria orienta estudantes e responsáveis.
            </h3>
            <Link
              href="/contato"
              className="mt-7 inline-block rounded-md bg-[#0b3f2e] px-5 py-3 text-sm font-black text-white transition hover:bg-[#43874c]"
            >
              Abrir contato
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
