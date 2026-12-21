---
slug: organizacao-do-projeto
title: Como organizámos o projeto Gestão de Festivais
authors: [miguel]
tags: [projeto, organizacao, scrum]
---

Nesta publicação explicamos **como surgiu** a aplicação Gestão de Festivais, quais eram os **objetivos do TP2** e **como dividimos o trabalho** entre os três elementos do grupo.

{/* truncate */}

## Como surgiu a aplicação

A ideia foi criar uma aplicação que ajudasse a **organizar festivais e eventos**: registar os eventos, controlar as despesas e o orçamento, gerir fornecedores e participantes e acompanhar a venda de bilhetes.

No **TP1** usámos a metodologia **Agile/Scrum** e construímos o *backlog* do produto no **Trello**, com as *user stories* da aplicação, como por exemplo:

> Como utilizador, quero editar os dados de um evento, para atualizar as suas informações sempre que necessário.

## Objetivos do TP2

No TP2 o objetivo era **implementar a aplicação em Python**, com estas regras:

- funcionar **apenas na consola** (sem interfaces gráficas nem frameworks web);
- incluir as operações **CRUD** (*Create, Read, Update, Delete*: criar, consultar, editar e eliminar);
- **documentar o código** (docstrings e comentários);
- usar **Git** em todo o desenvolvimento: ramos, *commits*, *pull requests* e *merges*.

Os dados ficam guardados em ficheiros **JSON**, para não se perderem quando se fecha a aplicação.

## Como dividimos o trabalho

Cada elemento ficou com várias *user stories* do *backlog* e trabalhou em **ramos próprios**:

| Elemento | Funcionalidades desenvolvidas |
|---|---|
| Vasco Silva | Criar e eliminar eventos, despesas, fornecedores, orçamento e gravação em JSON |
| Tomás Cruz | Consultar eventos e registar bilhetes vendidos |
| Miguel Palma | Editar eventos, participantes, receita dos bilhetes, resumo financeiro e associação de fornecedores |

Para conhecer melhor cada um, vê a página da [Equipa](/equipa). Para saber como funciona cada funcionalidade, consulta a [documentação](/docs/intro).