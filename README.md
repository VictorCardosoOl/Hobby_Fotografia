# Photographer Portfolio & Client Delivery System

Este projeto é um sistema híbrido construído em **React + Vite** (ao invés de Next.js, aproveitando a performance e fluidez extrema de uma Single Page Application para a vitrine visual). 

Ele atende a dois propósitos principais:
1. **Vitrine (Portfólio):** Uma interface de alta conversão, otimizada e imersiva para atração de leads, focada no impacto visual e na estética premium de premiações de design (Awwwards-style).
2. **Entregas (Área do Cliente):** Rotas dinâmicas protegidas, onde cada cliente recebe um link exclusivo para visualizar, compartilhar e baixar seu álbum final de fotografias.

## 🚀 Arquitetura e Tech Stack

- **Framework:** React + Vite (SPA ultra-rápida)
- **Roteamento:** React Router DOM (Simulando o comportamento de rotas SSG/Dinâmicas com `/` para a vitrine e `/client/:id` para galerias).
- **Estilização:** Tailwind CSS (focado em um design system dark, minimalista e de alto contraste).
- **Smooth Scroll:** Lenis (`@studio-freight/lenis`) para garantir uma rolagem contínua, suave e premium (buttery smooth scrolling).
- **Animações e Micro-interações:** Framer Motion (`motion/react`) atuando como substituto do GSAP para animações de entrada fluidas, stagger effects e transições de página sem travar o Event Loop.
- **Gerenciamento de Imagens:** O layout utiliza um layout Masonry (CSS Columns) para as galerias de clientes, permitindo que imagens em retrato e paisagem se encaixem perfeitamente sem cortes desnecessários, mantendo a proporção original de câmeras profissionais.

## 📁 Como Adicionar um Novo Ensaio (CMS Simulado)

Por ser focado em máxima performance sem banco de dados no estágio atual, o sistema utiliza uma estrutura de dados injetável localizada em `src/data.ts`.

Para criar uma nova galeria para um cliente:

1. Abra o arquivo `src/data.ts`.
2. Adicione uma nova chave ao objeto `CLIENT_GALLERIES` usando o slug da URL desejada (ex: `casamento-carol-e-bruno`).
3. Preencha os metadados (título, data, local), defina um **PIN de acesso** de 4 dígitos e adicione as URLs das fotos tratadas.

Exemplo:
```typescript
'casamento-carol-e-bruno': {
  title: 'Carol & Bruno',
  date: '24 de Outubro, 2025',
  location: 'Fazenda Vila Rica, SP',
  pin: '1234',
  cover: 'https://url-da-capa.jpg',
  images: [
    'https://url-da-foto-1.jpg',
    'https://url-da-foto-2.jpg'
  ]
}
```
O cliente poderá acessar a galeria através da URL `/client/casamento-carol-e-bruno` e precisará inserir o PIN `1234` para visualizar e baixar o material.

## 🛠️ Executando o Projeto

Se você clonar ou exportar este projeto:
1. Instale as dependências: `npm install`
2. Inicie o servidor de desenvolvimento: `npm run dev`
3. Para build de produção (estático): `npm run build`
