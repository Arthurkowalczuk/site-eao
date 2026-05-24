"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menuItems = [
  { name: "A Escola", href: "/sobre", hasChevron: true },
  { name: "Ensino", href: "/ensino", hasChevron: true },
  { name: "Estudantes", href: "/estudantes", hasChevron: true },
  { name: "Comunidade", href: "/comunidade" },
  { name: "Notícias", href: "/noticias" },
  { name: "Contato", href: "/contato" },
];

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-emerald-950/10 bg-[#f4f7f1]/95 backdrop-blur-xl">
      <nav className="mx-auto flex min-h-[88px] max-w-[1536px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-lg bg-white/95 px-3 py-2 shadow-[0_12px_30px_rgba(6,46,34,0.14)]"
          onClick={() => setMobileOpen(false)}
        >
          <span className="relative h-[52px] w-[52px] shrink-0 sm:h-[64px] sm:w-[64px]">
            <Image
              src="/logo-eao.png"
              alt="Brasão da Escola Estadual Ernesto Alves de Oliveira"
              fill
              loading="eager"
              sizes="64px"
              className="object-contain"
            />
          </span>
          <span className="min-w-0 sm:hidden">
            <span className="block text-[9px] font-black uppercase leading-3 text-[#20342e]">
              Escola Estadual
            </span>
            <span className="block max-w-[150px] text-[15px] font-black uppercase leading-[1.02] text-[#0b3f2e]">
              Ernesto Alves
            </span>
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block text-[10px] font-black uppercase leading-3 text-[#20342e]">
              Escola Estadual de Ensino Médio
            </span>
            <span className="block max-w-[220px] text-[19px] font-black uppercase leading-[1.02] text-[#0b3f2e]">
              Ernesto Alves de Oliveira
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full bg-[#062e22]/96 px-2.5 py-2 shadow-[0_14px_34px_rgba(6,46,34,0.24)] min-[1080px]:flex">
          {menuItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-black uppercase transition xl:px-4",
                  active
                    ? "bg-[#43874c] text-white"
                    : "text-white/88 hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                {item.name}
                {item.hasChevron ? <Chevron /> : null}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-md bg-[#062e22] text-white shadow-sm min-[1080px]:hidden"
        >
          <span className="flex h-5 w-5 flex-col justify-center gap-1.5">
            <span
              className={[
                "block h-0.5 w-5 bg-current transition",
                mobileOpen ? "translate-y-2 rotate-45" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block h-0.5 w-5 bg-current transition",
                mobileOpen ? "opacity-0" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block h-0.5 w-5 bg-current transition",
                mobileOpen ? "-translate-y-2 -rotate-45" : "",
              ].join(" ")}
            />
          </span>
        </button>
      </nav>

      {mobileOpen ? (
        <div className="mx-4 rounded-lg bg-[#062e22] px-4 py-4 text-white shadow-lg min-[1080px]:hidden">
          <div className="grid gap-1">
            {menuItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    "flex items-center justify-between rounded-md px-3 py-3 text-sm font-black uppercase",
                    active
                      ? "bg-[#43874c] text-white"
                      : "text-white/82 hover:bg-white/10 hover:text-white",
                  ].join(" ")}
                >
                  {item.name}
                  {item.hasChevron ? <Chevron /> : null}
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}
