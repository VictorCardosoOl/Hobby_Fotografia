<div align="center">
  <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop" alt="Hero Image" width="100%" style="border-radius: 12px; margin-bottom: 24px;" />
  
  # Victor Cunha | Creative Direction & Photography
  
  **Um portfólio digital cinematográfico, imersivo e de alto padrão para diretores criativos e fotógrafos.**

  [![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite_6-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)](https://www.framer.com/motion/)
  [![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg?style=for-the-badge)](https://www.gnu.org/licenses/gpl-3.0)

  <p align="center">
    <a href="#-sobre-o-projeto">Sobre</a> •
    <a href="#-principais-funcionalidades">Funcionalidades</a> •
    <a href="#-arquitetura-do-projeto">Arquitetura</a> •
    <a href="#-tecnologias-utilizadas">Tecnologias</a> •
    <a href="#-como-executar-o-projeto">Como Executar</a>
  </p>
</div>

---

## 📖 Sobre o Projeto

Este repositório contém o código-fonte de um **Portfólio Digital Premium** projetado para profissionais das áreas de fotografia de luxo, direção de arte e moda (neste contexto, ilustrado pela identidade de "Victor Cunha"). 

**O Problema:** Profissionais de áreas visuais frequentemente sofrem com templates engessados que não transmitem o nível de exclusividade e refinamento de seus trabalhos. Galerias lentas, tipografia padrão e layouts rígidos quebram a imersão.
**O Objetivo:** Criar uma experiência na web tão sofisticada quanto o trabalho artístico apresentado. O projeto foi arquitetado não apenas para exibir fotos, mas para conduzir o usuário através de uma narrativa visual utilizando animações de entrada fluidas, scroll macio e proporções tipográficas meticulosamente calculadas.

**Público-alvo:** 
* Clientes High-End (Marcas de luxo, Revistas editoriais).
* Diretores de Arte e Recrutadores.
* Usuários que valorizam estética e performance (UI/UX).

---

## 📸 Demonstração

*(Substitua os links abaixo pelas imagens reais do seu projeto quando realizar o deploy)*

<div align="center">
  <table>
    <tr>
      <td align="center"><b>Desktop View (Hero)</b></td>
      <td align="center"><b>Mobile View (Responsivo)</b></td>
    </tr>
    <tr>
      <td><img src="https://via.placeholder.com/600x400/E5E5E5/333333?text=Desktop+Hero+Screenshot" alt="Desktop View"></td>
      <td><img src="https://via.placeholder.com/300x400/E5E5E5/333333?text=Mobile+View" alt="Mobile View"></td>
    </tr>
  </table>
</div>

> 🔗 **Live Demo:** [victorcunha-portfolio.com.br](https://seu-link-de-deploy-aqui.com) *(Insira o link após o deploy)*

---

## ✨ Principais Funcionalidades

| Recurso | Descrição Técnica | Impacto no Produto |
| :--- | :--- | :--- |
| **Scroll Suave (Smooth Scrolling)** | Implementação da biblioteca `lenis` para sequestro suave de rolagem nativa. | Elimina engasgos de rolagem padrão, criando uma sensação imersiva e cinematográfica. |
| **Tipografia & Layout Fluidos** | Uso massivo da função `clamp()` no Tailwind CSS para tamanhos de fontes e espaçamentos. | Responsividade orgânica sem saltos bruscos entre breakpoints. |
| **Microinterações Avançadas** | Animações de entrada, parallax e máscaras de recorte gerenciadas via `motion/react`. | Feedback tátil e encantamento visual ao navegar pelo portfólio. |
| **Roteamento Dinâmico de Galerias** | Navegação Client-Side com `react-router-dom` para álbuns de clientes protegidos (`/album/:id`). | Permite entrega de materiais exclusivos sem recarregar a página. |
| **Formulário de Contato Inteligente** | Modais interativos com pré-formatação de orçamentos e redirecionamento direto para o WhatsApp. | Aumento na taxa de conversão e agilidade no atendimento de leads qualificados. |

---

## 🏗 Arquitetura do Projeto

A base de código segue uma separação clara de responsabilidades (SoC - Separation of Concerns), privilegiando a modularidade e o reuso de componentes React.

```text
src/
├── components/          # Componentes visuais isolados (UI e blocos de layout)
│   ├── About.tsx        # Seção "Sobre" com animações stagger
│   ├── Contact.tsx      # Lógica de modal e contato
│   ├── Gallery.tsx      # Galeria e integração de Lightbox
│   ├── Hero.tsx         # Primeira dobra (Above the fold) e layout principal
│   ├── NavBar.tsx       # Navegação do topo com animações
│   └── SmoothScroll.tsx # Wrapper global de scroll suave (Lenis)
├── pages/               # Páginas completas (Vistas roteadas)
│   ├── Home.tsx         # Landing Page principal agregadora
│   └── ClientGallery.tsx# Rota dinâmica para entrega de fotos a clientes
├── data/                # Mock de dados e estado estático inicial
├── types/               # (Opcional) Interfaces globais do TypeScript
├── App.tsx              # Configuração global de rotas
├── index.css            # Diretivas do Tailwind e variáveis globais
└── main.tsx             # Entry point React (Bootstrapping)
```

---

## 🛠 Tecnologias Utilizadas

| Tecnologia | Finalidade | Versão |
| :--- | :--- | :--- |
| **React** | Biblioteca core para renderização de interfaces (Client-side Rendering). | `^19.0.1` |
| **Vite** | Build tool ultrarrápido com Hot Module Replacement (HMR) instantâneo. | `^6.2.3` |
| **TypeScript** | Tipagem estática rigorosa para prevenção de runtime errors. | `~5.8.2` |
| **Tailwind CSS** | Framework CSS Utility-First para estilização ágil e responsiva. | `^4.1.14` |
| **Framer Motion** | Engine de animação declarativa para as interações de UI/UX. | `^12.23.24` |
| **Lenis** | Smooth Scroll leve e performático. | `^1.3.25` |
| **React Router** | Gerenciamento de rotas e Single Page Application (SPA). | `^7.18.1` |
| **Lucide React** | Biblioteca de ícones vetoriais consistentes. | `^0.546.0` |

---

## 🧠 Decisões Técnicas

1. **Abordagem Utility-First (Tailwind 4):**
   A escolha do Tailwind elimina a necessidade de alternar contextos entre arquivos `.tsx` e `.css`. Isso acelerou o desenvolvimento de componentes isolados, enquanto mantivemos variáveis tipográficas globais limpas. A migração recente para a função `clamp()` no Tailwind resolveu os problemas de breakpoints rígidos no Hero e tipografia, permitindo escala fluida matemática real.
2. **Framer Motion vs CSS Puro:**
   Embora o CSS moderno suporte ótimas transições, o `motion/react` nos deu controle absoluto sobre *staggering* (cascatas de entrada), monitoramento da progressão do scroll (`useScroll`) e interpolação de física (`useSpring`), algo fundamental para o feel Premium exigido.
3. **Gerenciamento de Estado:**
   Pela natureza majoritariamente visual e de exibição de dados (Portfólio), optou-se por estado local do React (`useState`, `useRef`), evitando o overhead de bibliotecas como Redux ou Zustand, que seriam *overengineering* para o escopo atual.

---

## 🎨 Experiência do Usuário (UX) & Performance

* **Mobile-First Real:** Estrutura concebida primariamente para dispositivos móveis, que escalam até dimensões `3xl` sem quebrar.
* **Layout Shifts Zeros (CLS):** Todas as seções e imagens têm `aspect-ratio` e dimensões projetadas em contêineres para evitar pulos de tela (Cumulative Layout Shift) no carregamento.
* **Tato e Resposta Visual (Feedback):** Todos os elementos clicáveis têm transições de `opacity`, ou mudanças de cor `transition-colors duration-500` intencionais.

---

## 🚀 Como Executar o Projeto

**Pré-requisitos:**
* [Node.js](https://nodejs.org/en/) (Versão LTS, ex: 18.x ou superior).
* Gerenciador de pacotes (npm, yarn ou pnpm).

**Passo a passo:**

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/victor-cunha-portfolio.git
   cd victor-cunha-portfolio
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   *O projeto estará rodando em `http://localhost:3000`.*

4. **Gere o Build de Produção:**
   ```bash
   npm run build
   ```

---

## 🗺 Roadmap (Melhorias Futuras)

- [ ] **Integração de CMS Headless:** (Ex: Sanity ou Strapi) para permitir edição dinâmica das fotos sem necessidade de commit no código.
- [ ] **Lazy Loading Avançado:** Implementar BlurHash ou lqip para carregamento de imagens de ultra-resolução.
- [ ] **Internacionalização (i18n):** Adicionar suporte nativo para Inglês (`en-US`) visando clientes globais.
- [ ] **Otimizações E2E:** Adicionar testes ponta-a-ponta utilizando Playwright ou Cypress.

---

## 🎓 Qualidade de Código & Aprendizados

Neste projeto, enfrentei o desafio comum de **conter layouts tipográficos fluidos** em monitores gigantes (Ultrawide) e telas minúsculas (Foldables). 

**Solução Implementada:** Ao invés de lutar com dezenas de Media Queries limitantes, refatorei toda a arquitetura de fontes para utilizar o `clamp()`, em combinação com a reestruturação da altura das camadas usando `min-h-screen` e `mx-auto` limitadores `max-w-[2560px]`. O resultado não é apenas um site responsivo, mas um layout que *escala proporcionalmente*, demonstrando domínio profundo sobre Arquitetura CSS moderna.

---

## 🧑‍💻 Autor

**Victor Cunha**
*Senior Frontend Engineer & Creative Developer*

Sou um engenheiro de software fascinado pela interseção entre código de alta performance e design meticuloso. Foco em arquiteturas escaláveis e experiências de usuário inesquecíveis.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/seu-linkedin)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/seu-usuario)
[![Portfolio](https://img.shields.io/badge/Website-000000?style=for-the-badge&logo=About.me&logoColor=white)](https://seu-portfolio.com)

---

## 🤝 Contribuição

Este é um projeto open source e contribuições são muito bem-vindas! Siga os passos abaixo:

1. Faça o **Fork** do projeto
2. Crie uma **Branch** para sua Feature (`git checkout -b feature/MinhaFeatureIncrivel`)
3. Adicione suas mudanças (`git commit -m 'Feat: Adiciona nova animação no Hero'`)
4. Faça o **Push** para a Branch (`git push origin feature/MinhaFeatureIncrivel`)
5. Abra um **Pull Request** detalhando sua alteração.

---

## 📄 Licença

Este projeto está licenciado sob a **GNU General Public License v3.0 (GPL-3.0)**. 
Você pode utilizar, modificar e distribuir este software desde que qualquer trabalho derivado também seja distribuído sob a mesma licença.

Para mais informações consulte o arquivo [LICENSE](./LICENSE) neste repositório.

<div align="center">
  <br>
  <i>Desenvolvido com excelência técnica por Victor Cunha.</i>
</div>
