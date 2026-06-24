"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function FAQ() {
  const faqItems = [
    {
      q: "A Rumo é uma agência de viagens?",
      a: "Não, o Rumo é uma plataforma tecnológica que facilita a gestão e compra de viagens através de integrações diretas com os maiores fornecedores do mercado.",
    },
    {
      q: "Como funcionam as taxas de reserva?",
      a: "Trabalhamos com tarifas líquidas e repassamos o melhor valor possível. Nossos planos de assinatura cobrem a utilização da plataforma, eliminando taxas abusivas por reserva.",
    },
    {
      q: "Posso cancelar minha assinatura a qualquer momento?",
      a: "Sim! Não temos fidelidade em nossos planos mensais. No plano anual, você garante o desconto e pode utilizar por todo o período contratado.",
    },
    {
      q: "O suporte 24h atende emergências de viagem?",
      a: "Sim, nosso suporte especializado está pronto para auxiliar em cancelamentos de voos, problemas com check-in ou qualquer imprevisto logístico.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section className="py-section-v-padding px-gutter navy-section" id="faq">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-headline-lg text-headline-lg text-primary">Dúvidas Frequentes</h2>
        </div>
        <div className="space-y-4">
          {faqItems.map((item, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer text-left focus:outline-none"
                >
                  <span className="font-headline-md text-primary text-lg font-bold">{item.q}</span>
                  <Icon
                    name="chevronDown"
                    className={`h-5 w-5 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? "max-h-72 sm:max-h-40 border-t border-white/10" : "max-h-0"
                  }`}
                >
                  <div className="p-5 sm:p-6 text-on-surface-variant font-body-md">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
