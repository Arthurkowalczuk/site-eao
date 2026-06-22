import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import SchoolIcon, { type SchoolIconName } from "../components/SchoolIcon";

export const metadata: Metadata = {
  title: "Contato | Escola Ernesto Alves",
  description:
    "Encontre telefone, WhatsApp, endereço, mapa e canais oficiais de atendimento da Escola Ernesto Alves.",
};

const contacts = [
  {
    label: "Telefone",
    value: "51 3711-3845",
    href: "tel:+555137113845",
    action: "Ligar agora",
    icon: "phone" as SchoolIconName,
    external: false,
  },
  {
    label: "WhatsApp",
    value: "51 99977-3747",
    href: "https://wa.me/5551999773747",
    action: "Abrir WhatsApp",
    icon: "phone" as SchoolIconName,
    external: true,
  },
  {
    label: "Como chegar",
    value: "Travessa Sergipe, 145 - Santa Cruz do Sul/RS",
    href: "https://www.google.com/maps/search/?api=1&query=Travessa%20Sergipe%20145%20Santa%20Cruz%20do%20Sul%20RS",
    action: "Abrir no mapa",
    icon: "pin" as SchoolIconName,
    external: true,
  },
];

export default function Contato() {
  return (
    <div className="bg-[#f7faf7]">
      <PageHero
        label="Contato"
        title="Fale com a Escola Ernesto Alves de Oliveira."
        description="Use os canais oficiais para atendimento de secretaria, informações escolares e orientações à comunidade."
        image="/images/escola/campus-frente-01.jpg"
        imageAlt="Fachada e entrada da Escola Ernesto Alves"
        imagePosition="center 48%"
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.78fr_1.22fr]">
          <div className="text-[#0b3f2e]">
            <p className="text-sm font-black">Atendimento</p>
            <h2 className="mt-3 text-3xl font-black leading-tight">
              Secretaria e direção escolar
            </h2>
            <p className="mt-5 text-base leading-8">
              Para dúvidas sobre documentos, matrícula, transferências, turnos
              ou rotina escolar, entre em contato pelos telefones oficiais.
            </p>
            <ul className="mt-6 grid gap-2 text-sm font-bold text-[#0b3f2e]/75">
              <li>Documentos e formulários</li>
              <li>Matrícula e transferências</li>
              <li>Turnos, horários e rotina escolar</li>
              <li>Atendimento de segunda a sexta, em horário escolar</li>
            </ul>
          </div>

          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] bg-white">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noreferrer" : undefined}
                className="group grid min-h-28 grid-cols-[3rem_1fr_auto] items-center gap-4 px-4 py-5 transition duration-200 hover:bg-[#eef6e9] sm:px-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-[#eef6e9] text-[#43874c]">
                  <SchoolIcon name={contact.icon} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-sm font-black text-[#43874c]">
                    {contact.label}
                  </span>
                  <span className="mt-1 block text-base font-black text-slate-950 sm:text-lg">
                    {contact.value}
                  </span>
                </span>
                <span className="hidden items-center gap-2 text-sm font-black text-[#0b3f2e] sm:inline-flex">
                  {contact.action}
                  <SchoolIcon name="arrow" className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="border-y border-emerald-950/10 py-8">
            <p className="text-sm font-black text-emerald-800">Como chegar</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-950">
              Travessa Sergipe, 145, Santa Cruz do Sul/RS.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-700">
              A escola está localizada em área central de Santa Cruz do Sul,
              com acesso para estudantes, famílias e comunidade escolar.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Travessa%20Sergipe%20145%20Santa%20Cruz%20do%20Sul%20RS"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex min-h-12 items-center rounded-md bg-emerald-900 px-5 py-3 text-sm font-black text-white transition duration-200 active:scale-[.98] hover:bg-emerald-800"
            >
              Abrir no mapa
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
