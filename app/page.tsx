import Image from "next/image";
import Link from "next/link";

type IconName =
  | "hat"
  | "people"
  | "torch"
  | "book"
  | "star"
  | "badge"
  | "infinity"
  | "pin"
  | "phone"
  | "mail"
  | "calendar"
  | "teacher"
  | "check"
  | "user"
  | "clock";

const iconPaths: Record<IconName, string> = {
  hat: "M12 4 3 8.5 12 13l9-4.5L12 4Zm-5 7v4.2c0 1.8 2.2 3.3 5 3.3s5-1.5 5-3.3V11",
  people: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8-1a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 20a5 5 0 0 1 10 0m1-1.5a4 4 0 0 1 7 1.5",
  torch: "M12 3c2.3 2 4 4.1 4 6.5A4 4 0 0 1 8 9.5C8 7.1 9.7 5 12 3Zm0 9v9m-4 0h8",
  book: "M4 5.5A3.5 3.5 0 0 1 7.5 2H20v17H7.5A3.5 3.5 0 0 0 4 22V5.5Zm0 0A3.5 3.5 0 0 0 7.5 9H20",
  star: "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z",
  badge: "M9 12.5 11 14l4-5m5 3a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5.2 7.3L16 22l1-4.2M9.2 19.8 8 22l-1-4.2",
  infinity: "M7.5 15.5c-2 0-3.5-1.5-3.5-3.5S5.5 8.5 7.5 8.5c3.7 0 5.3 7 9 7 2 0 3.5-1.5 3.5-3.5s-1.5-3.5-3.5-3.5c-3.7 0-5.3 7-9 7Z",
  pin: "M12 22s7-5.1 7-12A7 7 0 1 0 5 10c0 6.9 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6.4 6.4l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z",
  mail: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm18 2-10 6L2 7",
  calendar: "M8 2v4m8-4v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  teacher: "M12 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0M19 5h2m-2 4h2",
  check: "m5 12 4 4L19 6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2",
};

const features = [
  {
    icon: "hat" as const,
    title: "Ensino de qualidade",
    text: "Metodologias para mentes curiosas, críticas e preparadas.",
    href: "/ensino",
  },
  {
    icon: "people" as const,
    title: "Ambiente acolhedor",
    text: "Espaços seguros para aprender, crescer e pertencer.",
    href: "/estudantes",
  },
  {
    icon: "torch" as const,
    title: "Tradição e excelência",
    text: "Décadas de história dedicadas à educação pública.",
    href: "/sobre",
  },
  {
    icon: "book" as const,
    title: "Comunidade ativa",
    text: "Famílias e escola unidas por um mesmo propósito.",
    href: "/comunidade",
  },
];

const heroStats = [
  { icon: "people" as const, value: "1.226", title: "Estudantes", text: "Nos três turnos em 2026" },
  { icon: "book" as const, value: "41", title: "Turmas", text: "Do Fundamental ao Ensino Médio" },
  { icon: "clock" as const, value: "3", title: "Turnos", text: "Manhã, tarde e noite" },
  { icon: "calendar" as const, value: "202", title: "Dias letivos", text: "Calendário escolar de 2026" },
];

const contacts = [
  { icon: "pin" as const, title: "Travessa Sergipe, 145", text: "Santa Cruz do Sul / RS" },
  { icon: "phone" as const, title: "51 3711-3845", text: "51 99977-3747" },
  { icon: "mail" as const, title: "Secretaria escolar", text: "Atendimento à comunidade" },
];

const aboutPoints = [
  "Equipe comprometida com aprendizagem e acolhimento",
  "Projetos pedagógicos, culturais e esportivos",
  "Participação de famílias, estudantes e comunidade",
  "Formação crítica para escolhas de vida e cidadania",
];

const impactStats = [
  { icon: "calendar" as const, value: "70", label: "Anos de história" },
  { icon: "people" as const, value: "1.226", label: "Estudantes em 2026" },
  { icon: "book" as const, value: "41", label: "Turmas em atividade" },
  { icon: "clock" as const, value: "3", label: "Turnos de atendimento" },
];

