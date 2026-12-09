// SERVICE: a logica de Categoria e o SQL que vai para o banco.
//
// H06 e H07: aqui nao tem lacuna. Use o tarefaService.js como modelo:
// copie a funcao parecida e troque o que for de "tarefa" por "categoria".

const { db } = require("../config/db");

// H06 — a funcao listarCategorias entra aqui.
async function listarCategorias() {
  const [linhas] = await db.query("SELECT * FROM categorias");
  return linhas;
}

// H07 — a funcao buscarCategoriaPorId entra aqui.
async function buscarCategoriaPorId(id) {
  const [linhas] = await db.query("SELECT * FROM categorias WHERE id = ?", [id]);
  return linhas[0];
}

module.exports = {
    listarCategorias,
    buscarCategoriaPorId
};
