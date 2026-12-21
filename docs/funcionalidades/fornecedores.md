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

## Regras da associação

- Não é possível associar o **mesmo fornecedor duas vezes** ao mesmo evento. Nesse caso aparece `O fornecedor '...' já está associado a este evento.`
- Um fornecedor **pode estar associado a vários eventos**.
- Se ainda não houver eventos ou fornecedores, a operação não continua:
  - `Ainda não existem eventos. Cria um primeiro.`
  - `Ainda não existem fornecedores. Regista um primeiro.`

## Como consultar os fornecedores por evento

1. No menu principal, escolher a opção `13`.
2. Para **cada evento**, a aplicação mostra os fornecedores associados com:
   - o **tipo de serviço**;
   - o **nome**;
   - o **contacto**.

Se um evento não tiver fornecedores, aparece `Sem fornecedores associados.`

:::info
Se um fornecedor associado deixar de existir na lista de fornecedores, a consulta mostra `Fornecedor não encontrado (pode ter sido removido).` em vez de dar erro.
:::

## Exemplos de utilização

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="associar" label="Associar (opção 12)" default>

```text
=== ASSOCIAR FORNECEDOR A EVENTO ===

Escolhe o evento:
1 - Festival de Verão (15/07/2027)
2 - Noite de Jazz (10/08/2027)
0 - Cancelar

Número do evento: 1

Escolhe o fornecedor:
1 - SomPro (Som)
2 - SeguraMais (Segurança)
0 - Cancelar

Número do fornecedor: 2

Fornecedor 'SeguraMais' (Segurança) associado ao evento 'Festival de Verão'.
```

  </TabItem>
  <TabItem value="consultar" label="Consultar (opção 13)">

```text
=== FORNECEDORES POR EVENTO ===

Festival de Verão (15/07/2027)
  - Som: SomPro (contacto: 912345678)
  - Segurança: SeguraMais (contacto: seg@email.pt)

Noite de Jazz (10/08/2027)
  Sem fornecedores associados.
```

  </TabItem>
</Tabs>