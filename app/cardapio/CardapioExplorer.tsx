"use client";

import { useState } from "react";
import { schoolMenu } from "./cardapio-data";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "left" ? "h-5 w-5 rotate-180" : "h-5 w-5"}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function MealIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="M7 3v8m-3-8v5a3 3 0 0 0 6 0V3m-3 8v10M17 3v18m0-18c2.2 1.4 3 3.7 3 6.5V12h-3" />
    </svg>
  );
}

export default function CardapioExplorer() {
  const [weekIndex, setWeekIndex] = useState(0);
  const [dayIndex, setDayIndex] = useState(0);
  const currentWeek = schoolMenu[weekIndex];
  const currentDay = currentWeek.days[dayIndex];

  function moveDay(amount: number) {
    const absoluteIndex = weekIndex * 5 + dayIndex + amount;
    const normalized = Math.min(Math.max(absoluteIndex, 0), schoolMenu.length * 5 - 1);
    setWeekIndex(Math.floor(normalized / 5));
    setDayIndex(normalized % 5);
  }

  const firstDay = weekIndex === 0 && dayIndex === 0;
  const lastDay = weekIndex === schoolMenu.length - 1 && dayIndex === 4;

  return (
    <div className="overflow-hidden rounded-lg border border-[#0b3f2e]/12 bg-white shadow-[0_18px_50px_rgba(6,46,34,0.1)]">
      <div className="border-b border-[#0b3f2e]/10 bg-[#eef6e9] px-4 py-5 sm:px-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[#43874c]">
              Escolha a semana do ciclo
            </p>
            <h2 className="mt-2 text-2xl font-black text-[#062e22]">
              Cardápio-base de 2026
            </h2>
          </div>
          <div className="grid grid-cols-5 gap-1 rounded-md bg-white p-1 shadow-sm" aria-label="Semanas do cardápio">
            {schoolMenu.map((week, index) => (
              <button
                key={week.week}
                type="button"
                aria-label={`Semana ${week.week}`}
                aria-pressed={weekIndex === index}
                onClick={() => setWeekIndex(index)}
                className={[
                  "min-h-11 min-w-11 rounded-[4px] px-2 text-xs font-black uppercase transition sm:px-4",
                  weekIndex === index
                    ? "bg-[#0b3f2e] text-white shadow-sm"
                    : "text-[#0b3f2e]/65 hover:bg-[#eef6e9] hover:text-[#0b3f2e]",
                ].join(" ")}
              >
                <span className="hidden sm:inline">Semana </span>
                {week.week}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-7">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2" aria-label="Dias da semana">
          {currentWeek.days.map((day, index) => (
            <button
              key={day.short}
              type="button"
              aria-label={day.label}
              aria-pressed={dayIndex === index}
              onClick={() => setDayIndex(index)}
              className={[
                "min-h-14 rounded-md border px-1 text-center transition sm:px-3",
                dayIndex === index
                  ? "border-[#43874c] bg-[#43874c] text-white shadow-sm"
                  : "border-[#0b3f2e]/10 bg-[#f8faf7] text-[#0b3f2e] hover:border-[#43874c]/50",
              ].join(" ")}
            >
              <span className="block text-[11px] font-black uppercase sm:hidden">{day.short}</span>
              <span className="hidden text-xs font-black sm:block">{day.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
          <section
            aria-live="polite"
            className="relative overflow-hidden rounded-lg bg-[#062e22] p-5 text-white sm:p-8"
          >
            <div className="pointer-events-none absolute -right-10 -top-14 text-[180px] font-black leading-none text-white/[0.035]">
              {currentWeek.week}
            </div>
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#8fbd58] text-[#062e22]">
                  <MealIcon />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-[#8fbd58]">
                    Semana {currentWeek.week}
                  </p>
                  <h3 className="mt-1 text-2xl font-black sm:text-3xl">{currentDay.label}</h3>
                </div>
              </div>

              <div className="mt-7 grid gap-3">
                {currentDay.meals.map((meal, index) => (
                  <div
                    key={meal}
                    className="grid grid-cols-[2rem_1fr] items-start gap-3 rounded-md border border-white/10 bg-white/[0.055] p-3.5 sm:grid-cols-[2.25rem_1fr] sm:p-4"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-xs font-black text-[#b7d889]">
                      {index + 1}
                    </span>
                    <p className="pt-1 text-sm font-bold leading-6 text-white/90 sm:text-base">
                      {meal}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => moveDay(-1)}
                  disabled={firstDay}
                  className="grid h-11 w-11 place-items-center rounded-md border border-white/15 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Ver dia anterior"
                >
                  <ArrowIcon direction="left" />
                </button>
                <p className="text-center text-xs font-bold uppercase tracking-[0.08em] text-white/55">
                  1 refeição por dia
                </p>
                <button
                  type="button"
                  onClick={() => moveDay(1)}
                  disabled={lastDay}
                  className="grid h-11 w-11 place-items-center rounded-md border border-white/15 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Ver próximo dia"
                >
                  <ArrowIcon direction="right" />
                </button>
              </div>
            </div>
          </section>

          <aside className="grid content-start gap-4">
            <div className="rounded-lg border border-[#0b3f2e]/10 bg-[#f5f8f2] p-5">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#43874c]">
                Como consultar
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Selecione a semana informada pela escola e toque no dia desejado.
                O cardápio segue um ciclo de cinco semanas.
              </p>
            </div>
            <div className="rounded-lg border border-amber-900/10 bg-[#fff8e7] p-5 text-amber-950">
              <p className="text-sm font-black">Importante</p>
              <p className="mt-2 text-sm leading-6 text-amber-950/75">
                Frutas e verduras podem ser substituídas conforme a época e a
                disponibilidade. Mudanças pontuais serão comunicadas pela escola.
              </p>
            </div>
            <a
              href="/documentos/cardapio-2026.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-[#0b3f2e]/20 px-4 text-sm font-black text-[#0b3f2e] transition hover:bg-[#0b3f2e] hover:text-white"
            >
              Abrir documento oficial
              <ArrowIcon direction="right" />
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}
