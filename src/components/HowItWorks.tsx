import Icon from "./Icon";

const steps = [
  {
    icon: "hub" as const,
    title: "Centralize",
    description: "Integre todos os seus fornecedores em uma interface unica de gestao e cotacao.",
  },
  {
    icon: "sparkle" as const,
    title: "Automatize",
    description: "Gere itinerarios multimidia e envios automaticos para smartphones em segundos.",
  },
  {
    icon: "insights" as const,
    title: "Analise",
    description: "Dashboards de rentabilidade e comportamento do cliente para decisoes baseadas em dados.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-section-v-padding px-gutter navy-section overflow-hidden" id="como-funciona">
      <div className="max-w-container-max-width mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-primary">Como a Rumo potencializa sua agencia</h2>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div
              className="glass-panel relative p-8 rounded-2xl text-center space-y-4 border-t-4 border-secondary"
              key={step.title}
            >
              <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mx-auto text-white">
                <Icon name={step.icon} className="h-7 w-7" />
              </div>
              <h3 className="font-headline-md text-headline-md text-primary">{step.title}</h3>
              <p className="text-on-surface-variant font-body-md">{step.description}</p>

              {index < steps.length - 1 ? (
                <div className="hidden md:flex absolute top-1/2 -right-9 -translate-y-1/2 text-rumo-accent-coral">
                  <Icon name="arrowRight" className="h-7 w-7" strokeWidth={1.7} />
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
