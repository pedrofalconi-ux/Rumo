import Icon from "./Icon";

export default function TravelerExperience() {
  return (
    <section className="py-section-v-padding px-gutter navy-section text-white overflow-hidden" id="experiencia-viajante">
      <div className="max-w-container-max-width mx-auto">
        <div className="text-center mb-14 sm:mb-24 space-y-4">
          <h2 className="font-headline-xl text-headline-xl">Sua agência no bolso do seu cliente</h2>
          <p className="font-body-lg text-primary-fixed-dim max-w-2xl mx-auto">
            Cada funcionalidade foi pensada para resolver problemas reais de agências e entregar uma experiência premium.
          </p>
        </div>

        {/* Feature 1: Guias & Mapas Offline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 lg:mb-32">
          <div className="order-2 lg:order-1 relative group">
            <div className="absolute -inset-4 bg-rumo-accent-yellow/10 blur-2xl rounded-full group-hover:bg-rumo-accent-yellow/20 transition-all"></div>
            <div className="relative glass-panel rounded-3xl p-3 sm:p-6 overflow-hidden">
              <img
                alt="Guias e Mapas Offline Interface"
                className="w-full h-auto rounded-xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuABATWSeqMwyRWFsvIzZjYo3PetGrP1fqnUIeGy2-tFu7vTpee1sN-4eOF0UiiJLFCedpp3XNV59UdUa4e86oPx_KluZtInsdgnEyTqHcRXwvKAm_ac1uDmVd_VwcsmOM1q8G9gERHHc1VvaA7rRHqLIWhh4UMORHLIolZfdpBHu1AHMciTN-G7qyooXjH1PVoSlx1T3ta5VuAi2LV1ycqJIsE9NRafQ4Q4UF1pIEoBozBPOR9p07UChlLnpnCMhvEZXOvF8b9dMm0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-10 sm:left-10 sm:right-10 bg-white rounded-2xl p-3 sm:p-4 shadow-xl">
                <div className="flex items-center gap-4 text-primary">
                  <Icon name="globe" className="h-6 w-6 text-rumo-accent-coral" />
                  <div>
                    <p className="font-bold">Restaurantes em Paris</p>
                    <p className="text-xs opacity-70">Acessível sem internet</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <span className="inline-block px-3 py-1 bg-rumo-accent-yellow text-on-secondary-fixed font-bold text-[10px] rounded uppercase tracking-widest">
              EXCLUSIVO
            </span>
            <h3 className="font-headline-xl text-4xl lg:text-5xl text-white">Guias &amp; Mapas Offline</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-rumo-accent-yellow font-black text-5xl">1.950+</span>
              <span className="text-primary-fixed-dim font-bold">destinos offline</span>
            </div>
            <p className="font-body-lg text-primary-fixed-dim leading-relaxed">
              Mais de 1.950 destinos globais com pontos de interesse, fotos, descrições e avaliações. Seu cliente nunca
              fica perdido, mesmo sem conexão de dados.
            </p>
          </div>
        </div>

        {/* Feature 2: Notificações Contextuais */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 lg:mb-32">
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 bg-rumo-accent-coral text-white font-bold text-[10px] rounded uppercase tracking-widest">
              DESTAQUE
            </span>
            <h3 className="font-headline-xl text-4xl lg:text-5xl text-white">Notificações Contextuais</h3>
            <p className="font-body-lg text-primary-fixed-dim leading-relaxed">
              Interações automáticas e personalizadas durante cada estágio da viagem. Alertas de voo, portão de embarque
              e lembretes de atividades direto no smartphone e smartwatch do viajante.
            </p>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-rumo-accent-coral/10 blur-2xl rounded-full group-hover:bg-rumo-accent-coral/20 transition-all"></div>
            <div className="relative flex justify-center gap-4">
              {/* iPhone Mockup */}
              <div className="w-56 sm:w-64 bg-black rounded-[3rem] p-3 border-4 border-white/20 shadow-2xl sm:rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                <div className="h-[420px] sm:h-[480px] bg-gradient-to-br from-indigo-900 to-primary rounded-[2.5rem] overflow-hidden p-5 sm:p-6 text-xs text-white">
                  <div className="w-20 h-5 bg-black/40 mx-auto rounded-full mb-8"></div>
                  <div className="bg-white/10 backdrop-blur p-3 rounded-xl mb-3 border border-white/10">
                    <p className="font-bold">Meu Agente • agora</p>
                    <p className="opacity-90">O seu voo AF006 vai decolar as 10:56PM do terminal 2E, portão A23. Fique atento!</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur p-3 rounded-xl border border-white/10 opacity-50">
                    <p className="font-bold text-[10px]">Lembrete • há 1h</p>
                    <p className="opacity-90">Transfer agendado para as 08:00 no lobby do hotel.</p>
                  </div>
                </div>
              </div>
              {/* Watch Mockup */}
              <div className="w-32 h-40 bg-black rounded-[2rem] p-1.5 border-4 border-white/10 shadow-2xl mt-24 rotate-[6deg] hover:rotate-0 transition-transform duration-500 self-center hidden sm:block">
                <div className="h-full bg-primary rounded-[1.5rem] flex flex-col items-center justify-center text-[10px] p-2 text-center text-white">
                  <Icon name="flight" className="h-5 w-5 text-rumo-accent-yellow mb-1" />
                  <p className="font-bold">Portão Alterado</p>
                  <p className="opacity-70">A23 → B12</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3: Itinerários & Atividades */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 lg:mb-32">
          <div className="order-2 lg:order-1 relative group">
            <div className="absolute -inset-4 bg-white/5 blur-2xl rounded-full"></div>
            <div className="relative glass-panel rounded-3xl p-5 sm:p-8">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-1/3 h-24 bg-white/5 rounded-xl animate-pulse"></div>
                  <div className="flex-1 space-y-2">
                    <div className="w-3/4 h-4 bg-white/20 rounded"></div>
                    <div className="w-full h-3 bg-white/10 rounded"></div>
                    <div className="w-1/2 h-3 bg-white/10 rounded"></div>
                  </div>
                </div>
                <div className="h-[1px] bg-white/10"></div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-rumo-accent-yellow"></div>
                    <div className="w-1/4 h-3 bg-white/20 rounded"></div>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded">
                    <div className="w-2/3 h-full bg-rumo-accent-yellow rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <span className="inline-block px-3 py-1 bg-white/10 text-white font-bold text-[10px] rounded uppercase tracking-widest border border-white/20">
              MULTIMÍDIA
            </span>
            <h3 className="font-headline-xl text-4xl lg:text-5xl text-white">Itinerários &amp; Atividades</h3>
            <p className="font-body-lg text-primary-fixed-dim leading-relaxed">
              Roteiros personalizados para viajantes individuais, grupos e eventos corporativos. Documentos, vouchers e
              passagens organizados de forma visual e intuitiva em um só lugar.
            </p>
          </div>
        </div>

        {/* Feature 4: Sua Marca Reconhecida */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 lg:mb-20">
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 bg-rumo-accent-yellow text-on-secondary-fixed font-bold text-[10px] rounded uppercase tracking-widest">
              PERSONALIZÁVEL
            </span>
            <h3 className="font-headline-xl text-4xl lg:text-5xl text-white">Sua Marca Reconhecida</h3>
            <p className="font-body-lg text-primary-fixed-dim leading-relaxed">
              Mantenha sua identidade visual em evidência. Inclua sua logo ou arte no app para que seu cliente tenha
              contato com sua marca a cada acesso, fortalecendo a confiança no seu serviço.
            </p>
          </div>
          <div className="relative flex justify-center">
            <div className="relative glass-panel rounded-2xl p-6 sm:p-10">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-white rounded-full mx-auto flex items-center justify-center shadow-inner">
                  <Icon name="sparkle" className="h-12 w-12 text-primary" />
                </div>
                <p className="font-bold text-xl">Sua Logo Aqui</p>
                <p className="text-sm opacity-50">App 100% White-Label</p>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center pt-10 sm:pt-20">
          <button className="w-full sm:w-auto justify-center font-button text-base sm:text-lg px-6 sm:px-12 py-4 sm:py-5 rounded-full hover:scale-105 transition-all active:scale-95 font-bold flex items-center gap-3 mx-auto bg-rumo-accent-coral text-white cursor-pointer shadow-lg hover:shadow-xl">
            Quero esses recursos na minha agência
            <Icon name="arrowRight" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
