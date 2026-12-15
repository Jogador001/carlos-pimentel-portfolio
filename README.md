<p align="center">
  <img src=".github/assets/portfolio-banner.svg" alt="Carlos Daniel Pimentel — sites com presença e personalidade" width="100%" />
</p>

<p align="center">
  <a href="#português"><strong>Português</strong></a> ·
  <a href="#english"><strong>English</strong></a> ·
  <a href="https://github.com/Jogador001"><strong>GitHub</strong></a> ·
  <a href="https://www.instagram.com/daniell_eth/"><strong>Instagram</strong></a> ·
  <a href="https://wa.me/5583999649722"><strong>WhatsApp</strong></a>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-111111?style=for-the-badge&logo=react&logoColor=F3E9D2" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-111111?style=for-the-badge&logo=typescript&logoColor=F3E9D2" />
  <img alt="TanStack Start" src="https://img.shields.io/badge/TanStack-Start-D92323?style=for-the-badge&logoColor=FFF8EA" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-111111?style=for-the-badge&logo=tailwindcss&logoColor=F3E9D2" />
  <img alt="Bilingual PT EN" src="https://img.shields.io/badge/PT%20%2F%20EN-Bil%C3%ADngue-D92323?style=for-the-badge&logoColor=FFF8EA" />
</p>

---

## Português

Portfólio pessoal de **Carlos Daniel Pimentel**, desenvolvedor e designer do Nordeste do Brasil. O projeto apresenta seu trabalho com sites e landing pages para empresas locais, com uma identidade visual editorial forte e contato direto — sem loja, preços, pacotes ou formulário.

> **Sites com presença e personalidade.**

### Destaques

- Cinco páginas separadas: **Início, Projetos, Serviços, Sobre e Contato**
- Experiência completa em **português e inglês**
- Temas **claro e escuro**, com preferência salva no navegador
- Visual de pôster editorial: preto/carvão, creme de papel envelhecido e vermelho vivo
- Tipografia gigante, halftone, grão, recortes e estrela explosiva como símbolo
- Animações e profundidade visual sem prejudicar leitura ou navegação
- Layout responsivo pensado também para celular
- Respeito a `prefers-reduced-motion`
- Contato direto por WhatsApp, Instagram e e-mail
- Projetos conceituais identificados com honestidade, sem clientes ou resultados inventados

### Tecnologias

- [React](https://react.dev/) e [TypeScript](https://www.typescriptlang.org/)
- [TanStack Start](https://tanstack.com/start) e [TanStack Router](https://tanstack.com/router)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vite.dev/) e [Bun](https://bun.sh/)
- [Vitest](https://vitest.dev/) para testes
- [Zod](https://zod.dev/) para validação de parâmetros

### Como executar

Pré-requisito: [Bun](https://bun.sh/) instalado.

```bash
git clone https://github.com/Jogador001/carlos-pimentel-portfolio.git
cd carlos-pimentel-portfolio
bun install --frozen-lockfile
bun run dev
```

Depois, abra o endereço local mostrado no terminal.

### Comandos úteis

| Comando | O que faz |
| --- | --- |
| `bun run dev` | Inicia o ambiente de desenvolvimento |
| `bun run test` | Executa os testes |
| `bun run build` | Gera a versão de produção |
| `bun run preview` | Visualiza a versão gerada |
| `bun run lint` | Verifica o código com ESLint |
| `bun run format` | Formata os arquivos com Prettier |

### Estrutura principal

```text
src/
├── components/portfolio/  # Conteúdo bilíngue, layout e metadados
├── components/ui/         # Componentes de interface reutilizáveis
├── lib/                   # Utilidades, erros e headers de segurança
├── routes/                # Páginas separadas do portfólio
├── test/                  # Testes de rotas, contato e segurança
├── router.tsx             # Configuração do roteador
├── server.ts              # Entrada do servidor e resposta segura
└── styles.css             # Identidade visual, temas e animações
```

### Segurança

Este repositório não deve conter senhas, tokens, chaves de API ou arquivos `.env` reais. Segredos pertencem ao armazenamento seguro da hospedagem/plataforma, nunca ao código público ou ao navegador.

O projeto também foi estruturado para:

- não coletar dados por formulário;
- não expor endpoints administrativos ou de contato;
- validar o parâmetro de idioma;
- enviar headers de segurança, incluindo uma Content-Security-Policy de base;
- manter dependências revisadas antes da publicação.

Detalhes e limites dependentes de hospedagem/domínio estão em [`SECURITY.md`](SECURITY.md).

### Status

Projeto publicado na Vercel em [carlos-pimentel-portfolio.vercel.app](https://carlos-pimentel-portfolio.vercel.app). A foto pessoal de Carlos e novas facilidades de acessibilidade para pessoas leigas ou mais velhas estão previstas para uma próxima rodada de ajustes.

### Contato

- WhatsApp: [conversar com Carlos](https://wa.me/5583999649722)
- Instagram: [@daniell_eth](https://www.instagram.com/daniell_eth/)
- E-mail: [danielpimentelcd@gmail.com](mailto:danielpimentelcd@gmail.com)
- GitHub: [@Jogador001](https://github.com/Jogador001)

---

## English

Personal portfolio of **Carlos Daniel Pimentel**, a web developer and designer from Northeast Brazil. The project introduces his work building websites and landing pages for local businesses through a bold editorial identity and direct contact — with no store, pricing, packages or contact form.

> **Websites with presence and personality.**

### Highlights

- Five separate pages: **Home, Projects, Services, About and Contact**
- Complete experience in **Portuguese and English**
- **Light and dark themes**, with the preference saved in the browser
- Editorial poster identity in charcoal black, aged-paper cream and vivid red
- Oversized typography, halftone, grain, cutouts and a recurring starburst mark
- Motion and visual depth without harming readability or navigation
- Responsive layout designed for mobile as its own experience
- Respect for `prefers-reduced-motion`
- Direct contact through WhatsApp, Instagram and email
- Concept projects clearly labeled, with no invented clients or results

### Tech stack

React, TypeScript, TanStack Start, TanStack Router, Tailwind CSS, Vite, Bun, Vitest and Zod.

### Run locally

```bash
git clone https://github.com/Jogador001/carlos-pimentel-portfolio.git
cd carlos-pimentel-portfolio
bun install --frozen-lockfile
bun run dev
```

Then open the local address shown in your terminal.

### Security and status

No passwords, tokens, API keys or real `.env` files belong in this repository. Secrets must stay in the hosting/platform secret storage and out of public code and browser bundles. See [`SECURITY.md`](SECURITY.md) for the current review and hosting-dependent limits.

This project is published on Vercel at [carlos-pimentel-portfolio.vercel.app](https://carlos-pimentel-portfolio.vercel.app).

### Contact

- WhatsApp: [message Carlos](https://wa.me/5583999649722)
- Instagram: [@daniell_eth](https://www.instagram.com/daniell_eth/)
- Email: [danielpimentelcd@gmail.com](mailto:danielpimentelcd@gmail.com)
- GitHub: [@Jogador001](https://github.com/Jogador001)

---

<p align="center">
  <strong>Feito no Nordeste. Pensado para ir além.</strong><br />
  <sub>Made in Northeast Brazil. Built to go further.</sub>
</p>

<p align="center">
  <sub>© Carlos Daniel Pimentel. Todos os direitos reservados. / All rights reserved.</sub>
</p>
