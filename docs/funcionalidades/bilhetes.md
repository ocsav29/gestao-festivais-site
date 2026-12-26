---
title: Registar bilhetes vendidos
---

# Registar bilhetes vendidos

## Objetivo

Esta funcionalidade permite registar vendas de bilhetes
associadas aos eventos existentes na aplicação.

## Como utilizar

1. Selecionar a opção 9 do menu principal.
2. Consultar a lista de eventos disponíveis.
3. Introduzir o ID do evento pretendido.
4. Introduzir a quantidade de bilhetes vendidos.
5. Introduzir o preço unitário de cada bilhete.

## Dados necessários

| Campo | Descrição |
|---|---|
| ID do evento | Identificador do evento |
| Quantidade | Número de bilhetes vendidos |
| Preço unitário | Preço de cada bilhete em euros |

## Cálculo do total da venda

A aplicação calcula automaticamente o valor total da venda,
multiplicando a quantidade pelo preço unitário.

```python
total = quantidade * preco
```

## Validação dos dados

- O evento tem de existir.
- A quantidade tem de ser um número inteiro superior a zero.
- O preço unitário não pode ser negativo.

:::warning
É necessário criar pelo menos um evento antes de registar bilhetes.
:::