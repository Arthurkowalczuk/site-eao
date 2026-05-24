const contacts = [
  { label: "Telefone", value: "51 3711-3845", href: "tel:+555137113845" },
  { label: "WhatsApp", value: "51 99977-3747", href: "https://wa.me/5551999773747" },
  {
    label: "Endereço",
    value: "Travessa Sergipe, 145 - Santa Cruz do Sul/RS",
    href: "https://www.google.com/maps/search/?api=1&query=Travessa%20Sergipe%20145%20Santa%20Cruz%20do%20Sul%20RS",
  },
];

export default function Contato() {
  return (
    <div className="bg-[#f7faf7]">
      <section className="inner-hero">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-sm font-black uppercase text-[#8fbd58]">Contato</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight">
            Fale com a Escola Ernesto Alves de Oliveira.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/78">
            Use os canais oficiais para atendimento de secretaria, informações
            escolares e orientações à comunidade.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg bg-[#eef6e9] p-8 text-[#0b3f2e]">
            <p className="text-sm font-black">Atendimento</p>
            <h2 className="mt-3 text-3xl font-black leading-tight">
              Secretaria e direção escolar
            </h2>
            <p className="mt-5 text-base leading-8">
              Para dúvidas sobre documentos, matrícula, transferências, turnos
              ou rotina escolar, entre em contato pelos telefones oficiais.
            </p>
          </div>

          <div className="grid gap-4">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-700 hover:shadow-md"
              >
                <p className="text-sm font-black text-emerald-800">{contact.label}</p>
                <p className="mt-2 text-xl font-black text-slate-950">{contact.value}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-lg border border-emerald-950/10 bg-[#f7faf7] p-8">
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
              className="mt-7 inline-block rounded-md bg-emerald-900 px-5 py-3 text-sm font-black text-white transition hover:bg-emerald-800"
            >
              Abrir no mapa
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
