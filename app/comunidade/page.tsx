import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import SchoolIcon from "../components/SchoolIcon";

export const metadata: Metadata = {
  title: "Comunidade Escolar | Escola Ernesto Alves",
  description:
    "Conheça os espaços de participação, projetos e iniciativas que aproximam escola, estudantes e famílias.",
};

const participation = [
  {
    title: "Conselho Escolar",
    text: "Espaço de participação que acompanha decisões e fortalece a gestão democrática.",
  },
  {
    title: "CPM",
    text: "Círculo de Pais e Mestres aproximando famílias das necessidades e projetos da escola.",
  },
  {
    title: "Grêmio Estudantil",
    text: "Protagonismo dos estudantes em ações, diálogos e iniciativas da vida escolar.",
  },
];

const projects = [
  "Integração entre escola e famílias",
  "Eventos esportivos",
  "Ações sociais e culturais",
  "Projetos pedagógicos e parcerias",
];

export default function Comunidade() {
  return (
    <div className="bg-[#f7faf7]">
      <PageHero
        label="Comunidade"
        title="Escola, família e estudantes participando juntos."
        description="A vida escolar se fortalece quando todos participam: conselho, famílias, estudantes, equipe pedagógica e parceiros da comunidade."
        image="/images/escola/campus-caminho.jpg"
        imageAlt="Caminho arborizado no pátio da Escola Ernesto Alves"
        imagePosition="center 54%"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
          <div className="relative min-h-[360px] overflow-hidden rounded-lg sm:min-h-[420px]">
            <Image
              src="/images/escola/campus-caminho.jpg"
              alt="Caminho arborizado no pátio da Escola Ernesto Alves"
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover"
            />
          </div>
          <div className="divide-y divide-[var(--color-border)]">
            {participation.map((item) => (
              <article
                key={item.title}
                className="grid grid-cols-[2.75rem_1fr] gap-4 py-6 first:pt-0 last:pb-0 lg:first:pt-6 lg:last:pb-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--color-canvas)] text-[var(--color-eao-leaf)]">
                  <SchoolIcon name="users" />
                </span>
                <div>
                  <h2 className="text-xl font-black text-[var(--color-ink)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-base leading-7 text-[var(--color-muted-ink)]">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black text-emerald-800">Projetos e eventos</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              A escola também acontece fora da sala de aula.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              Ações culturais, esportivas e sociais criam experiências de
              convivência e fortalecem vínculos entre estudantes e comunidade.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project}
                className="rounded-lg border border-slate-200 bg-[#f7faf7] p-5 text-sm font-black text-slate-800"
              >
                {project}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eef6e9] py-12 text-[#0b3f2e]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-black">Participação</p>
            <h2 className="mt-2 text-3xl font-black leading-tight">
              Quer falar com a escola sobre projetos ou comunidade?
            </h2>
          </div>
          <Link
            href="/contato"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#0b3f2e] px-5 py-3 text-center text-sm font-black text-white transition duration-200 active:scale-[.98] hover:bg-[#43874c]"
          >
            Abrir contato
          </Link>
        </div>
      </section>
    </div>
  );
}
