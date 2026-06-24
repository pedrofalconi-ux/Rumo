import Icon from "./Icon";

export default function Testimonials() {
  const reviews = [
    {
      stars: 5,
      quote: `"O Rumo mudou a forma como gerencio meus clientes. O que antes levava horas para cotar, hoje faço em minutos."`,
      name: "Marina Silva",
      role: "Agente de Viagens Senior",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ3J-DIy7yK1A6t6JCTYt1Bx7KLon_qFq_xJ81zPe7BfjwnPjafHewu3jTPSqqS8xeGaRcP5qCGfKP6YZhyFCbczAMY4Wi0pofJVSPEyK1ObwD9rmXNe2dd9vA7FR1O7is6kxnI1AFnT2d5z2sDcmO8jhqWgvQTdbDU5m_ItK1VjMJG836-DWt0xW2T8J4xetN-kVlOGiKNmtcoRM52KfJge139Bwfjtd_jgyN3h_wJFvV6VMWB6ZiAQuutNpCH-x8w-Sdrv-PbsQ",
    },
    {
      stars: 5,
      quote: `"Centralizar as reservas corporativas no Rumo economizou cerca de 25% do nosso orçamento anual de viagens."`,
      name: "Ricardo Antunes",
      role: "Diretor de Operações",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDK8eU0kWUeuuFzU3nTCJ0Cxlj33Fx0CUvgv-MePFYhexYwwJCxwgQ6DK2wZE9HZ7vPpNA33xIS2nrRFfDERkt6Qb8TU8WLQmaTJFUdX-HyK7lRSO9kCSi_vIg9T5xDp9FmuSX9DiGMhzMRin-h4U86drQlcutcKxDNWzRuUS7rb21U2UpyAPZeMeT5ixmFuYe3YS6s7-Ex_0JKm1oYHNrOZ4ZjEmq4ems1VRq4aUzT41Cooc4722y5F7bM0QtBliMheRbvmVkp42k",
    },
    {
      stars: 5,
      quote: `"Como viajante solo, a tranquilidade de ter o suporte do Rumo e todo o roteiro offline é impagável."`,
      name: "Julia Mendes",
      role: "Nômade Digital",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvYJZSbLLI_y-19-wAiVanIlCubp-DMuWgmKiusN7PXww0OI_T9u16gzXup-TL3VljAwF_EJG5GzqXkhKJgwaH9Se_EIqAqJZmlCq-xBdrBTd6fDoAOoCO_P1GIlczY_JN5052aDvTIPE1fsIEosiH3TDsO6mn30-bA_jRuTnB08TBA5qWx6PWPdZc-NtsZUzKufdGON3ATikFyQSYYzrFdFFOSWliBJ57tcKMNfZjJFALID-fS9XpgDdIa2iccgKGKjamPxPhWuM",
    },
  ];

  return (
    <section className="py-section-v-padding px-gutter navy-section text-white" id="depoimentos">
      <div className="max-w-container-max-width mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="font-headline-lg text-headline-lg">O que dizem sobre a Rumo</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="glass-panel p-6 sm:p-8 rounded-2xl space-y-4">
              <div className="flex text-secondary-fixed">
                {[...Array(rev.stars)].map((_, i) => (
                  <Icon key={i} name="star" className="h-5 w-5" />
                ))}
              </div>
              <p className="font-body-md italic text-primary-fixed-dim">{rev.quote}</p>
              <div className="pt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden">
                  <img alt={rev.name} className="w-full h-full object-cover" src={rev.avatar} />
                </div>
                <div>
                  <p className="font-bold">{rev.name}</p>
                  <p className="text-xs text-primary-fixed-dim">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
