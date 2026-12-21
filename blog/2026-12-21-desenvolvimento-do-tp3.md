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