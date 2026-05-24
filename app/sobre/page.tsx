import Image from "next/image";

const values = [
  "Senso crítico",
  "Responsabilidade",
  "Honestidade",
  "Solidariedade",
  "Comprometimento",
  "Justiça",
  "Respeito",
  "Ética",
];

const team = [
  {
    name: "Janaína Andréa Halmenschlager Venzon",
    role: "Diretora",
    text: "Na escola desde 1998, atuou como professora, supervisora e vice-diretora.",
  },
  { name: "Fernanda Paz Goldschmidt", role: "Vice-diretora manhã", text: "Atendimento e acompanhamento do turno da manhã." },
  { name: "Marlei Eliane Tuchtenhagen", role: "Vice-diretora tarde", text: "Atendimento e acompanhamento do turno da tarde." },
  { name: "Luciano Becker Pedroso", role: "Vice-diretor noite", text: "Atendimento e acompanhamento do turno da noite." },
];

export default function Sobre() {
  return (
    <div className="bg-[#f7faf7]">
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">A escola</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight">
            Uma trajetória pública dedicada à formação humana.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            Conheça a história, a missão e os valores que orientam a Escola
            Estadual de Ensino Médio Ernesto Alves de Oliveira.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden rounded-lg">
            <Image
              src="/escola.jpeg"
              alt="Fachada da Escola Estadual Ernesto Alves de Oliveira"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-black text-emerald-800">Desde 1956</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              Do Ginásio Estadual ao Ernesto Alves que a comunidade conhece.
            </h2>
            <div className="mt-5 grid gap-4 text-base leading-8 text-slate-700">
              <p>
                A escola iniciou suas atividades em 26 de março de 1956, com
                104 estudantes matriculados. Ao longo de sua história, recebeu
                diferentes denominações até chegar ao nome atual.
              </p>
              <p>
                O patrono Ernesto Alves de Oliveira foi jornalista, advogado e
                deputado constituinte, lembrado por sua presença no cenário
                político nacional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-3">
          <article className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-xl font-black text-slate-950">Missão</h2>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              Formar seres humanos sujeitos transformadores da sociedade,
              oportunizando desenvolvimento intelectual, cognitivo e afetivo.
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-xl font-black text-slate-950">Visão</h2>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              Ser referência para todos, sem diferenciação social, étnica ou
              cultural, com democracia, justiça e qualidade de vida.
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 p-6">
            <h2 className="text-xl font-black text-slate-950">Filosofia</h2>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              Desenvolver cidadãos solidários, críticos, livres, participativos,
              autônomos e comprometidos com seu projeto de vida.
            </p>
          </article>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black text-emerald-800">Valores</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              Princípios que aparecem no convívio diário.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value}
                className="rounded-lg border border-emerald-950/10 bg-white p-4 text-sm font-black text-slate-800 shadow-sm"
              >
                {value}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#062e22] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Equipe diretiva</p>
          <h2 className="mt-3 text-3xl font-black leading-tight">
            Liderança próxima da rotina escolar.
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-4">
            {team.map((person) => (
              <article key={person.name} className="rounded-lg border border-white/10 bg-white/5 p-5">
                <h3 className="text-lg font-black">{person.name}</h3>
                <p className="mt-2 text-sm font-bold text-[#8fbd58]">{person.role}</p>
                <p className="mt-3 text-sm leading-6 text-white/70">{person.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
