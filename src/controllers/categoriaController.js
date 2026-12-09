// CONTROLLER: recebe da rota, chama o service e devolve a resposta.
//
// H06 e H07: aqui nao tem lacuna. Use o tarefaController.js como modelo:
// copie a funcao parecida e troque o que for de "tarefa" por "categoria".

const categoriaService = require("../services/categoriaService");

// H06 — a funcao listar entra aqui.
async function listar(req, res) {
  const categorias = await categoriaService.listarCategorias();
  res.status(200).json(categorias);
}

// H07 — a funcao buscarPorId entra aqui.
async function buscarPorId(req, res) {
  const categoria = await categoriaService.buscarCategoriaPorId(req.params.id);
  if (!categoria) {
    res.status(404).json({ erro: "Categoria nao encontrada" });
    return;
  }
  res.status(200).json(categoria);
}

module.exports = {
    listar,
    buscarPorId
};
