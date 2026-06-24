import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="bg-primary pt-16 pb-8 text-on-primary border-t border-white/10">
      <div className="max-w-container-max-width mx-auto px-gutter grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <img
            alt="Rumo"
            className="h-12 w-12 rounded-full"
            src="/rumo-compass-mark.svg"
          />
          <p className="text-primary-fixed-dim text-sm">
            Redefinindo a bússola do turismo digital através de tecnologia e confiança.
          </p>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
              href="#"
            >
              <Icon name="globe" className="h-5 w-5" />
            </a>
            <a
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
              href="#"
            >
              <Icon name="mail" className="h-5 w-5" />
            </a>
            <a
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
              href="#"
            >
              <Icon name="share" className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg text-white">Produto</h4>
          <ul className="space-y-4 text-primary-fixed-dim text-sm">
            <li>
              <a className="hover:text-white transition-colors" href="#funcionalidades">
                Funcionalidades
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="#planos">
                Preços
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="#">
                Estudos de Caso
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg text-white">Empresa</h4>
          <ul className="space-y-4 text-primary-fixed-dim text-sm">
            <li>
              <a className="hover:text-white transition-colors" href="#">
                Sobre Nós
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="#">
                Carreiras
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="#">
                Blog
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg text-white">Baixe o App</h4>
          <div className="space-y-4">
            <button className="flex items-center gap-3 bg-white/10 p-3 rounded-lg w-full border border-white/20 hover:bg-white/20 transition-all text-white cursor-pointer text-left">
              <Icon name="phone" className="h-5 w-5" />
              <div className="text-left">
                <p className="text-[10px] opacity-70">Download on the</p>
                <p className="font-bold text-sm leading-none">App Store</p>
              </div>
            </button>
            <button className="flex items-center gap-3 bg-white/10 p-3 rounded-lg w-full border border-white/20 hover:bg-white/20 transition-all text-white cursor-pointer text-left">
              <Icon name="playStore" className="h-5 w-5" />
              <div className="text-left">
                <p className="text-[10px] opacity-70">Get it on</p>
                <p className="font-bold text-sm leading-none">Google Play</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-container-max-width mx-auto px-gutter border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-fixed-dim">
        <p>© 2026 Rumo SaaS. Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <a className="hover:text-white" href="#">
            Privacidade
          </a>
          <a className="hover:text-white" href="#">
            Termos de Uso
          </a>
        </div>
      </div>
    </footer>
  );
}
