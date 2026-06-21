import type { Metadata } from "next";
import Link from "next/link";
import { schoolDocuments } from "../data/school";

export const metadata: Metadata = {
  title: "Documentos e Formulários | Ernesto Alves de Oliveira",
  description: "Documentos, formulários, horários e calendário escolar de 2026.",
};

function Arrow() {
  return <span aria-hidden="true" className="text-lg leading-none">↗</span>;
}

export default function DocumentosPage() {
  const familyDocuments = schoolDocuments.filter((item) => item.audience === "Estudantes e famílias");
  const communityDocuments = schoolDocuments.filter((item) => item.audience === "Comunidade escolar");

  return (
    <div className="bg-[#f4f7f1]">
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Documentos e formulários</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">
            Arquivos oficiais organizados para encontrar sem demora.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            Calendário, horários, cardápio, formulários e orientações pedagógicas do ano letivo de 2026.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.34fr_0.66fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Acesso principal</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">Para estudantes e famílias</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Consulte sempre a versão publicada aqui. Em caso de dúvida, confirme a orientação com a secretaria.
              </p>
            </div>
            <div className="divide-y divide-[#0b3f2e]/10 border-y border-[#0b3f2e]/10 bg-white">
              {familyDocuments.map((document) => (
                <a
                  key={document.href}
                  href={document.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid min-h-28 grid-cols-[3.25rem_1fr_auto] items-center gap-4 px-4 py-5 transition hover:bg-[#eef6e9] sm:px-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-[#062e22] text-[10px] font-black text-white">
                    {document.format}
                  </span>
                  <span>
                    <span className="block text-base font-black text-slate-950">{document.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">{document.description}</span>
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-[#0b3f2e]/15 text-[#0b3f2e] transition group-hover:border-[#43874c] group-hover:bg-[#43874c] group-hover:text-white">
                    <Arrow />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#0b3f2e]/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Área pedagógica</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950">Orientações da comunidade escolar</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {communityDocuments.map((document) => (
              <a
                key={document.href}
                href={document.href}
                target="_blank"
                rel="noreferrer"
                className="group border border-[#0b3f2e]/10 bg-[#f4f7f1] p-6 transition duration-150 hover:border-[#43874c]/35 hover:bg-[#eef6e9]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">{document.format}</p>
                    <h3 className="mt-2 text-xl font-black text-slate-950">{document.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{document.description}</p>
                  </div>
                  <Arrow />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-black text-[#43874c]">Não encontrou o que precisa?</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">A secretaria orienta sobre documentos e prazos.</h2>
          </div>
          <Link href="/contato" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#062e22] px-6 text-sm font-black text-white transition hover:bg-[#43874c]">
            Falar com a secretaria
          </Link>
        </div>
      </section>
    </div>
  );
}
