"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "annually">("monthly");

  const getPrice = (monthlyVal: number) => {
    if (billing === "annually") {
      const discountPrice = Math.floor(monthlyVal * 0.8);
      return `R$ ${discountPrice}`;
    }
    return `R$ ${monthlyVal}`;
  };

  return (
    <section className="py-section-v-padding px-gutter navy-section" id="planos">
      <div className="max-w-container-max-width mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline-lg text-headline-lg text-primary">Preços Transparentes</h2>
          <div className="mt-6 inline-flex max-w-full items-center gap-1.5 sm:gap-2 bg-white p-1.5 rounded-full border border-white/30 shadow-lg shadow-black/10">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-5 sm:px-7 py-2.5 rounded-full font-button text-sm sm:text-button transition-all cursor-pointer ${
                billing === "monthly"
                  ? "bg-secondary-fixed text-primary shadow-sm font-bold"
                  : "text-primary/75 hover:bg-primary/5 hover:text-primary"
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBilling("annually")}
              className={`px-5 sm:px-7 py-2.5 rounded-full font-button text-sm sm:text-button transition-all cursor-pointer flex items-center gap-2 ${
                billing === "annually"
                  ? "bg-secondary-fixed text-primary shadow-sm font-bold"
                  : "text-primary/75 hover:bg-primary/5 hover:text-primary"
              }`}
            >
              Anual{" "}
              <span className="bg-secondary-fixed text-primary text-[10px] px-2 py-0.5 rounded-full font-bold">
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* Starter */}
          <div className="light-panel p-6 sm:p-8 rounded-2xl border border-white/10 pricing-card-shadow flex flex-col h-full">
            <h3 className="font-headline-md text-headline-md text-primary mb-2">Starter</h3>
            <div className="mb-6">
              <span className="text-3xl font-extrabold text-primary">R$ 0</span>
              <span className="text-on-surface-variant">
                {billing === "annually" ? "/mês (anual)" : "/mês"}
              </span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> 1 usuário
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> 5 reservas/mês
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Suporte por e-mail
              </li>
            </ul>
            <button className="w-full py-3 mt-auto rounded-lg border-2 border-primary text-primary font-button text-button hover:bg-primary/5 transition-all cursor-pointer">
              Começar Grátis
            </button>
          </div>

          {/* Pro (Highlighted) */}
          <div className="light-panel p-6 sm:p-8 rounded-2xl border-2 border-secondary pricing-card-shadow flex flex-col h-full relative transform lg:scale-105">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-white font-bold text-xs px-4 py-1 rounded-full">
              RECOMENDADO
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-2">Pro</h3>
            <div className="mb-6">
              <span className="text-3xl font-extrabold text-primary">{getPrice(97)}</span>
              <span className="text-on-surface-variant font-normal text-base">
                {billing === "annually" ? "/mês (anual)" : "/mês"}
              </span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-2 text-sm text-primary font-bold">
                <Icon name="check" className="h-4 w-4 text-secondary" /> 3 usuários
              </li>
              <li className="flex items-center gap-2 text-sm text-primary font-bold">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Reservas Ilimitadas
              </li>
              <li className="flex items-center gap-2 text-sm text-primary font-bold">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Relatórios Avançados
              </li>
              <li className="flex items-center gap-2 text-sm text-primary font-bold">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Suporte Chat Prioritário
              </li>
            </ul>
            <button className="w-full py-3 mt-auto rounded-lg bg-secondary text-white font-button text-button hover:opacity-90 shadow-md transition-all cursor-pointer">
              Assinar Agora
            </button>
          </div>

          {/* Business */}
          <div className="light-panel p-6 sm:p-8 rounded-2xl border border-white/10 pricing-card-shadow flex flex-col h-full">
            <h3 className="font-headline-md text-headline-md text-primary mb-2">Business</h3>
            <div className="mb-6">
              <span className="text-3xl font-extrabold text-primary">{getPrice(297)}</span>
              <span className="text-on-surface-variant">
                {billing === "annually" ? "/mês (anual)" : "/mês"}
              </span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> 10 usuários
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Dashboards Customizados
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Workflows de Aprovação
              </li>
            </ul>
            <button className="w-full py-3 mt-auto rounded-lg border-2 border-primary text-primary font-button text-button hover:bg-primary/5 transition-all cursor-pointer">
              Falar com Vendas
            </button>
          </div>

          {/* Enterprise */}
          <div className="light-panel p-6 sm:p-8 rounded-2xl border border-white/10 pricing-card-shadow flex flex-col h-full">
            <h3 className="font-headline-md text-headline-md text-primary mb-2">Enterprise</h3>
            <div className="mb-6">
              <span className="text-3xl font-extrabold text-primary">Sob consulta</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Usuários Ilimitados
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Integração via API
              </li>
              <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                <Icon name="check" className="h-4 w-4 text-secondary" /> Gerente de Conta Dedicado
              </li>
            </ul>
            <button className="w-full py-3 mt-auto rounded-lg border-2 border-primary text-primary font-button text-button hover:bg-primary/5 transition-all cursor-pointer">
              Personalizar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
