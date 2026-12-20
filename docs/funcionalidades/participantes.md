---
sidebar_position: 4
title: Registar participantes
description: Como inscrever participantes num evento e controlar a lotação.
---

# Registar participantes

**Ficheiro:** `participantes.py` · **Opção do menu:** `8 - Registar participante` · **Autor:** Miguel Palma

## Objetivo

Permite **inscrever pessoas num evento** e controlar o número de participantes, para que nunca se ultrapasse a **capacidade máxima** definida para esse evento.

## Como adicionar um participante

1. No menu principal, escolher a opção `8`.
2. Escolher o evento pelo **número** da lista (`0` cancela a operação).
3. A aplicação mostra a ocupação atual, por exemplo `Lugares ocupados: 2/3`.
4. Se ainda houver lugares, são pedidos os dados do participante.
5. No fim aparece a confirmação e a nova ocupação.

## Dados pedidos

| Dado | Regra |
|---|---|
| Nome do participante | Não pode ficar vazio |
| Contacto (telefone ou email) | Não pode ficar vazio |

Se um campo ficar vazio, aparece `Este campo não pode ficar vazio.` e a pergunta repete-se.

## Identificação dos participantes

Cada participante recebe automaticamente um **`id` único** (um código gerado com `uuid4`). Assim, dois participantes com o mesmo nome nunca se confundem.

## Como ficam associados ao evento

Os participantes são guardados **dentro do próprio evento**, numa lista chamada `participantes`, e gravados no ficheiro `eventos.json`:

```json
{
    "id": "3f9a1c7e5b2d4...",
    "nome": "Festival de Verão",
    "capacidade": 3,
    "participantes": [
        {
            "id": "6696ceaf958b4b44...",
            "nome": "Ana",
            "contacto": "912345678"
        }
    ]
}
```

:::info
Os eventos criados antes de existir esta funcionalidade ainda não têm a lista `participantes`. A lista é criada automaticamente na primeira inscrição.
:::

:::warning Evento lotado
Quando o número de participantes atinge a capacidade do evento, aparece `Este evento está lotado. Não é possível inscrever mais participantes.` e **não são pedidos dados**.
:::