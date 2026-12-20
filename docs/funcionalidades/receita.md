---
sidebar_position: 6
title: Receita dos bilhetes
description: Como consultar a receita dos bilhetes vendidos por evento e no total.
---

# Receita dos bilhetes

**Ficheiro:** `receita.py` · **Opção do menu:** `10 - Consultar receita dos bilhetes` · **Autor:** Miguel Palma

## Objetivo

Calcular **automaticamente** quanto dinheiro foi recebido com a venda de bilhetes, para acompanhar a receita de cada evento e a receita total.

## Como consultar

1. No menu principal, escolher a opção `10`.
2. A aplicação mostra, **para cada evento**, o número de bilhetes vendidos e a receita.
3. No fim mostra a **receita total** de todos os eventos.

Não é preciso escolher nenhum evento: a consulta mostra todos de uma vez.

## De onde vêm os dados

A receita é calculada a partir das **vendas registadas na opção 9** (Registar bilhetes vendidos), guardadas no ficheiro `bilhetes.json`. Cada venda tem:

| Campo | Significado |
|---|---|
| `id_evento` | Evento a que a venda pertence |
| `quantidade` | Número de bilhetes vendidos |
| `preco_unitario` | Preço de cada bilhete (€) |
| `total` | `quantidade × preco_unitario` |