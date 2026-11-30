"use strict"; // Ativa modo estrito.
const router = require("express").Router(); // Importa dependência.
const { exigirAdminApi } = require("../middlewares/auth"); // Importa dependência.
const c = require("../controllers/financeiroController"); // Importa dependência.
router.use(exigirAdminApi); // Registra middleware.
router.get("/resumo", c.resumo); // Registra GET.
router.post("/despesas", c.criarDespesa); // Registra POST.
router.delete("/despesas/:id", c.excluirDespesa); // Registra DELETE.
module.exports = router; // Exporta módulo.
