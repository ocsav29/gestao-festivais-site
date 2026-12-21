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

## Pull requests e merges

Quando uma tarefa ficava pronta, enviávamos o ramo para o GitHub e abríamos um ***pull request*** (PR) para o `main`. No PR descrevíamos o que foi feito e escrevíamos `Closes #N`, para a *issue* da tarefa fechar automaticamente.

Depois fazia-se o ***merge***, que junta o ramo ao `main`.

## Resolução de conflitos

Um **conflito** acontece quando duas pessoas alteram **as mesmas linhas** do mesmo ficheiro. No nosso caso, aconteceu no menu do `main.py`: dois elementos escolheram ao mesmo tempo o número `7` para opções diferentes.

O Git marcou o conflito assim:

```text
<<<<<<< HEAD
        print("7 - Registar participante")
=======
        print("7 - Consultar orçamento")
>>>>>>> origin/main
```

- Entre `<<<<<<<` e `=======` está a versão do nosso ramo.
- Entre `=======` e `>>>>>>>` está a versão do `main`.

Resolvemos **ficando com as duas opções** e mudando a nossa para o número `8`. Depois apagámos as marcas, testámos a aplicação e fizemos *commit* do *merge*.

import Admonition from '@theme/Admonition';

<Admonition type="tip" title="O que aprendemos">

Fazer o **merge logo a seguir ao pull request**. Quanto mais tempo um ramo fica por juntar, mais o `main` muda entretanto e mais conflitos aparecem.

</Admonition>