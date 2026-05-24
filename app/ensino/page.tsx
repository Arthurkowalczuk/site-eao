import Link from "next/link";

const stages = [
  {
    title: "Ensino Fundamental",
    shift: "Manhã e tarde",
    text: "Acompanhamento da aprendizagem, convivência, leitura, pesquisa e construção de autonomia.",
  },
  {
    title: "Ensino Médio",
    shift: "Manhã, tarde e noite",
    text: "Formação voltada ao projeto de vida, continuidade dos estudos, mundo do trabalho e participação social.",
  },
];

const support = [
  "Supervisão escolar",
  "Orientação educacional",
  "Biblioteca",
  "Secretaria escolar",
  "Merenda escolar",
  "Conservação e limpeza",
];

export default function Ensino() {
  return (
    <div className="bg-[#f7faf7]">
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Ensino</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight">
            Uma rotina escolar organizada para aprender melhor.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            A escola atende Ensino Fundamental e Ensino Médio, com turnos que
            acolhem diferentes necessidades da comunidade.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2">
          {stages.map((stage) => (
            <article key={stage.title} className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-black text-emerald-800">{stage.shift}</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
                {stage.title}
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-700">{stage.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black text-emerald-800">Apoio pedagógico</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              Setores que sustentam o cotidiano de estudantes e professores.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              A escola articula direção, secretaria, conselho escolar, equipe
              pedagógica e serviços de apoio para manter a vida escolar em
              movimento.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {support.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-200 bg-[#f7faf7] p-5 text-sm font-black text-slate-800"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eef6e9] py-12 text-[#0b3f2e]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-black">Famílias e estudantes</p>
            <h2 className="mt-2 text-3xl font-black leading-tight">
              Precisa confirmar horários ou documentos?
            </h2>
          </div>
          <Link
            href="/contato"
            className="rounded-md bg-[#0b3f2e] px-5 py-3 text-center text-sm font-black text-white transition hover:bg-[#43874c]"
          >
            Fale com a escola
          </Link>
        </div>
      </section>
    </div>
  );
}
