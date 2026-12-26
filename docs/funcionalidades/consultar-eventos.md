---
title: Consultar eventos
---

# Consultar eventos

## Objetivo

Esta funcionalidade permite consultar todos os eventos registados
na aplicação e visualizar as respetivas informações.

## Como utilizar

1. Executar a aplicação.
2. Selecionar a opção 2 — Consultar eventos.
3. Visualizar a lista de eventos registados.

## Informações apresentadas

| Campo | Descrição |
|---|---|
| ID | Identificador único do evento |
| Nome | Nome do evento |
| Descrição | Informação sobre o evento |
| Local | Local de realização |
| Data | Data do evento |
| Capacidade | Capacidade máxima de participantes |
| Orçamento | Valor previsto para o evento |

## Funcionamento

A aplicação percorre a lista de eventos e apresenta
as informações de cada evento individualmente.

:::warning
Caso não existam eventos registados, a aplicação apresenta
a mensagem "Ainda não existem eventos registados."
:::
## Exemplo de utilização

Ao selecionar a opção 2 do menu principal, a aplicação
apresenta os eventos registados.

```text
=== CONSULTAR EVENTOS ===

-------------------------
ID: a1b2c3d4e5f6478890123456789abcde
Nome: Festival de Verão
Descrição: Festival de música
Local: Faro
Data: 15/07/2027
Capacidade: 500
Orçamento: 5000.00 €
-------------------------
```

:::tip
O ID é gerado automaticamente durante a criação do evento.
Pode ser utilizado posteriormente para identificar o evento
no registo de bilhetes vendidos.
:::