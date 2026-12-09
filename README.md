# API de Tarefas

**Aluno(a):** _Victor Gonçalves_

API de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.

## Endpoints

| Método | Rota | O que faz | Status de sucesso |
|---|---|---|:---:|
| GET | /tarefas | Lista todas as tarefas | 200 |
| GET | /tarefas/:id | Busca uma tarefa pelo id | 200 |
| POST | /tarefas | Cadastra uma tarefa | 201 |
| DELETE | /tarefas/:id | Apaga uma tarefa | 204 |
| GET | /categorias | Lista todas as categorias | 200 |
| GET | /categorias/:id | Busca uma categoria pelo id | 200 |

## Diagrama de classes

```mermaid
classDiagram
  class Tarefa {
    id: int
    titulo: string
    status: string
  }
  class Categoria {
    id: int
    nome: string
  }
```

---

# Acompanhamento do projeto

**Quadro usado:** _GitHub Projects_

## Sprint 1 — Tarefas (H01 a H03)

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: _4_ de 4

## Sprint 2 — Apagar, validar e categorias (H04 a H07)

![Quadro no fim do Sprint 2](docs/sprint2-fim.png)

**Placar do `npm run conferir`:** Sprint 1: _4_ de 4 · Sprint 2: _5_ de 5

## Reflexão final

- **O que eu aprendi fazendo este projeto:** Nesse Projeto eu aprendi que a organização é muito importante para fazer um banco de dados sem falhas, dar importancia na substítuição das palavras para que os códigos de certo, sobre as Validação das Categorias. 
