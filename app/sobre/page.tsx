import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "../components/PageHero";
import { managementTeam } from "../data/school";

export const metadata: Metadata = {
  title: "A Escola | 70 Anos da Ernesto Alves",
  description:
    "Conheça a história, a equipe diretiva e a identidade da Escola Estadual Ernesto Alves de Oliveira.",
};

const timeline = [
  {
    year: "1954",
    title: "Criação oficial",
    text: "O Decreto nº 5.091, publicado em 7 de agosto, criou o Ginásio Estadual Ernesto Alves de Oliveira.",
  },
  {
    year: "1956",
    title: "Início das atividades",
    text: "Em 26 de março, a escola abriu suas portas com o diretor Oscar Jhacomeli Przbyslski, cinco professores e 104 estudantes.",
  },
  {
    year: "2000",
    title: "Nome atual",
    text: "A Portaria nº 00.109, publicada em 17 de abril, estabeleceu a denominação atual da escola.",
  },
  {
    year: "2026",
    title: "70 anos de presença",
    text: "Sete décadas de educação pública, formação humana e vínculo com a comunidade de Santa Cruz do Sul.",
  },
];

const values = [
  "Senso crítico",
  "Responsabilidade",
  "Honestidade",
  "Solidariedade",
  "Comprometimento",
  "Justiça",
  "Respeito",
  "Moral",
  "Ética",
];

const principles = [
  "Socializar o estudante e prepará-lo para relações pessoais e profissionais.",
  "Motivar a busca por metas, objetivos e um projeto de vida.",
  "Fortalecer o senso crítico, a autonomia e a participação.",
  "Formar cidadãos conscientes de seus direitos e deveres.",
  "Promover ensino de qualidade em todas as áreas do conhecimento.",
  "Integrar família, escola e comunidade.",
];

const patronFacts = [
  {
    year: "1861",
    text: "Nasceu em 21 de outubro, em Rio Pardo, no Rio Grande do Sul.",
  },
  {
    year: "1883",
    text: "Formou-se em Direito e passou a atuar na advocacia e no jornalismo em Porto Alegre.",
  },
  {
    year: "1888-89",
    text: "Dirigiu A Federação, jornal republicano e abolicionista.",
  },
  {
    year: "1890",
    text: "Atuou na Instrução Pública do Estado e foi eleito deputado à Constituinte Nacional.",
  },
];

