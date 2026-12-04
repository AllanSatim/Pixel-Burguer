"use strict"; // Ativa modo estrito.
const router = require("express").Router(); // Importa módulo necessário.
const c = require("../controllers/pedidoController"); // Importa módulo necessário.
const { exigirLoginApi, exigirAdminApi } = require("../middlewares/auth"); // Importa módulo necessário.
router.get("/meus", exigirLoginApi, c.meusPedidos); // Registra rota GET.
router.get("/", exigirAdminApi, c.listar); // Registra rota GET.
router.get("/:id", exigirAdminApi, c.buscar); // Registra rota GET.
router.post("/", exigirLoginApi, c.criar); // Registra rota POST.
router.patch("/:id/status", exigirAdminApi, c.atualizarStatus); // Registra rota PATCH.
router.delete("/:id", exigirAdminApi, c.excluir); // Registra rota DELETE.
module.exports = router; // Exporta funcionalidades disponíveis.
