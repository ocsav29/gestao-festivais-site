---
sidebar_position: 8
title: Associar fornecedores
description: Como associar fornecedores a eventos e consultar quem é responsável por cada serviço.
---

# Associar fornecedores a eventos

**Ficheiro:** `associar_fornecedores.py` · **Opções do menu:** `12 - Associar fornecedor a evento` e `13 - Consultar fornecedores por evento` · **Autor:** Miguel Palma

## Objetivo

Saber **que fornecedores são responsáveis por cada serviço** de um evento (som, segurança, catering, etc.).

## Como são identificados os fornecedores

Os fornecedores são registados na opção `6 - Registar fornecedor` e guardados no ficheiro `fornecedores.json`. Cada fornecedor tem:

| Campo | Exemplo |
|---|---|
| `id` | Código único gerado automaticamente |
| `nome` | SomPro |
| `contacto` | 912345678 |
| `tipo_servico` | Som |
| `informacoes` | Campo opcional |

## Como associar um fornecedor a um evento

1. No menu principal, escolher a opção `12`.
2. Escolher o **evento** pelo número da lista (`0` cancela).
3. Escolher o **fornecedor** pelo número da lista (`0` cancela).
4. O `id` do fornecedor fica guardado no evento, na lista `fornecedores`, e o evento é gravado no `eventos.json`.