export default function Sobre() {
  return (
    <div className="bg-[#f7faf7]">
      <PageHero
        label="A escola"
        title="70 anos de educação pública e presença na comunidade."
        description="Uma trajetória iniciada em 1956, construída por estudantes, profissionais, famílias e gerações de Santa Cruz do Sul."
        image="/images/escola/campus-frente-01.jpg"
        imageAlt="Fachada e pátio da Escola Ernesto Alves"
        imagePosition="center 48%"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="relative min-h-[390px] overflow-hidden rounded-lg sm:min-h-[500px]">
            <Image
              src="/images/escola/campus-frente-01.jpg"
              alt="Fachada e pátio da Escola Estadual Ernesto Alves de Oliveira"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 rounded-md bg-[#062e22] px-5 py-4 text-white shadow-xl">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#8fbd58]">
                Desde
              </p>
              <p className="mt-1 text-4xl font-black leading-none">1956</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">
              Nossa história
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">
              Do Ginásio Estadual à escola que a cidade conhece hoje.
            </h2>
            <div className="mt-6 grid gap-4 text-base leading-8 text-slate-700">
              <p>
                Tradicionalmente conhecida como Colégio Estadual, a Ernesto
                Alves iniciou suas atividades em 26 de março de 1956. Naquele
                primeiro ano, 104 estudantes foram recebidos por uma equipe
                formada pelo diretor e cinco professores.
              </p>
              <p>
                Ao longo das décadas, a instituição ampliou sua estrutura e
                acompanhou as transformações da educação pública, mantendo o
                compromisso com aprendizagem, inclusão e formação humana.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-md border border-[#0b3f2e]/10 bg-white p-4">
                <p className="text-3xl font-black text-[#0b3f2e]">104</p>
                <p className="mt-1 text-xs font-black uppercase leading-5 text-slate-500">
                  estudantes no início
                </p>
              </div>
              <div className="rounded-md border border-[#0b3f2e]/10 bg-white p-4">
                <p className="text-3xl font-black text-[#0b3f2e]">70</p>
                <p className="mt-1 text-xs font-black uppercase leading-5 text-slate-500">
                  anos de história
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-9">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">
              Linha do tempo
            </p>
            <h2 className="mt-3 text-3xl font-black text-slate-950">
              Marcos que construíram a identidade da escola.
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-4">
            {timeline.map((item) => (
              <article
                key={item.year}
                className="relative border border-[#0b3f2e]/10 bg-[#f4f7f1] p-6"
              >
                <p className="text-3xl font-black text-[#0b3f2e]">{item.year}</p>
                <h3 className="mt-4 text-lg font-black text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-3">
          <article className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">
              O que fazemos
            </p>
            <h2 className="mt-3 text-2xl font-black text-slate-950">Missão</h2>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              Formar seres humanos sujeitos transformadores da sociedade,
              promovendo desenvolvimento intelectual, cognitivo e afetivo,
              socialização, humanização e inclusão.
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">
              Onde queremos chegar
            </p>
            <h2 className="mt-3 text-2xl font-black text-slate-950">Visão</h2>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              Ser referência para todos, sem diferenciação social, étnica ou
              cultural, com democracia e justiça promovendo liberdade e
              qualidade de vida.
            </p>
          </article>
          <article className="rounded-lg bg-[#062e22] p-7 text-white shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#8fbd58]">
              Como educamos
            </p>
            <h2 className="mt-3 text-2xl font-black">Filosofia</h2>
            <p className="mt-4 text-sm leading-7 text-white/72">
              Formar pessoas solidárias, críticas, honestas, livres,
              participativas, competentes, autônomas e democráticas,
              comprometidas com sua saúde, a ecologia e seu projeto de vida.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-[#eef6e9] py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">
              Valores
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              Princípios vividos na rotina escolar.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {values.map((value) => (
              <div
                key={value}
                className="flex min-h-16 items-center border border-[#0b3f2e]/10 bg-white px-4 text-sm font-black text-slate-800 shadow-sm"
              >
                {value}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">
              Compromissos pedagógicos
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              A escola que queremos construir todos os dias.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <div
                key={principle}
                className="grid grid-cols-[2rem_1fr] gap-3 rounded-md border border-slate-200 p-5"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#43874c] text-xs font-black text-white">
                  {index + 1}
                </span>
                <p className="text-sm font-bold leading-6 text-slate-700">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#062e22] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-[#8fbd58]">
                O patrono
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight">
                Ernesto Alves de Oliveira
              </h2>
              <p className="mt-5 text-sm leading-7 text-white/70">
                Rio-pardense, advogado, jornalista e personagem do movimento
                republicano, teve atuação marcante na imprensa, na política e
                na organização da instrução pública do Rio Grande do Sul.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {patronFacts.map((fact) => (
                <article key={fact.year} className="border-l border-white/20 bg-white/[0.04] p-5">
                  <p className="text-2xl font-black text-[#b7d889]">{fact.year}</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">{fact.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[1fr_1fr_1fr]">
          <div className="rounded-lg bg-[#eef6e9] p-6 text-[#0b3f2e] lg:col-span-1">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">
              Modalidades
            </p>
            <h2 className="mt-3 text-2xl font-black">Ensino Fundamental</h2>
            <p className="mt-3 text-sm leading-7 text-[#0b3f2e]/70">18 turmas nos turnos da manhã e tarde.</p>
          </div>
          <div className="rounded-lg bg-[#eef6e9] p-6 text-[#0b3f2e] lg:col-span-1">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">
              Modalidades
            </p>
            <h2 className="mt-3 text-2xl font-black">Ensino Médio</h2>
            <p className="mt-3 text-sm leading-7 text-[#0b3f2e]/70">
              23 turmas nos turnos da manhã, tarde e noite.
            </p>
          </div>
          <div className="rounded-lg border border-[#0b3f2e]/10 p-6">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">
              Organização
            </p>
            <h2 className="mt-3 text-2xl font-black text-slate-950">1.226 estudantes</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Uma comunidade atendida por direção, secretaria, conselho escolar,
              orientação, supervisão e setores de apoio.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f7f1] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">
            Equipe diretiva
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
            Liderança próxima da rotina escolar.
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[340px] overflow-hidden rounded-lg bg-[#062e22] sm:min-h-[430px]">
              <Image
                src="/images/escola/equipe-diretiva-2026.jpg"
                alt="Equipe diretiva da Escola Ernesto Alves de Oliveira em 2026"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-contain"
              />
            </div>
            <div className="divide-y divide-[#0b3f2e]/10 border-y border-[#0b3f2e]/10 bg-white">
              {managementTeam.map((person, index) => (
                <article key={person.name} className="grid grid-cols-[2rem_1fr] gap-4 p-4 sm:p-5">
                  <span className="text-xs font-black text-[#43874c]">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-base font-black text-slate-950">{person.name}</h3>
                    <p className="mt-1 text-sm font-bold text-[#43874c]">{person.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
