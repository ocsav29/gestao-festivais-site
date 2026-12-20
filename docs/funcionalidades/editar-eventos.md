---
sidebar_position: 3
title: Editar eventos
description: Como alterar os dados de um evento já registado.
---

# Editar eventos

**Ficheiro:** `editar_eventos.py` · **Opção do menu:** `3 - Editar evento` · **Autor:** Miguel Palma

## Objetivo

Esta funcionalidade permite **alterar os dados de um evento que já existe**, por exemplo quando muda a data, o local ou o orçamento de um festival.

O identificador (`id`) do evento **nunca é alterado**, para não perder a ligação às despesas, aos participantes, aos fornecedores e aos bilhetes desse evento.

## Como selecionar um evento

1. No menu principal, escolher a opção `3`.
2. A aplicação mostra a lista de eventos, numerados a partir de 1.
3. Escrever o **número** do evento que se quer editar.

Se o número não for válido, a edição é cancelada:

| O que se escreve | O que acontece |
|---|---|
| Um número da lista | O evento é selecionado |
| Letras (ex.: `abc`) | `Número inválido. Tem de ser um número.` |
| Um número fora da lista (ex.: `0` ou `99`) | `Não existe nenhum evento com esse número.` |

## Campos que podem ser alterados

| Campo | Regra de validação |
|---|---|
| Nome | Não pode ficar vazio |
| Descrição | Não pode ficar vazia |
| Local | Não pode ficar vazio |
| Data | Formato `DD/MM/AAAA` e tem de ser uma data real |
| Capacidade | Número inteiro maior que zero |
| Orçamento | Número igual ou superior a zero (aceita vírgula, ex.: `1500,50`) |

Se um valor não for válido, a aplicação mostra uma mensagem de erro e **volta a perguntar**.

## Como guardar as alterações

Para cada campo, a aplicação mostra o **valor atual entre `[ ]`**:

> Nome [Festival de Verão]:

- Para **manter** o valor, carrega-se só em **Enter**.
- Para **alterar**, escreve-se o novo valor e carrega-se em **Enter**.

O evento só é alterado **no fim**, depois de todos os campos terem valores válidos. Em seguida, as alterações são gravadas automaticamente no ficheiro `eventos.json`.

:::tip Dica
Para mudar só um campo (por exemplo, a data), basta carregar em **Enter** em todos os outros.
:::

:::warning Atenção
Se o programa for fechado a meio da edição, por exemplo com `Ctrl+C`, **nenhuma alteração é guardada**, porque o evento só é atualizado no fim.
:::