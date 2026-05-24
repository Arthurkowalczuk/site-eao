import Link from "next/link";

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
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Comunidade</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight">
            Escola, família e estudantes participando juntos.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            A vida escolar se fortalece quando todos participam: conselho,
            famílias, estudantes, equipe pedagógica e parceiros da comunidade.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3">
          {participation.map((item) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-black leading-tight text-slate-950">
                {item.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-700">{item.text}</p>
            </article>
          ))}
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
            className="rounded-md bg-[#0b3f2e] px-5 py-3 text-center text-sm font-black text-white transition hover:bg-[#43874c]"
          >
            Abrir contato
          </Link>
        </div>
      </section>
    </div>
  );
}
