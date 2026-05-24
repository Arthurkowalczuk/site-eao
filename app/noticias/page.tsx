import Link from "next/link";

const posts = [
  {
    category: "Calendário",
    title: "Calendário escolar",
    text: "Acompanhe períodos letivos, recessos, eventos pedagógicos e datas importantes divulgadas pela escola.",
    href: "/estudantes",
  },
  {
    category: "Rotina",
    title: "Horários de entrada e saída",
    text: "Confira a organização dos turnos e mantenha a rotina de chegada e saída alinhada com a escola.",
    href: "/estudantes",
  },
  {
    category: "Projetos",
    title: "Eventos sociais, esportivos e culturais",
    text: "Atividades que integram aprendizagem, convivência, protagonismo estudantil e comunidade.",
    href: "/comunidade",
  },
  {
    category: "Atendimento",
    title: "Secretaria escolar",
    text: "Canal para documentação, vida escolar, matrículas, transferências e orientações de atendimento.",
    href: "/contato",
  },
];

export default function Noticias() {
  return (
    <div className="bg-[#f7faf7]">
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Notícias e comunicados</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight">
            O que a comunidade escolar precisa acompanhar.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            Esta área reúne chamadas para comunicados oficiais, projetos e
            informações de rotina.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.title}
              href={post.href}
              className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-700 hover:shadow-md"
            >
              <p className="text-sm font-black text-emerald-800">{post.category}</p>
              <h2 className="mt-3 text-2xl font-black leading-tight text-slate-950">
                {post.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-700">{post.text}</p>
              <span className="mt-6 inline-block text-sm font-black text-emerald-800">
                Abrir
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
