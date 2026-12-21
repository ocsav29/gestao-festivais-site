---
slug: trabalho-colaborativo-git
title: Trabalho colaborativo com Git
authors: [miguel]
tags: [git, github, colaboracao]
---

Desenvolver uma aplicação a três exige organização. Nesta publicação explicamos como usámos o **Git** e o **GitHub** para trabalhar ao mesmo tempo sem estragar o trabalho uns dos outros.

{/* truncate */}

## Um ramo para cada tarefa

O ramo `main` tem sempre a versão que funciona. Cada tarefa do *backlog* foi feita num **ramo próprio**, criado a partir do `main` atualizado:

```bash
git switch main
git pull
git switch -c editar-eventos
```

- `git switch main` muda para o ramo principal;
- `git pull` traz as alterações dos colegas;
- `git switch -c` cria o ramo novo e muda para ele.

## Commits pequenos e frequentes

Em vez de guardar tudo de uma vez, fizemos **um *commit* por cada passo** que funcionava, sempre com uma mensagem clara em português:

```bash
git add editar_eventos.py
git commit -m "Adicionar função para pedir data com validação"
git push
```

Assim, o histórico mostra a evolução de cada funcionalidade e, se algo correr mal, é fácil voltar atrás.