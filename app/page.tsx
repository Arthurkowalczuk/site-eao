import Image from "next/image";
import Link from "next/link";
import ActionLink from "./components/ActionLink";
import SchoolIcon, { type SchoolIconName } from "./components/SchoolIcon";

const features = [
  {
    icon: "graduation" as SchoolIconName,
    title: "Ensino de qualidade",
    text: "Metodologias para mentes curiosas, críticas e preparadas.",
    href: "/ensino",
  },
  {
    icon: "users" as SchoolIconName,
    title: "Ambiente acolhedor",
    text: "Espaços seguros para aprender, crescer e pertencer.",
    href: "/estudantes",
  },
  {
    icon: "school" as SchoolIconName,
    title: "Tradição e excelência",
    text: "Décadas de história dedicadas à educação pública.",
    href: "/sobre",
  },
  {
    icon: "book" as SchoolIconName,
    title: "Comunidade ativa",
    text: "Famílias e escola unidas por um mesmo propósito.",
    href: "/comunidade",
  },
];

const heroStats = [
  { icon: "users" as SchoolIconName, value: "1.226", title: "Estudantes", text: "Nos três turnos em 2026" },
  { icon: "book" as SchoolIconName, value: "41", title: "Turmas", text: "Do Fundamental ao Ensino Médio" },
  { icon: "clock" as SchoolIconName, value: "3", title: "Turnos", text: "Manhã, tarde e noite" },
  { icon: "calendar" as SchoolIconName, value: "202", title: "Dias letivos", text: "Calendário escolar de 2026" },
];

const contacts = [
  { icon: "pin" as SchoolIconName, title: "Travessa Sergipe, 145", text: "Santa Cruz do Sul / RS" },
  { icon: "phone" as SchoolIconName, title: "51 3711-3845", text: "51 99977-3747" },
  { icon: "mail" as SchoolIconName, title: "Secretaria escolar", text: "Atendimento à comunidade" },
];

const aboutPoints = [
  "Equipe comprometida com aprendizagem e acolhimento",
  "Projetos pedagógicos, culturais e esportivos",
  "Participação de famílias, estudantes e comunidade",
  "Formação crítica para escolhas de vida e cidadania",
];

const impactStats = [
  { icon: "calendar" as SchoolIconName, value: "70", label: "Anos de história" },
  { icon: "users" as SchoolIconName, value: "1.226", label: "Estudantes em 2026" },
  { icon: "book" as SchoolIconName, value: "41", label: "Turmas em atividade" },
  { icon: "clock" as SchoolIconName, value: "3", label: "Turnos de atendimento" },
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

export default function Home() {
  return (
    <div className="bg-[#f1f4ee] text-[#071f18]">
      <section className="hero-shell relative isolate overflow-hidden bg-[#f4f7f1]">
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
                  <span className="block text-xs font-black uppercase text-[#43874c]">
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
                    <p className="text-xs font-black uppercase text-[#b7d889]">
                      Desde
                    </p>
                    <p className="text-4xl font-black leading-none">1956</p>
                  </div>
                  <div className="max-w-[150px] rounded-md border border-white/20 bg-white/10 px-3 py-2 text-right backdrop-blur">
                    <p className="text-xs font-black uppercase text-white/72">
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
              <ActionLink href="/sobre">Conheça nossa escola</ActionLink>
              <ActionLink href="/contato" variant="secondary">
                Fale com a secretaria
              </ActionLink>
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
                <SchoolIcon name={card.icon} className="h-8 w-8" />
              </span>
              <span>
                <span className="block text-lg font-black uppercase leading-6 text-slate-950">
                  {card.title}
                </span>
                <span className="mt-3 block text-sm leading-6 text-slate-600">{card.text}</span>
                <span className="mt-5 inline-flex items-center gap-3 text-sm font-black text-[#0b3f2e]">
                  Saiba mais <SchoolIcon name="arrow" className="h-4 w-4" />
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
                  <SchoolIcon name={item.icon} className="h-7 w-7" />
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
                <SchoolIcon name="calendar" className="h-6 w-6" />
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
              <SchoolIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto grid max-w-[1438px] gap-6 rounded-lg bg-[#eef6e9] p-6 text-[#0b3f2e] md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.2fr_1fr] xl:items-center xl:px-10">
          {contacts.map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#43874c]">
                <SchoolIcon name={item.icon} className="h-6 w-6" />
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
                <SchoolIcon name="school" className="h-8 w-8 text-[#8fbd58]" />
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
                <SchoolIcon name="book" className="h-10 w-10 text-[#43874c]" />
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
                    <SchoolIcon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </div>
              ))}
            </div>
            <Link
              href="/sobre"
              className="mt-8 inline-flex items-center gap-3 rounded-md border border-[#0b3f2e]/25 px-5 py-3 text-sm font-black uppercase text-[#0b3f2e] transition hover:bg-[#0b3f2e] hover:text-white"
            >
              Saiba mais sobre nossa escola <SchoolIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0b3f2e] py-9 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((item) => (
            <div key={item.label} className="flex items-center gap-5 border-white/15 lg:border-r lg:last:border-r-0">
              <SchoolIcon name={item.icon} className="h-10 w-10 text-white/80" />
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
              Ver informações úteis <SchoolIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
            <div className="grid gap-5 md:grid-cols-3">
              {highlights.map((item) => (
                <article key={item.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                  <div className="relative h-44">
                    <Image src={item.image} alt="" fill sizes="(max-width: 1024px) 100vw, 28vw" className="object-cover" />
                    <span className="absolute bottom-3 left-3 rounded-md bg-[#43874c] px-3 py-1 text-xs font-black uppercase text-white">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-black uppercase text-slate-500">{item.meta}</p>
                    <h3 className="mt-2 text-xl font-black text-slate-950">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                    <Link href={item.href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-black text-[#0b3f2e]">
                      Acessar <SchoolIcon name="arrow" className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <aside className="grid gap-5">
              <div className="rounded-lg bg-[#0b3f2e] p-5 text-white shadow-sm">
                <div className="flex items-center gap-3">
                  <SchoolIcon name="calendar" className="h-6 w-6" />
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
                <Link href="/estudantes" className="mt-5 flex min-h-11 items-center justify-center rounded-md bg-white px-4 py-3 text-center text-xs font-black uppercase text-[#0b3f2e]">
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
                    Ver cardápio <SchoolIcon name="arrow" className="h-4 w-4" />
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
