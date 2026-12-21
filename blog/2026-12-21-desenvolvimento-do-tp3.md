---
slug: desenvolvimento-do-tp3
title: Como criámos este site com Docusaurus
authors: [miguel]
tags: [docusaurus, tp3, markdown]
---

No **TP3** o objetivo foi criar um site para publicitar a aplicação Gestão de Festivais. Nesta publicação contamos como o construímos com o **Docusaurus** e como dividimos o trabalho.

{/* truncate */}

## Criação do site com Docusaurus

O **Docusaurus** é uma ferramenta que transforma ficheiros **Markdown** num site. Precisa do **Node.js** instalado.

1. O projeto foi criado com o modelo `classic`, que já inclui página inicial, documentação e blog:

   ```bash
   npx create-docusaurus@latest gestao-festivais-site classic
   ```

2. Para ver o site no próprio computador enquanto se trabalha:

   ```bash
   npm install
   npm start
   ```

3. Depois configurámos o ficheiro `docusaurus.config.js` (título, idioma em português, menu e rodapé) e a publicação automática no **GitHub Pages**.

## Organização do site

O site está dividido em três partes:

```text
gestao-festivais-site/
├── docs/                 → documentação da aplicação
│   ├── intro.md
│   └── funcionalidades/  → uma página por funcionalidade
├── blog/                 → publicações como esta
└── src/pages/            → página inicial e página da equipa
```

Cada funcionalidade da aplicação tem uma **página própria**, com o objetivo, os passos, as regras de validação e um exemplo de utilização copiado da consola. O menu lateral da documentação é gerado **automaticamente** a partir das pastas.

## Elementos de Markdown que usámos

| Elemento | Para quê |
|---|---|
| Títulos (`#`, `##`) | Organizar cada página em secções |
| Listas e tabelas | Passos, regras de validação e campos |
| Blocos de código | Comandos e exemplos da consola |
| Caixas (`:::tip`, `:::warning`...) | Dicas e avisos importantes |
| Separadores (*Tabs*) | Mostrar vários exemplos lado a lado |
| Ligações | Navegar entre páginas e para o GitHub |

## Trabalho dos três elementos

Seguimos as **mesmas regras do TP2**: uma *issue*, um ramo e um *pull request* por tarefa, e *merge* logo a seguir.

| Elemento | Responsabilidades no site |
|---|---|
| Vasco Silva | Criação do projeto, configuração, página inicial e publicação no GitHub Pages |
| Tomás Cruz | Página de instalação e documentação das suas funcionalidades |
| Miguel Palma | Documentação das suas funcionalidades, página da equipa e blog |

:::info[Uma dificuldade que resolvemos]
As caixas com título só funcionaram depois de as escrevermos no formato `:::tip[Título]`, que é o exigido pela configuração do nosso site.
:::