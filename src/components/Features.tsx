import Icon from "./Icon";

export default function Features() {
  const cards = [
    {
      icon: "search",
      title: "Parceiros certificados",
      desc: "Varremos os Brokers mais competentes do mercado, com alta performance de atendimento e individualidade única.",
    },
    {
      icon: "wallet",
      title: "Controle de Gastos",
      desc: "Visibilidade total de custos pré, durante e pós-viagem para empresas e indivíduos.",
    },
    {
      icon: "security",
      title: "Seguro Integrado",
      desc: "Emissão automática de seguros viagem com cobertura premium nas principais seguradoras.",
    },
    {
      icon: "headset",
      title: "Suporte Concierge",
      desc: "Atendimento humano especializado disponível 24/7 para resolver qualquer imprevisto.",
    },
    {
      icon: "document",
      title: "Workflow de Aprovação",
      desc: "Configure regras de viagem para sua equipe e aprove despesas em segundos.",
    },
    {
      icon: "calendar",
      title: "Calendário Sync",
      desc: "Sincronize seus itinerários automaticamente com o Google Calendar e Outlook.",
    },
  ];

  return (
    <section className="py-section-v-padding px-gutter navy-section" id="funcionalidades">
      <div className="max-w-container-max-width mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="font-headline-lg text-headline-lg text-primary">Funcionalidades Poderosas</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="glass-panel p-6 sm:p-8 rounded-xl border border-white/15 border-t-4 border-t-secondary transition-transform hover:-translate-y-1"
            >
              <Icon name={card.icon as Parameters<typeof Icon>[0]["name"]} className="h-9 w-9 text-primary mb-4" />
              <h3 className="font-headline-md text-headline-md text-primary mb-2">{card.title}</h3>
              <p className="text-on-surface-variant font-body-md">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
