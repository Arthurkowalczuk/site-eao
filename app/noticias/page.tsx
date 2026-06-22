import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import { calendarEvents } from "../data/school";

export const metadata: Metadata = {
  title: "Agenda Escolar 2026 | Escola Ernesto Alves",
  description:
    "Consulte eventos, reuniões, recessos e datas oficiais do calendário escolar de 2026.",
};

export default function Noticias() {
  return (
    <div className="bg-[#f4f7f1]">
      <PageHero
        label="Agenda e comunicados"
        title="Datas que movimentam a comunidade escolar em 2026."
        description="Eventos, reuniões, atividades e marcos do calendário oficial da escola."
        image="/images/escola/campus-frente-02.jpg"
        imageAlt="Fachada e área externa da Escola Ernesto Alves"
        imagePosition="center 64%"
      />

      <section className="border-b border-[#0b3f2e]/10 bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative min-h-[330px] overflow-hidden rounded-lg sm:min-h-[430px]">
            <Image
              src="/images/escola/campus-frente-02.jpg"
              alt="Fachada da Escola Ernesto Alves de Oliveira"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">27 de junho</p>
            <h2 className="mt-3 text-4xl font-black leading-tight text-slate-950">Festa Junina da escola</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              Um encontro da comunidade escolar previsto no calendário de 2026, reunindo estudantes, famílias e equipe.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contato" className="inline-flex min-h-12 items-center rounded-md bg-[#062e22] px-5 text-sm font-black text-white transition hover:bg-[#43874c]">
                Falar com a escola
              </Link>
              <a href="/documentos/calendario-escolar-2026.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-md border border-[#0b3f2e]/20 px-5 text-sm font-black text-[#0b3f2e] transition hover:bg-[#eef6e9]">
                Calendário completo
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.32fr_0.68fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Agenda anual</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">Principais datas de 2026</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              A programação pode receber ajustes. Comunicados específicos da escola prevalecem sobre este resumo.
            </p>
          </div>
          <div className="divide-y divide-[#0b3f2e]/10 border-y border-[#0b3f2e]/10 bg-white">
            {calendarEvents.map((event) => (
              <article key={`${event.date}-${event.title}`} className="grid grid-cols-[5.5rem_1fr] gap-5 p-5 sm:grid-cols-[7rem_1fr_auto] sm:items-center sm:px-7">
                <p className="text-sm font-black text-[#43874c]">{event.date}</p>
                <h3 className="text-base font-black text-slate-950">{event.title}</h3>
                <p className="col-start-2 mt-1 text-xs font-bold uppercase tracking-[0.08em] text-slate-400 sm:col-start-auto sm:mt-0">{event.category}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#062e22] py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-black text-[#8fbd58]">Acompanhe a rotina escolar</p>
            <h2 className="mt-2 text-2xl font-black">Horários, trimestres e documentos em um só lugar.</h2>
          </div>
          <Link href="/rotina" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#8fbd58] px-6 text-sm font-black text-[#062e22] transition hover:bg-white">
            Abrir rotina escolar
          </Link>
        </div>
      </section>
    </div>
  );
}
