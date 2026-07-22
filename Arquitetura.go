// 📁 Mapeamento de Estrutura do Projeto
//
// Hobby_Fotografia/
// ├── .env.example                 // Exemplo de variáveis de ambiente
// ├── .gitignore                   // Ignora arquivos e diretórios no git
// ├── Arquitetura.go               // Mapeamento arquitetural do projeto
// ├── index.html                   // Arquivo HTML principal e ponto de montagem do React
// ├── LICENSE                      // Licença do repositório
// ├── metadata.json                // Metadados do projeto
// ├── package.json                 // Configuração de dependências e scripts do Node.js
// ├── package-lock.json            // Versões exatas das dependências instaladas
// ├── README.md                    // Documentação principal do repositório
// ├── referencias.md               // Arquivo de referências
// ├── tsconfig.json                // Configuração do compilador TypeScript
// ├── vite.config.ts               // Configuração do bundler Vite
// ├── public/                      // Arquivos estáticos servidos diretamente na raiz do servidor
// └── src/                         // Código-fonte da aplicação
//     ├── App.tsx                  // Componente de roteamento principal
//     ├── config.ts                // Variáveis estáticas de configuração do site e tema
//     ├── data.ts                  // Dados estruturados mockados (simulando um banco ou CMS)
//     ├── index.css                // Estilos globais (Tailwind e variáveis CSS customizadas)
//     ├── main.tsx                 // Ponto de entrada de renderização do React (React DOM)
//     ├── assets/                  // Imagens, SVGs e recursos internos
//     ├── components/              // Componentes React reutilizáveis de interface (UI)
//     │   ├── About.tsx            // Seção de sobre/premiações
//     │   ├── Contact.tsx          // Seção de contato
//     │   ├── FloatingContactForm.tsx// Formulário flutuante secundário
//     │   ├── Footer.tsx           // Rodapé do site com links
//     │   ├── Gallery.tsx          // Seção de grid da galeria
//     │   ├── GalleryCard.tsx      // Card individual de projeto da galeria
//     │   ├── Hero.tsx             // Header/Banner principal da página inicial
//     │   ├── Image.tsx            // Componente de carregamento inteligente de imagens
//     │   ├── Lightbox.tsx         // Visualizador de imagens em tela cheia
//     │   ├── NavBar.tsx           // Barra de navegação superior
//     │   ├── Publications.tsx     // Seção de publicações/artigos
//     │   ├── SEO.tsx              // Gerenciador de tags para SEO e meta-tags
//     │   ├── Services.tsx         // Seção de serviços oferecidos
//     │   ├── SmoothScroll.tsx     // Wrapper de scroll suave usando Lenis
//     │   ├── StaggeredMenu.css    // Estilos complexos para a animação do menu
//     │   └── StaggeredMenu.tsx    // Componente principal de menu interativo
//     ├── hooks/                   // Custom Hooks encapsulando lógicas complexas
//     │   └── useStaggeredMenu.ts  // Regra de negócio de animação e estados do menu GSAP
//     ├── pages/                   // Páginas inteiras correspondentes a rotas da aplicação
//     │   ├── ClientGallery.tsx    // Página dedicada a álbuns de clientes
//     │   └── Home.tsx             // Página inicial unificando seções
//     ├── styles/                  // Demais definições globais de estilo estrutural
//     └── utils/                   // Funções utilitárias puras (Agnósticas de UI)
//         ├── downloadImage.ts     // Lógica para download forçado de imagens via navegador
//         └── whatsapp.ts          // Gerador formatado de URL de integração com WhatsApp API
//
// 🏗️ Arquitetura
// - /src/components: Contém os blocos de construção da interface visual. Componentes devem idealmente focar em apresentação (dumb components).
// - /src/pages: Atuam como contêineres de componentes, unindo os blocos visuais e roteamento (smart components).
// - /src/hooks: Separa a lógica de ciclo de vida (React Hooks) complexa, promovendo o Princípio da Responsabilidade Única (SRP).
// - /src/utils: Contém lógicas de negócio e regras puras. Evita duplicação (DRY) isolando métodos compartilháveis em todo o projeto.
// - /src/config.ts & data.ts: Centralizam parâmetros estáticos de configuração, facilitando manutenção técnica e gestão de conteúdo sem editar componentes visuais.
//
// 🚀 Ponto de Entrada
// src/main.tsx é o responsável primário pelo bootstrap do React, renderizando o componente principal <App /> dentro da div#root exposta em index.html.
// O App.tsx coordena as rotas dinâmicas via react-router-dom.
//
// ⚙️ Configurações
// package.json armazena as bibliotecas usadas (como Vite, React, GSAP, Tailwind).
// vite.config.ts gerencia as etapas de bundling, desenvolvimento local e otimização para produção.
// tsconfig.json regula as diretrizes pesadas da tipagem de TypeScript.
