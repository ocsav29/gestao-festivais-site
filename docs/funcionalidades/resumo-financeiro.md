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