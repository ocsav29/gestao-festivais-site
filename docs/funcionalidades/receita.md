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

## Como é calculado o valor

- **Receita de um evento** = soma do `total` de todas as vendas desse evento.
- **Bilhetes vendidos de um evento** = soma da `quantidade` dessas vendas.
- **Receita total** = soma do `total` de **todas** as vendas.

Os valores aparecem sempre com **2 casas decimais**, por exemplo `37.50 €`.

<details>
<summary>Ver a função que calcula a receita de um evento</summary>

```python
def calcular_receita_evento(bilhetes, id_evento):
    receita = 0.0

    # Soma só as vendas que pertencem a este evento
    for venda in bilhetes:
        if venda["id_evento"] == id_evento:
            receita += venda["total"]

    return receita
```

</details>

## Exemplo de utilização

Com três vendas registadas (10 bilhetes a 15 € e 5 a 20 € no Festival de Verão, e 3 a 12,50 € na Noite de Jazz):

```text
=== RECEITA DOS BILHETES ===
Festival de Verão (15/07/2027): 15 bilhetes | 250.00 €
Noite de Jazz (10/08/2027): 3 bilhetes | 37.50 €
Feira Medieval (05/09/2027): 0 bilhetes | 0.00 €

Receita total: 287.50 €
```

:::note
Um evento sem vendas aparece com `0 bilhetes | 0.00 €`, para se ver logo que ainda não vendeu bilhetes.
:::