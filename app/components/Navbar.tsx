"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menuItems = [
  { name: "A Escola", href: "/sobre" },
  { name: "Ensino", href: "/ensino" },
  { name: "Estudantes", href: "/estudantes" },
  { name: "Cardápio", href: "/cardapio" },
  { name: "Comunidade", href: "/comunidade" },
  { name: "Notícias", href: "/noticias" },
  { name: "Contato", href: "/contato" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-[#f4f7f1]/98 shadow-[0_1px_0_rgba(6,46,34,0.04)] backdrop-blur-xl">
      <nav className="mx-auto flex min-h-20 max-w-[1536px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="flex min-h-11 min-w-0 items-center gap-3 rounded-lg px-1 py-2"
          onClick={() => setMobileOpen(false)}
        >
          <span className="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14">
            <Image
              src="/logo-eao.png"
              alt="Brasão da Escola Estadual Ernesto Alves de Oliveira"
              fill
              loading="eager"
              sizes="56px"
              className="object-contain"
            />
          </span>
          <span className="min-w-0 sm:hidden">
            <span className="block text-xs font-black uppercase leading-4 text-[#20342e]">
              Escola Estadual
            </span>
            <span className="block max-w-[150px] text-[15px] font-black uppercase leading-[1.02] text-[#0b3f2e]">
              Ernesto Alves
            </span>
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block text-xs font-black uppercase leading-4 text-[#20342e]">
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
                  "flex min-h-11 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-black uppercase transition duration-200 xl:px-4",
                  active
                    ? "bg-[#43874c] text-white"
                    : "text-white/88 hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-md bg-[#062e22] text-white shadow-sm transition duration-150 active:scale-95 min-[1080px]:hidden"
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
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}
