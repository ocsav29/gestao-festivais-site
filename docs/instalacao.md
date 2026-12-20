---
sidebar_position: 2
title: Instalação e utilização
---

# Instalação e utilização

## Introdução

A Gestão de Festivais é uma aplicação desenvolvida em Python que permite
organizar e gerir eventos através de um menu interativo no terminal.

A aplicação permite gerir eventos, despesas, fornecedores, participantes,
vendas de bilhetes e consultar informações financeiras.

## Requisitos

Para utilizar a aplicação é necessário:

- Python 3.
- Um sistema operativo compatível com Python.
- Um terminal para executar o programa.
- Git (opcional, para clonar o repositório).

Para verificar se o Python está instalado, executa:

```bash
python --version
```
## Obter a aplicação

O código-fonte está disponível no [repositório GitHub do projeto](https://github.com/ocsav29/gestao_de_festivais).

Existem duas formas de obter a aplicação.

### Opção 1 — Clonar o repositório

Abre o terminal e executa:

```bash
git clone https://github.com/ocsav29/gestao_de_festivais.git
cd gestao_de_festivais
```

### Opção 2 — Descarregar o projeto

1. Acede ao repositório no GitHub.
2. Carrega no botão **Code**.
3. Seleciona **Download ZIP**.
4. Extrai os ficheiros.
5. Abre a pasta do projeto no terminal.

## Instalação

Certifica-te de que tens o Python 3 instalado e que te encontras
na pasta que contém o ficheiro `main.py`.

:::warning
Não separes o ficheiro main.py dos restantes ficheiros Python,
pois a aplicação necessita desses módulos para funcionar.
:::
## Execução da aplicação

Abre o terminal na pasta da aplicação e executa:

```bash
python main.py
```

Após executar o programa, será apresentado o seguinte menu:

```text
=== GESTÃO DE FESTIVAIS ===
1 - Criar evento
2 - Consultar eventos
3 - Editar evento
4 - Eliminar evento
5 - Registar despesa
6 - Registar fornecedor
7 - Consultar orçamento
8 - Registar participante
9 - Registar bilhetes vendidos
10 - Consultar receita dos bilhetes
11 - Resumo financeiro (despesas, receitas e lucro)
12 - Associar fornecedor a evento
13 - Consultar fornecedores por evento
14 - Consultar resumo geral de um evento
0 - Sair
```

Para selecionar uma funcionalidade, introduz o número correspondente
e pressiona Enter.

:::tip
Para terminar a execução da aplicação, seleciona a opção 0.
:::