const highlights = [
  {
    tag: "Calendário",
    title: "Ano letivo 2026",
    meta: "202 dias de aula",
    text: "Consulte trimestres, recessos, eventos e datas importantes da comunidade escolar.",
    image: "/images/escola/campus-jardim.jpg",
    href: "/rotina",
  },
  {
    tag: "Alimentação",
    title: "Cardápio escolar 2026",
    meta: "Consulta para estudantes",
    text: "Veja as refeições previstas para cada dia do ciclo de cinco semanas.",
    image: "/images/escola/campus-frente-01.jpg",
    href: "/cardapio",
  },
  {
    tag: "Institucional",
    title: "70 anos de história",
    meta: "Desde 26 de março de 1956",
    text: "Conheça os marcos, a missão e os valores que formam a identidade da escola.",
    image: "/images/escola/campus-caminho.jpg",
    href: "/sobre",
  },
];

const quickLinks = [
  { marker: "27 JUN", title: "Festa Junina", href: "/noticias" },
  { marker: "Horários", title: "Rotina escolar", href: "/rotina" },
  { marker: "Arquivos", title: "Documentos e formulários", href: "/documentos" },
];

function Icon({ name, className = "h-8 w-8" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="bg-[#f1f4ee] text-[#071f18]">
      <section className="hero-shell relative isolate overflow-hidden bg-[#f4f7f1]">
        <Image
          src="/logo-eao.png"
          alt=""
          width={420}
          height={420}
          className="school-crest-mark pointer-events-none absolute -left-24 top-16 z-[1] hidden opacity-[0.045] lg:block"
        />
        <div className="hero-photo hidden lg:block">
          <Image
            src="/escola.png"
            alt="Pátio da Escola Estadual Ernesto Alves de Oliveira com estudantes reunidos"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1536px] gap-8 px-6 pb-[96px] pt-8 sm:px-10 lg:min-h-[648px] lg:grid-cols-[0.41fr_0.59fr] lg:items-center lg:px-[92px] lg:pb-[100px] lg:pt-8">
          <div className="hero-copy max-w-[560px]">
            <div className="hero-kicker mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#0b3f2e]/15 bg-white/60 px-3 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#0b3f2e] shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#43874c]" />
              <span className="hidden truncate sm:inline">Escola pública estadual • Santa Cruz do Sul/RS</span>
              <span className="sm:hidden">EAO • Santa Cruz do Sul/RS</span>
            </div>
            <div className="mobile-hero-panel mb-6 lg:hidden">
              <Image
                src="/escola.png"
                alt="Pátio da Escola Ernesto Alves de Oliveira"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) calc(100vw - 48px), 64vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062e22]/88 via-[#062e22]/22 to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-3 rounded-md bg-white/90 p-2 pr-3 text-[#0b3f2e] shadow-lg backdrop-blur">
                <span className="relative h-10 w-10 shrink-0">
                  <Image src="/logo-eao.png" alt="" fill sizes="40px" className="object-contain" />
                </span>
                <span>
                  <span className="block text-[10px] font-black uppercase tracking-[0.12em] text-[#43874c]">
                    EAO
                  </span>
                  <span className="block text-xs font-black uppercase leading-3">
                    Ernesto Alves
                  </span>
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#8fbd58]">
                      Desde
                    </p>
                    <p className="text-4xl font-black leading-none">1956</p>
                  </div>
                  <div className="max-w-[150px] rounded-md border border-white/20 bg-white/10 px-3 py-2 text-right backdrop-blur">
                    <p className="text-[10px] font-black uppercase tracking-[0.12em] text-white/72">
                      Santa Cruz do Sul
                    </p>
                    <p className="text-xs font-black uppercase">Travessa Sergipe, 145</p>
                  </div>
                </div>
              </div>
            </div>
            <h1 className="text-[31px] font-black uppercase leading-[1.05] text-[#063629] min-[360px]:text-[34px] min-[390px]:text-[36px] sm:text-[58px] lg:text-[56px] xl:text-[64px]">
              Educação que <span className="hero-word block text-[#43874c]">transforma,</span>
              futuro que <span className="hero-word block text-[#43874c]">inspira.</span>
            </h1>
            <p className="mt-6 max-w-[470px] text-base leading-7 text-slate-800">
              Há 70 anos formando cidadãos conscientes, críticos e
              preparados para os desafios do amanhã.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sobre"
                className="btn-lift inline-flex items-center justify-center gap-3 rounded-md bg-[#43874c] px-6 py-[13px] text-sm font-black uppercase text-white shadow-sm transition hover:bg-[#0b3f2e]"
              >
                <ArrowIcon />
                Conheça nossa escola
              </Link>
              <Link
                href="/contato"
                className="btn-lift inline-flex items-center justify-center rounded-md border border-[#0b3f2e]/30 bg-white/45 px-6 py-[13px] text-sm font-black uppercase text-[#0b3f2e] backdrop-blur transition hover:bg-white"
              >
                Fale com a secretaria
              </Link>
            </div>
            <div className="mt-8 grid max-w-[520px] grid-cols-3 gap-2 sm:gap-3">
              {[
                ["EAO", "Nossa marca"],
                ["1956", "Fundação"],
                ["RS", "Santa Cruz"],
              ].map(([value, label]) => (
                <div key={value} className="identity-chip rounded-md border border-[#0b3f2e]/12 bg-white/58 p-2 shadow-sm backdrop-blur sm:p-3">
                  <span className="block text-lg font-black uppercase leading-none text-[#0b3f2e] sm:text-xl">
                    {value}
                  </span>
                  <span className="mt-1 block text-[9px] font-bold uppercase leading-3 text-[#0b3f2e]/62 sm:text-[11px] sm:leading-4">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="campus-seal pointer-events-none absolute bottom-24 right-[7%] hidden w-[250px] rounded-lg border border-white/45 bg-white/72 p-4 text-[#0b3f2e] shadow-[0_18px_42px_rgba(6,46,34,0.18)] backdrop-blur-md lg:block">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0">
                <Image src="/logo-eao.png" alt="" fill sizes="48px" className="object-contain" />
              </span>
              <span>
                <span className="block text-[11px] font-black uppercase tracking-[0.16em] text-[#43874c]">
                  Desde 1956
                </span>
                <span className="block text-sm font-black uppercase leading-4">
                  Ernesto Alves de Oliveira
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-[74px] px-5 sm:px-8">
        <div className="mx-auto grid max-w-[1438px] overflow-hidden rounded-lg border border-emerald-950/10 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.1)] md:grid-cols-2 xl:grid-cols-4">
          {features.map((card, index) => (
            <Link
              key={card.title}
              href={card.href}
              className={[
                "feature-card group grid min-h-[168px] gap-5 p-6 transition hover:bg-[#f8fbf5] sm:grid-cols-[5.5rem_1fr] sm:p-7",
                index < features.length - 1 ? "xl:border-r xl:border-emerald-950/10" : "",
              ].join(" ")}
            >
              <span className="grid h-[78px] w-[78px] place-items-center rounded-full bg-[#eef6e9] text-[#0b3f2e] transition group-hover:scale-105 group-hover:bg-[#0b3f2e] group-hover:text-white">
                <Icon name={card.icon} />
              </span>
              <span>
                <span className="block text-lg font-black uppercase leading-6 text-slate-950">
                  {card.title}
                </span>
                <span className="mt-3 block text-sm leading-6 text-slate-600">{card.text}</span>
                <span className="mt-5 inline-flex items-center gap-3 text-sm font-black text-[#0b3f2e]">
                  Saiba mais <ArrowIcon />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-5 py-4 sm:px-8">
        <div className="mx-auto grid max-w-[1438px] gap-6 rounded-lg bg-[#0b3f2e] p-5 text-white shadow-[0_16px_36px_rgba(15,23,42,0.12)] lg:p-7 xl:grid-cols-[1fr_310px] xl:items-stretch">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {heroStats.map((item) => (
              <div
                key={item.title}
                className="grid min-h-[128px] grid-cols-[3rem_1fr] items-start gap-3 rounded-md border border-white/10 bg-white/[0.04] p-4 min-[420px]:grid-cols-[3.5rem_1fr] min-[420px]:gap-4"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white min-[420px]:h-12 min-[420px]:w-12">
                  <Icon name={item.icon} className="h-7 w-7" />
                </span>
                <span className="min-w-0">
                  <span className="block">
                    {item.value ? (
                      <span className="block text-[28px] font-black leading-none text-[#8fbd58] min-[420px]:text-3xl">
                        {item.value}
                      </span>
                    ) : (
                      <span className="block text-[28px] font-black leading-none text-[#8fbd58] min-[420px]:text-3xl">
                        ∞
                      </span>
                    )}
                    <span className="mt-1 block text-sm font-black uppercase leading-5">
                      {item.title}
                    </span>
                  </span>
                  <span className="mt-2 block text-sm leading-5 text-white/72">
                    {item.text}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-center rounded-md border border-white/10 bg-white/[0.04] p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#8fbd58] text-[#062e22]">
                <Icon name="calendar" className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-black uppercase">Cardápio escolar</p>
                <p className="mt-1 text-xs text-white/60">Consulta rápida para estudantes</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-white/72">
              Veja o que será servido em cada dia do ciclo de 2026.
            </p>
            <Link
              href="/cardapio"
              className="mt-5 inline-flex min-h-11 items-center justify-between rounded-md bg-white px-4 text-sm font-black text-[#0b3f2e] transition hover:bg-[#8fbd58]"
            >
              Consultar agora
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto grid max-w-[1438px] gap-6 rounded-lg bg-[#eef6e9] p-6 text-[#0b3f2e] md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.2fr_1fr] xl:items-center xl:px-10">
          {contacts.map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#43874c]">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-sm font-black">{item.title}</span>
                <span className="mt-1 block text-sm text-[#0b3f2e]/70">{item.text}</span>
              </span>
            </div>
          ))}

          <div className="flex items-center gap-3 xl:justify-end">
            <span className="mr-1 shrink-0 text-sm font-black">Siga nossas redes</span>
            {["IG", "FB", "YT"].map((item) => (
              <span key={item} className="grid h-10 w-10 place-items-center rounded-full bg-[#43874c] text-xs font-black text-white">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-20">
        <Image
          src="/logo-eao.png"
          alt=""
          width={520}
          height={520}
          className="pointer-events-none absolute -right-24 top-10 hidden opacity-[0.035] lg:block"
        />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-[1.05fr_0.55fr]">
            <div className="relative min-h-[430px] overflow-hidden rounded-lg">
              <Image src="/images/escola/campus-frente-02.jpg" alt="Fachada e jardim da Escola Ernesto Alves de Oliveira" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              <div className="absolute bottom-6 left-6 w-52 rounded-lg bg-[#0b3f2e] p-6 text-white shadow-xl">
                <Icon name="torch" className="h-8 w-8 text-[#8fbd58]" />
                <p className="mt-4 text-xs font-black uppercase text-white/70">Desde</p>
                <p className="text-4xl font-black">1956</p>
                <p className="mt-2 text-xs leading-5 text-white/75">Educando para a vida, preparando para o futuro.</p>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="relative min-h-[205px] overflow-hidden rounded-lg">
                <Image src="/images/escola/campus-vertical-01.jpg" alt="Caminho interno e área verde da escola" fill sizes="220px" className="object-cover" />
              </div>
              <div className="relative min-h-[205px] overflow-hidden rounded-lg bg-[#eef6e9] p-6">
                <Icon name="book" className="h-10 w-10 text-[#43874c]" />
                <p className="mt-5 text-lg font-black text-[#0b3f2e]">Aprendizagem, convivência e comunidade no mesmo projeto.</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase text-[#43874c]">Sobre nós</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-black leading-tight text-slate-950">
              Tradição que conecta. <span className="text-[#43874c]">Educação que transforma.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700">
              A E.E.E.M. Ernesto Alves de Oliveira é referência em educação
              pública em Santa Cruz do Sul. Com uma equipe dedicada e uma
              comunidade presente, busca o desenvolvimento integral dos
              estudantes.
            </p>
            <div className="mt-7 grid gap-3">
              {aboutPoints.map((point) => (
                <div key={point} className="flex items-start gap-3 text-sm font-bold leading-6 text-slate-800">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#43874c] text-white">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </div>
              ))}
            </div>
            <Link
              href="/sobre"
              className="mt-8 inline-flex items-center gap-3 rounded-md border border-[#0b3f2e]/25 px-5 py-3 text-sm font-black uppercase text-[#0b3f2e] transition hover:bg-[#0b3f2e] hover:text-white"
            >
              Saiba mais sobre nossa escola <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0b3f2e] py-9 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((item) => (
            <div key={item.label} className="flex items-center gap-5 border-white/15 lg:border-r lg:last:border-r-0">
              <Icon name={item.icon} className="h-10 w-10 text-white/80" />
              <div>
                <p className="text-3xl font-black">{item.value}</p>
                <p className="text-xs font-black uppercase text-white/70">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f7faf7] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-black uppercase text-slate-950">Destaques da escola</h2>
              <div className="mt-3 h-1 w-20 rounded-full bg-[#43874c]" />
            </div>
            <Link href="/noticias" className="inline-flex min-h-11 items-center gap-3 text-sm font-black uppercase text-[#0b3f2e]">
              Ver informações úteis <ArrowIcon />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
            <div className="grid gap-5 md:grid-cols-3">
              {highlights.map((item) => (
                <article key={item.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                  <div className="relative h-44">
                    <Image src={item.image} alt="" fill sizes="(max-width: 1024px) 100vw, 28vw" className="object-cover" />
                    <span className="absolute bottom-3 left-3 rounded-md bg-[#43874c] px-3 py-1 text-[11px] font-black uppercase text-white">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-black uppercase text-slate-500">{item.meta}</p>
                    <h3 className="mt-2 text-xl font-black text-slate-950">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                    <Link href={item.href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-black text-[#0b3f2e]">
                      Acessar <ArrowIcon />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <aside className="grid gap-5">
              <div className="rounded-lg bg-[#0b3f2e] p-5 text-white shadow-sm">
                <div className="flex items-center gap-3">
                  <Icon name="calendar" className="h-6 w-6" />
                  <h3 className="font-black uppercase">Acesso rápido</h3>
                </div>
                <p className="mt-5 text-xs font-black uppercase text-[#8fbd58]">Informações úteis</p>
                <div className="mt-3 grid gap-3">
                  {quickLinks.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="flex min-h-11 items-center justify-between gap-3 border-b border-white/15 py-2 text-sm last:border-b-0"
                    >
                      <span className="font-black text-[#b7d889]">{item.marker}</span>
                      <span className="text-right text-white/75">{item.title}</span>
                    </Link>
                  ))}
                </div>
                <Link href="/estudantes" className="mt-5 block rounded-md bg-white px-4 py-3 text-center text-xs font-black uppercase text-[#0b3f2e]">
                  Área dos estudantes
                </Link>
              </div>

              <div className="relative overflow-hidden rounded-lg bg-[#0b3f2e] p-5 text-white shadow-sm">
                <Image src="/images/escola/campus-caminho.jpg" alt="" fill sizes="280px" className="object-cover opacity-25" />
                <div className="relative">
                  <h3 className="font-black uppercase">Cardápio escolar</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">
                    Consulte pelo celular o que será servido em cada dia.
                  </p>
                  <Link href="/cardapio" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md border border-white/25 px-4 text-xs font-black uppercase">
                    Ver cardápio <ArrowIcon />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
