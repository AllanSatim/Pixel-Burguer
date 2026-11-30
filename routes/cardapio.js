"use strict"; // Ativa modo estrito.
const router = require("express").Router(); // Importa módulo necessário.
const {
  // Importa módulo necessário.
  criarCardapioController, // Continua instrução.
} = require("../controllers/cardapioController"); // Continua instrução.
const c = criarCardapioController(require("../models/Produto")); // Importa módulo necessário.
const { exigirAdminApi } = require("../middlewares/auth"); // Importa módulo necessário.
router.get("/", c.listar); // Registra rota GET.
router.get("/:id", c.buscar); // Registra rota GET.
router.post("/", exigirAdminApi, c.criar); // Registra rota POST.
router.put("/:id", exigirAdminApi, c.atualizar); // Registra rota PUT.
router.delete("/:id", exigirAdminApi, c.excluir); // Registra rota DELETE.
module.exports = router; // Exporta funcionalidades disponíveis.
