"use client";

import { useState } from "react";
import { periodSchedules } from "../data/school";

const shifts = ["Manhã", "Tarde", "Noite"] as const;
const stages = ["Anos iniciais", "Anos finais", "Ensino Médio"];

export default function ScheduleExplorer() {
  const [shift, setShift] = useState<(typeof shifts)[number]>("Manhã");
  const [stage, setStage] = useState("Anos iniciais");

  const availableStages = shift === "Noite" ? ["Ensino Médio"] : stages;
  const selectedStage = availableStages.includes(stage) ? stage : availableStages[0];
  const schedule = periodSchedules.find(
    (item) => item.shift === shift && item.stage === selectedStage,
  );

  function chooseShift(nextShift: (typeof shifts)[number]) {
    setShift(nextShift);
    if (nextShift === "Noite") setStage("Ensino Médio");
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#0b3f2e]/12 bg-white shadow-[0_18px_45px_rgba(6,46,34,0.09)]">
      <div className="border-b border-[#0b3f2e]/10 bg-[#eef6e9] p-5 sm:p-7">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[#43874c]">
              Consulte seu turno
            </p>
            <h3 className="mt-2 text-2xl font-black text-[#062e22]">Horários dos períodos</h3>
          </div>
          <div className="grid grid-cols-3 gap-1 rounded-md bg-white p-1 shadow-sm" aria-label="Turnos">
            {shifts.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={shift === item}
                onClick={() => chooseShift(item)}
                className={[
                  "min-h-11 rounded-[4px] px-3 text-xs font-black uppercase transition duration-200 active:scale-[.98] sm:px-5",
                  shift === item
                    ? "bg-[#062e22] text-white"
                    : "text-[#0b3f2e]/65 hover:bg-[#f4f7f1] hover:text-[#0b3f2e]",
                ].join(" ")}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[230px_1fr]">
        <div className="grid content-start gap-2" aria-label="Etapas de ensino">
          {availableStages.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={selectedStage === item}
              onClick={() => setStage(item)}
              className={[
                "min-h-12 rounded-md border px-4 text-left text-sm font-black transition duration-200 active:scale-[.98]",
                selectedStage === item
                  ? "border-[#43874c] bg-[#43874c] text-white"
                  : "border-[#0b3f2e]/10 bg-[#f8faf7] text-[#0b3f2e] hover:border-[#43874c]/45",
              ].join(" ")}
            >
              {item}
            </button>
          ))}
          <p className="mt-3 text-xs leading-5 text-slate-500">
            Horários oficiais do ano letivo de 2026. Mudanças pontuais são comunicadas pela escola.
          </p>
        </div>

        <div aria-live="polite" className="overflow-hidden rounded-lg bg-[#062e22] text-white">
          <div className="flex items-end justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#8fbd58]">{shift}</p>
              <h4 className="mt-1 text-2xl font-black">{selectedStage}</h4>
            </div>
            <p className="hidden text-xs font-bold uppercase text-white/45 sm:block">Ano letivo 2026</p>
          </div>
          <div className="divide-y divide-white/10">
            {schedule?.rows.map((row) => (
              <div
                key={`${row.label}-${row.start}`}
                className={[
                  "grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-3.5 sm:px-7",
                  row.kind === "break" ? "bg-[#8fbd58]/14" : "",
                  row.kind === "async" ? "bg-sky-300/10" : "",
                ].join(" ")}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={[
                      "h-2.5 w-2.5 shrink-0 rounded-full",
                      row.kind === "break"
                        ? "bg-[#b7d889]"
                        : row.kind === "async"
                          ? "bg-sky-300"
                          : "bg-white/28",
                    ].join(" ")}
                  />
                  <span className="text-sm font-bold text-white/86">{row.label}</span>
                </div>
                <span className="text-sm font-black tabular-nums text-white">
                  {row.start} - {row.end}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
