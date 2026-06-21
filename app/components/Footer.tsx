import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Início", href: "/" },
  { label: "A Escola", href: "/sobre" },
  { label: "Ensino", href: "/ensino" },
  { label: "Estudantes", href: "/estudantes" },
  { label: "Rotina escolar", href: "/rotina" },
  { label: "Cardápio escolar", href: "/cardapio" },
  { label: "Documentos", href: "/documentos" },
  { label: "Comunidade", href: "/comunidade" },
  { label: "Contato", href: "/contato" },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#062e22] text-white">
      <Image
        src="/logo-eao.png"
        alt=""
        width={520}
        height={520}
        className="footer-crest pointer-events-none absolute -right-24 top-10 hidden opacity-[0.035] lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-12 sm:px-8">
        <div className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-5 md:grid-cols-[1fr_auto] md:items-center md:p-7">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-[#8fbd58]">EAO • Santa Cruz do Sul/RS</p>
            <h2 className="mt-2 max-w-2xl text-2xl font-black leading-tight">
              Informação clara para estudantes, famílias e equipe escolar.
            </h2>
          </div>
          <Link
            href="/contato"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#43874c] px-5 text-sm font-black uppercase text-white transition hover:bg-white hover:text-[#062e22]"
          >
            Fale com a escola
          </Link>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.25fr_0.75fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="relative grid h-20 w-20 shrink-0 place-items-center rounded-lg bg-white p-2 shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
              <Image
                src="/logo-eao.png"
                alt="Brasão da Escola Ernesto Alves de Oliveira"
                fill
                sizes="64px"
                className="p-2 object-contain"
              />
            </span>
            <div>
              <p className="text-xs font-black uppercase text-white/65">Escola Estadual de Ensino Médio</p>
              <p className="max-w-64 text-2xl font-black uppercase leading-tight">
                Ernesto Alves de Oliveira
              </p>
              <p className="mt-2 inline-flex rounded-full border border-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[#8fbd58]">
                Desde 1956
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            Educando para a vida, preparando para o futuro e fortalecendo a
            escola pública em Santa Cruz do Sul.
          </p>
          <div className="mt-6 flex gap-3">
            {["IG", "FB", "YT"].map((item) => (
              <span key={item} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-xs font-black">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase">Links rápidos</h2>
          <nav className="mt-4 grid grid-cols-2 gap-x-5 text-sm text-white/70 sm:grid-cols-3 lg:grid-cols-1">
            {links.map((link) => (
              <Link key={link.href} className="flex min-h-11 items-center hover:text-white" href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase">Informações</h2>
          <div className="mt-4 grid gap-2 text-sm text-white/70">
            <p>Travessa Sergipe, 145</p>
            <p>Santa Cruz do Sul - RS</p>
            <a className="inline-flex min-h-11 items-center hover:text-white" href="tel:+555137113845">
              51 3711-3845
            </a>
            <a className="inline-flex min-h-11 items-center hover:text-white" href="https://wa.me/5551999773747">
              51 99977-3747
            </a>
            <p>Segunda a sexta, em horário escolar</p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase">Para estudantes</h2>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Consulte rapidamente a rotina e a alimentação escolar.
          </p>
          <div className="mt-5 grid gap-2">
            <Link
              href="/cardapio"
              className="inline-flex min-h-11 items-center justify-between rounded-md bg-[#43874c] px-4 text-sm font-black text-white transition hover:bg-white hover:text-[#062e22]"
            >
              Ver cardápio
              <ArrowIcon />
            </Link>
            <Link
              href="/rotina"
              className="inline-flex min-h-11 items-center justify-between rounded-md border border-white/15 px-4 text-sm font-black text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              Rotina escolar
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 px-5 py-5 text-center text-xs text-white/55">
        © {new Date().getFullYear()} Escola Estadual de Ensino Médio Ernesto Alves de Oliveira.
      </div>
    </footer>
  );
}
