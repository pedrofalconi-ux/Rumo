"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

const navItems = [
  { href: "#inicio", id: "home", label: <>Home</> },
  { href: "#diagnostico", id: "produto", label: <>Produto</> },
  { href: "#experiencia-viajante", id: "experiencia", label: <>Experi&ecirc;ncia</> },
  { href: "#planos", id: "planos", label: <>Planos</> },
  { href: "#faq", id: "faq", label: <>FAQ</> },
];

const trackedSections = [
  { id: "inicio", navId: "home" },
  { id: "diagnostico", navId: "produto" },
  { id: "como-funciona", navId: "produto" },
  { id: "experiencia-viajante", navId: "experiencia" },
  { id: "funcionalidades", navId: "produto" },
  { id: "depoimentos", navId: "produto" },
  { id: "planos", navId: "planos" },
  { id: "faq", navId: "faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(navItems[0].id);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const offset = scrolled ? 96 : 120;
      const current = trackedSections.reduce((active, item) => {
        const section = document.getElementById(item.id);

        if (!section) {
          return active;
        }

        return section.getBoundingClientRect().top <= offset ? item.navId : active;
      }, navItems[0].id);

      setActiveSection((previous) => (previous === current ? previous : current));
    };

    window.addEventListener("scroll", handleScroll);
    const frame = window.requestAnimationFrame(handleScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-primary/86 backdrop-blur-xl shadow-sm">
      <div className={`${scrolled ? "h-16" : "h-20"} transition-all duration-300`}>
        <div className="max-w-container-max-width mx-auto flex h-full items-center justify-between px-gutter">
          <a className="flex items-center gap-3" href="#inicio" onClick={() => setMenuOpen(false)}>
            <img
              alt="Rumo"
              className="h-10 w-10 rounded-full shadow-lg shadow-black/20"
              src="/rumo-compass-mark.svg"
            />
            <span className="hidden sm:inline font-headline-md text-lg text-white">Rumo</span>
          </a>

          <div className="hidden md:flex items-center gap-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  aria-current={isActive ? "page" : undefined}
                  className={`font-button text-button px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-white/12 text-white"
                      : "text-primary-fixed-dim hover:bg-white/10 hover:text-white"
                  }`}
                  href={item.href}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="font-button text-sm sm:text-button bg-secondary text-on-primary px-4 sm:px-6 py-2.5 rounded-lg shadow-sm hover:opacity-90 transition-all active:scale-95">
              Testar gr&aacute;tis
            </button>
            <button
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="md:hidden h-11 w-11 rounded-lg border border-white/12 bg-white/8 text-white flex items-center justify-center active:scale-95 transition"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              <Icon name={menuOpen ? "x" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden border-t border-white/10 bg-primary/96 backdrop-blur-xl transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        } overflow-hidden`}
      >
        <div className="px-gutter py-4 space-y-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                aria-current={isActive ? "page" : undefined}
                className={`block rounded-lg px-4 py-3 font-button text-base transition-colors ${
                  isActive ? "bg-white/12 text-white" : "text-primary-fixed-dim hover:bg-white/10 hover:text-white"
                }`}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
