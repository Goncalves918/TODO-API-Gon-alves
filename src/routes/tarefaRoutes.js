// ROTA: recebe a requisicao HTTP e chama o controller.
// Em cada historia: tire o // da linha e complete a lacuna ____
// com o NOME da funcao do tarefaController.js.

const express = require("express");
const tarefaController = require("../controllers/tarefaController");
const validarId = require("../middlewares/validarId");

const router = express.Router();

router.get("/", tarefaController.listar); // H01
router.get("/:id", validarId, tarefaController.buscarPorId); // H02
// router.post("/", tarefaController.____); // H03
// router.delete("/:id", validarId, tarefaController.____); // H04

module.exports = router;
