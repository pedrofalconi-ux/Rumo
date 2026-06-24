import Icon from "./Icon";

export default function ProblemComparison() {
  return (
    <section
      className="py-section-v-padding px-gutter navy-section"
      data-audit-section="comparacao"
      id="diagnostico"
    >
      <div className="max-w-container-max-width mx-auto">
        <div className="text-center mb-14 space-y-4">
          <h2 className="font-headline-lg text-headline-lg text-primary">O custo invis&iacute;vel da gest&atilde;o manual</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">
            Sua ag&ecirc;ncia est&aacute; crescendo ou apenas trabalhando mais para manter o mesmo lugar?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <div className="light-panel p-6 sm:p-8 rounded-lg border border-white/10 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-rumo-accent-coral/10 rounded-full flex items-center justify-center text-rumo-accent-coral">
                <Icon name="alert" className="h-6 w-6" />
              </div>
              <h3 className="font-headline-md text-headline-md text-primary">A Situa&ccedil;&atilde;o Atual</h3>
            </div>

            <div className="space-y-8">
              <div>
                <p className="font-bold text-primary mb-2">Processos Manuais Exaustivos</p>
                <p className="text-on-surface-variant text-sm">
                  Consultores perdendo 60% do dia preenchendo planilhas e formatando vouchers em PDF.
                </p>
              </div>

              <div>
                <p className="font-bold text-primary mb-2">Invisibilidade da Marca</p>
                <p className="text-on-surface-variant text-sm">
                  Seu cliente recebe reservas de diversos portais, mas raramente v&ecirc; a logo da sua ag&ecirc;ncia no p&oacute;s-venda.
                </p>
              </div>

              <div className="pt-6 border-t border-outline-variant">
                <p className="italic font-bold text-primary">A Implica&ccedil;&atilde;o Cr&iacute;tica:</p>
                <p className="font-bold text-primary">
                  Quanto custa para sua ag&ecirc;ncia o tempo perdido com PDFs que ningu&eacute;m l&ecirc;?
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 sm:p-8 rounded-lg border-l-4 border-secondary text-white">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-rumo-accent-coral rounded-full flex items-center justify-center text-white">
                <Icon name="sparkle" className="h-6 w-6" />
              </div>
              <h3 className="font-headline-md text-headline-md">A Solu&ccedil;&atilde;o Rumo</h3>
            </div>

            <p className="mb-8 text-primary-fixed-dim">
              N&oacute;s n&atilde;o apenas digitalizamos seu processo, n&oacute;s libertamos sua equipe para o que realmente importa:{" "}
              <strong>relacionamento e estrat&eacute;gia.</strong>
            </p>

            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <Icon name="check" className="h-5 w-5 mt-1 text-secondary" />
                <div>
                  <p className="font-bold">Escalabilidade Imediata</p>
                  <p className="text-sm text-primary-fixed-dim">
                    Aumente sua capacidade de atendimento sem contratar mais pessoal, apenas otimizando o workflow.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Icon name="check" className="h-5 w-5 mt-1 text-secondary" />
                <div>
                  <p className="font-bold">Autoridade White-Label</p>
                  <p className="text-sm text-primary-fixed-dim">
                    Tecnologia de ponta no bolso do seu cliente, com a sua marca em absoluto destaque.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
