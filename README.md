# Rumo | Monte, compre e gerencie sua viagem

Uma Landing Page moderna e de alta fidelidade para a plataforma **Rumo**, desenvolvida para agências e viajantes que buscam otimização, economia e uma experiência de viagem sem atritos. Este projeto foi portado de um design Stitch para uma aplicação web real em **Next.js** utilizando as novidades do **Tailwind CSS v4**.

---

## 🚀 Tecnologias Utilizadas

- **Core**: [Next.js 16 (App Router)](https://nextjs.org/) & [React 19](https://react.dev/)
- **Estilização**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Tipografia**: [Inter](https://fonts.google.com/specimen/Inter) e [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) via `next/font/google`
- **Ícones**: [Material Symbols Outlined](https://fonts.google.com/icons) e componente customizado de ícones SVG.
- **Linting**: [ESLint](https://eslint.org/)

---

## ✨ Funcionalidades e Diferenciais

1. **Navegação Inteligente**: Navbar interativa que reduz de tamanho suavemente ao rolar a página (`h-20` para `h-16`) para melhor usabilidade.
2. **Experiência do Viajante (Tema Premium Dark)**: Seção premium com simulações responsivas de telas de smartphone (notificações push) e smartwatch para guias offline e alertas de voo.
3. **Preços Interativos**: Seletor dinâmico de cobrança (Mensal vs Anual) que recalcula automaticamente o preço dos planos aplicando 20% de desconto no modo anual.
4. **Acordeão de FAQ**: Seção de Dúvidas Frequentes desenvolvida com controle de estado nativo do React, oferecendo transição suave.
5. **Scroll Reveal Animations**: Efeito de surgimento gradual dos elementos conforme o usuário navega pela tela, agregando dinamismo.
6. **Ferramenta de Auditoria (Modo Teste)**: Contém uma ferramenta de diagnóstico embarcada. Para ativá-la, basta adicionar o parâmetro `?modo=testes`, `?audit=1` ou `?test=1` na URL da aplicação, abrindo um painel flutuante de verificação de layout, imagens, links e ícones.

---

## 🛠️ Como Iniciar o Projeto

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Passos para Execução:

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra a aplicação no seu navegador:
   Acesse **[http://localhost:3000](http://localhost:3000)**.

### Compilação de Produção:

Para gerar um build de produção otimizado e testar o build do projeto:
```bash
npm run build
```

---

## 📁 Estrutura de Pastas Principal

```text
├── public/                 # Imagens, SVGs e ícones globais
├── src/
│   ├── app/
│   │   ├── favicon.ico     # Ícone do navegador
│   │   ├── globals.css     # Estilos globais (Tailwind 4, @theme e @utility)
│   │   ├── layout.tsx      # Layout raiz da aplicação e fontes
│   │   └── page.tsx        # Página principal (Home)
│   └── components/         # Componentes reutilizáveis
│       ├── FAQ.tsx         # Acordeão de FAQ
│       ├── Features.tsx    # Grid de funcionalidades
│       ├── Footer.tsx      # Rodapé institucional
│       ├── Hero.tsx        # Banner principal e CTA
│       ├── HowItWorks.tsx  # Etapas de funcionamento
│       ├── Icon.tsx        # Helper para exibição de ícones SVG
│       ├── LandingAudit.tsx# Painel de testes e auditoria rápida
│       ├── Navbar.tsx      # Barra de navegação com animação de scroll
│       ├── Pricing.tsx     # Tabelas de preços com toggle mensal/anual
│       ├── ScrollReveal.tsx# Componente de controle de animação de scroll
│       ├── Testimonials.tsx# Depoimentos dos clientes
│       └── TravelerExperience.tsx # Detalhamento da experiência (Dark mode)
├── tailwind.config.ts      # Configuração adicional (se herdada)
└── tsconfig.json           # Configuração do TypeScript
```

---

## 📝 Licença
Desenvolvido como parte do projeto **Rumo SaaS**. Todos os direitos reservados.
