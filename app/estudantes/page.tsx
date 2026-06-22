import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import SchoolIcon, { type SchoolIconName } from "../components/SchoolIcon";

export const metadata: Metadata = {
  title: "Estudantes e Famílias | Escola Ernesto Alves",
  description:
    "Acesse rotina, cardápio, documentos, avaliações e informações para estudantes e famílias da Escola Ernesto Alves.",
};

const services = [
  {
    eyebrow: "Dia a dia",
    title: "Rotina escolar",
    text: "Entrada, saída, períodos de aula e calendário letivo.",
    href: "/rotina",
    icon: "clock" as SchoolIconName,
  },
  {
    eyebrow: "Alimentação",
    title: "Cardápio 2026",
    text: "Refeições organizadas por semana e dia.",
    href: "/cardapio",
    icon: "meal" as SchoolIconName,
  },
  {
    eyebrow: "Arquivos oficiais",
    title: "Documentos",
    text: "Formulários, horários e calendário para consulta.",
    href: "/documentos",
    icon: "document" as SchoolIconName,
  },
  {
    eyebrow: "Atendimento",
    title: "Secretaria",
    text: "Telefones, WhatsApp, endereço e orientações.",
    href: "/contato",
    icon: "phone" as SchoolIconName,
  },
];

const commitments = [
  {
    number: "01",
    title: "Frequência",
    text: "A presença regular sustenta a aprendizagem e a participação em cada componente curricular.",
  },
  {
    number: "02",
    title: "Pontualidade",
    text: "Chegar antes do sinal organiza a rotina, respeita a turma e evita a perda de atividades.",
  },
  {
    number: "03",
    title: "Aprendizagem",
    text: "Estudo, responsabilidade e diálogo formam um percurso escolar mais consistente.",
  },
];

const uniformReasons = [
  "Fortalece identidade e pertencimento",
  "Promove igualdade entre estudantes",
  "Contribui para segurança e identificação",
  "Facilita a rotina das famílias",
  "Demonstra cuidado e respeito com a escola",
];

export default function Estudantes() {
  return (
    <div className="bg-[#f4f7f1]">
      <PageHero
        label="Estudantes e famílias"
        title="Tudo o que ajuda a acompanhar o ano letivo."
        description="Informações oficiais sobre rotina, alimentação, documentos, calendário e convivência escolar."
        image="/images/escola/campus-jardim.jpg"
        imageAlt="Jardim e área de convivência da Escola Ernesto Alves"
        imagePosition="center 58%"
      />

      <section className="border-b border-[#0b3f2e]/10 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-[#8fbd58] text-sm font-black text-[#062e22]">
              27<br />JUN
            </span>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">Próximo destaque</p>
              <p className="mt-1 text-xl font-black text-slate-950">Festa Junina da escola</p>
            </div>
          </div>
          <Link href="/noticias" className="inline-flex min-h-11 items-center text-sm font-black text-[#0b3f2e] hover:text-[#43874c]">
            Ver agenda escolar →
          </Link>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Acesso rápido</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">Comece pelo que você precisa agora.</h2>
          </div>
          <div className="grid overflow-hidden border border-[#0b3f2e]/10 bg-white md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <Link
                key={service.href}
                href={service.href}
                className={[
                  "group relative min-h-60 p-6 transition hover:bg-[#eef6e9]",
                  index < services.length - 1 ? "border-b border-[#0b3f2e]/10 xl:border-b-0 xl:border-r" : "",
                  index === 1 ? "md:border-r-0 xl:border-r" : "md:border-r",
                ].join(" ")}
              >
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-[#eef6e9] text-[#0b3f2e] transition group-hover:bg-[#0b3f2e] group-hover:text-white">
                  <SchoolIcon name={service.icon} className="h-6 w-6" />
                </span>
                <p className="mt-8 text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">{service.eyebrow}</p>
                <h3 className="mt-2 text-2xl font-black text-slate-950">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{service.text}</p>
                <span className="mt-6 inline-block text-sm font-black text-[#0b3f2e]">Acessar →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#062e22] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-[#8fbd58]">Compromisso</p>
              <h2 className="mt-3 text-3xl font-black leading-tight">Três atitudes que sustentam a vida escolar.</h2>
              <p className="mt-4 text-sm leading-7 text-white/65">
                A escola, a família e o estudante compartilham responsabilidades ao longo do processo de aprendizagem.
              </p>
            </div>
            <div className="grid divide-y divide-white/12 border-y border-white/12 md:grid-cols-3 md:divide-x md:divide-y-0">
              {commitments.map((item) => (
                <article key={item.number} className="p-6">
                  <p className="text-sm font-black text-[#8fbd58]">{item.number}</p>
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="relative min-h-[380px] overflow-hidden rounded-lg sm:min-h-[460px]">
            <Image
              src="/images/escola/campus-jardim.jpg"
              alt="Jardim e área de convivência da Escola Ernesto Alves de Oliveira"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 bg-[#062e22]/94 p-5 text-white backdrop-blur-sm">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#8fbd58]">Convivência</p>
              <p className="mt-2 text-lg font-black">Cuidar da escola também é cuidar de quem convive nela.</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Uso do uniforme</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">Identidade, segurança e pertencimento.</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              O uniforme da escola ou fornecido pelo Governo faz parte da rotina e ajuda a construir um ambiente mais organizado.
            </p>
            <div className="mt-7 grid gap-3">
              {uniformReasons.map((reason) => (
                <div key={reason} className="flex items-center gap-3 border-b border-[#0b3f2e]/10 pb-3 text-sm font-bold text-slate-700">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#43874c]" />
                  {reason}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-[#eef6e9] p-7 text-[#062e22]">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">Avaliações</p>
            <h2 className="mt-3 text-2xl font-black">Perdeu uma avaliação?</h2>
            <p className="mt-4 text-sm leading-7 text-[#0b3f2e]/70">
              O requerimento precisa ser preenchido e acompanhado do atestado ou da justificativa da ausência.
            </p>
            <a
              href="/documentos/requerimento-avaliacao-atrasada-2026.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-12 items-center rounded-md bg-[#062e22] px-5 text-sm font-black text-white transition hover:bg-[#43874c]"
            >
              Abrir requerimento
            </a>
          </div>
          <div className="grid gap-5 bg-white p-7 sm:grid-cols-[1fr_220px] sm:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">Anos iniciais</p>
              <h2 className="mt-3 text-2xl font-black text-slate-950">Horário da pracinha no recreio</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                A organização semanal das turmas 11, 21, 31, 12, 22 e 32 está disponível para consulta.
              </p>
            </div>
            <a
              href="/images/escola/horario-pracinha-2026.jpg"
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir imagem ampliada do horário da pracinha"
              className="relative aspect-[4/3] overflow-hidden border border-[#0b3f2e]/10 bg-white"
            >
              <Image src="/images/escola/horario-pracinha-2026.jpg" alt="Horário da pracinha no recreio para os anos iniciais" fill sizes="220px" className="object-contain p-2" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
