// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const router = require("express").Router();
// Importa módulo necessário.
const c = require("../controllers/pedidoController");
// Importa módulo necessário.
const { exigirLoginApi, exigirAdminApi } = require("../middlewares/auth");
// Registra rota GET.
router.get("/meus", exigirLoginApi, c.meusPedidos);
// Registra rota GET.
router.get("/", exigirAdminApi, c.listar);
// Registra rota GET.
router.get("/:id", exigirAdminApi, c.buscar);
// Registra rota POST.
router.post("/", exigirLoginApi, c.criar);
// Registra rota PATCH.
router.patch("/:id/status", exigirAdminApi, c.atualizarStatus);
// Registra rota DELETE.
router.delete("/:id", exigirAdminApi, c.excluir);
// Exporta funcionalidades disponíveis.
module.exports = router;
