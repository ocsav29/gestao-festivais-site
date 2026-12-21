---
sidebar_position: 7
title: Resumo financeiro
description: Como consultar o total de despesas, as receitas e o lucro estimado de cada evento.
---

# Resumo financeiro

**Ficheiro:** `resumo_financeiro.py` · **Opção do menu:** `11 - Resumo financeiro (despesas, receitas e lucro)` · **Autor:** Miguel Palma

## Objetivo

Mostrar a **situação financeira de cada evento**: quanto se gastou, quanto se recebeu e se o evento está a dar lucro ou prejuízo.

## Como são feitos os cálculos

1. **Despesas**: soma do `valor` de todas as despesas registadas no evento (opção 5).
2. **Receitas**: soma das vendas de bilhetes do evento (opção 9). Usa a mesma função da página *Receita dos bilhetes*.
3. **Lucro estimado**: `receitas − despesas`.

Conforme o resultado, a aplicação indica a situação do evento:

| Lucro estimado | Situação mostrada |
|---|---|
| Maior que 0 | **Lucro** |
| Menor que 0 | **Prejuízo** |
| Igual a 0 | **Sem lucro nem prejuízo** |

## Exemplo de utilização

No Festival de Verão registaram-se duas despesas (300,00 € de som e 150,50 € de segurança) e foram vendidos 40 bilhetes a 15 €. Na Noite de Jazz ainda não há despesas nem vendas.

```text
=== RESUMO FINANCEIRO ===

Festival de Verão (15/07/2027)
  Despesas: 450.50 €
  Receitas: 600.00 €
  Lucro estimado: 149.50 € (Lucro)

Noite de Jazz (10/08/2027)
  Despesas: 0.00 €
  Receitas: 0.00 €
  Lucro estimado: 0.00 € (Sem lucro nem prejuízo)
```

:::tip[Dica]
Para comparar os gastos com o **orçamento previsto** do evento, usa também a opção `7 - Consultar orçamento`.
:::

:::caution[Lucro *estimado*]
O lucro é **estimado** porque só conta as despesas e as vendas registadas até ao momento. Se ainda faltarem registar despesas ou bilhetes, o valor real será diferente.
:::