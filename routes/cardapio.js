// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const router = require("express").Router();
// Importa módulo necessário.
const {
  criarCardapioController,
} = require("../controllers/cardapioController");
// Importa módulo necessário.
const c = criarCardapioController(require("../models/Produto"));
// Importa módulo necessário.
const { exigirAdminApi } = require("../middlewares/auth");
// Registra rota GET.
router.get("/", c.listar);
// Registra rota GET.
router.get("/:id", c.buscar);
// Registra rota POST.
router.post("/", exigirAdminApi, c.criar);
// Registra rota PUT.
router.put("/:id", exigirAdminApi, c.atualizar);
// Registra rota DELETE.
router.delete("/:id", exigirAdminApi, c.excluir);
// Exporta funcionalidades disponíveis.
module.exports = router;
