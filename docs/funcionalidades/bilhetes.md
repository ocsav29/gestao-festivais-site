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

## Exemplo de utilização

Considerando uma venda de 100 bilhetes a 20 € cada,
a aplicação apresenta o seguinte resultado:

```text
=== RESUMO DA VENDA ===
Evento: Festival de Verão
Quantidade vendida: 100
Preço por bilhete: 20.00 €
Total da venda: 2000.00 €

Venda de bilhetes registada com sucesso!
```

## Armazenamento das vendas

As vendas são guardadas no ficheiro `bilhetes.json`,
permitindo recuperar os dados em futuras execuções.

Cada registo contém o ID do evento, a quantidade vendida,
o preço unitário e o valor total da venda.

## Consulta da receita

Para consultar a receita dos bilhetes, seleciona a opção 10
do menu principal.

A aplicação apresenta a quantidade de bilhetes vendidos
e a receita de cada evento, bem como a receita total.

Para mais informações, consulta a documentação sobre
[receita dos bilhetes](./receita.md).

:::tip
É possível registar várias vendas de bilhetes para o mesmo evento.
:::