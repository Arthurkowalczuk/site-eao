import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { accessSchedules, calendarEvents, trimesterDates } from "../data/school";
import ScheduleExplorer from "./ScheduleExplorer";

export const metadata: Metadata = {
  title: "Rotina Escolar 2026 | Ernesto Alves de Oliveira",
  description:
    "Horários de entrada, saída, períodos, calendário e informações da rotina escolar de 2026.",
};

const scheduleImages = [
  {
    src: "/images/escola/horarios-fundamental-manha-01.jpg",
    alt: "Horários das turmas do Ensino Fundamental no turno da manhã, parte 1",
    title: "Fundamental manhã - parte 1",
  },
  {
    src: "/images/escola/horarios-fundamental-manha-02.jpg",
    alt: "Horários das turmas do Ensino Fundamental no turno da manhã, parte 2",
    title: "Fundamental manhã - parte 2",
  },
  {
    src: "/images/escola/horarios-fundamental-tarde.jpg",
    alt: "Horários das turmas do Ensino Fundamental no turno da tarde",
    title: "Fundamental tarde",
  },
  {
    src: "/images/escola/aulas-assincronas-noturno-2026.jpg",
    alt: "Componentes das aulas assíncronas do Ensino Médio noturno",
    title: "Aulas assíncronas do noturno",
  },
  {
    src: "/images/escola/educacao-fisica-ginasio.jpg",
    alt: "Horários de Educação Física dos anos iniciais e do ginásio",
    title: "Educação Física no ginásio",
  },
  {
    src: "/images/escola/educacao-fisica-patio.jpg",
    alt: "Horários de Educação Física dos anos iniciais no pátio",
    title: "Educação Física no pátio",
  },
  {
    src: "/images/escola/siglas-componentes-2026.jpg",
    alt: "Lista de siglas dos componentes curriculares de 2026",
    title: "Siglas dos componentes",
  },
];

export default function RotinaPage() {
  return (
    <div className="bg-[#f4f7f1]">
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Rotina escolar 2026</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">
            Horários e datas importantes, sem precisar procurar em vários avisos.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            Consulte entrada e saída, períodos de aula, calendário letivo e materiais oficiais em um só lugar.
          </p>
        </div>
      </section>

      <section className="border-b border-[#0b3f2e]/10 bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2 px-4 sm:px-6">
          {[
            ["18/02", "Início das aulas"],
            ["202", "Dias letivos"],
            ["18/12", "Término das aulas"],
          ].map(([value, label]) => (
            <div key={label} className="border border-[#0b3f2e]/10 bg-[#f4f7f1] p-4 sm:p-5">
              <p className="text-xl font-black text-[#062e22] sm:text-3xl">{value}</p>
              <p className="mt-1 text-[10px] font-black uppercase leading-4 text-slate-500 sm:text-xs">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Portões</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">Entrada e saída por turno</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Chegar antes do fechamento do portão ajuda a manter a pontualidade e o início organizado das aulas.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {accessSchedules.map((schedule) => (
              <article key={schedule.shift} className="overflow-hidden rounded-lg border border-[#0b3f2e]/10 bg-white shadow-sm">
                <div className="bg-[#062e22] px-5 py-5 text-white">
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-[#8fbd58]">Turno</p>
                  <h3 className="mt-1 text-2xl font-black">{schedule.shift}</h3>
                  <p className="mt-2 text-xs text-white/60">{schedule.gate}</p>
                </div>
                <div className="grid gap-5 p-5">
                  <div>
                    <p className="text-xs font-black uppercase text-[#43874c]">Entrada</p>
                    <div className="mt-3 grid gap-2">
                      {schedule.entry.map((item) => (
                        <div key={item.time} className="grid grid-cols-[3.5rem_1fr] gap-3 text-sm">
                          <span className="font-black tabular-nums text-[#062e22]">{item.time}</span>
                          <span className="leading-5 text-slate-600">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-slate-100 pt-5">
                    <p className="text-xs font-black uppercase text-[#43874c]">Saída</p>
                    <div className="mt-3 grid gap-2">
                      {schedule.exit.map((item) => (
                        <div key={item.time} className="grid grid-cols-[3.5rem_1fr] gap-3 text-sm">
                          <span className="font-black tabular-nums text-[#062e22]">{item.time}</span>
                          <span className="leading-5 text-slate-600">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a
            href="/documentos/horarios-portoes-2026.pdf"
            target="_blank"
            className="mt-6 inline-flex min-h-12 items-center rounded-md border border-[#0b3f2e]/20 px-5 text-sm font-black text-[#0b3f2e] transition hover:bg-[#0b3f2e] hover:text-white"
          >
            Abrir logística oficial dos portões
          </a>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ScheduleExplorer />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#43874c]">Calendário escolar</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">O ano letivo em três trimestres.</h2>
            <div className="mt-6 grid gap-3">
              {trimesterDates.map((item) => (
                <div key={item.title} className="border border-[#0b3f2e]/10 bg-white p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-black text-slate-950">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{item.period}</p>
                    </div>
                    <span className="text-xs font-black uppercase text-[#43874c]">{item.days}</span>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="/documentos/calendario-escolar-2026.pdf"
              target="_blank"
              className="mt-6 inline-flex min-h-12 items-center rounded-md bg-[#062e22] px-5 text-sm font-black text-white transition hover:bg-[#43874c]"
            >
              Abrir calendário completo
            </a>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.12em] text-slate-500">Datas em destaque</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {calendarEvents.slice(4).map((event) => (
                <div key={`${event.date}-${event.title}`} className="grid grid-cols-[5.25rem_1fr] gap-4 border-b border-[#0b3f2e]/10 bg-white p-4">
                  <span className="font-black text-[#43874c]">{event.date}</span>
                  <span>
                    <span className="block text-sm font-black text-slate-950">{event.title}</span>
                    <span className="mt-1 block text-xs text-slate-500">{event.category}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#062e22] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-[#8fbd58]">Horários das turmas</p>
              <h2 className="mt-3 text-3xl font-black">Consulte os quadros oficiais.</h2>
            </div>
            <Link href="/documentos" className="inline-flex min-h-11 items-center text-sm font-black uppercase text-[#b7d889]">Ver todos os documentos</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scheduleImages.map((item) => (
              <a key={item.src} href={item.src} target="_blank" className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.05]">
                <div className="relative aspect-[4/3] overflow-hidden bg-white">
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-contain p-2 transition duration-300 group-hover:scale-[1.025]" />
                </div>
                <p className="p-4 text-sm font-black">{item.title}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
