"use strict"; // Ativa modo estrito.
const router = require("express").Router(); // Importa dependência do módulo.
const { exigirAdminApi } = require("../middlewares/auth"); // Importa dependência do módulo.
const c = require("../controllers/financeiroController"); // Importa dependência do módulo.
router.use(exigirAdminApi); // Registra middleware do Express.
router.get("/resumo", c.resumo); // Registra GET.
router.post("/despesas", c.criarDespesa); // Registra POST.
router.delete("/despesas/:id", c.excluirDespesa); // Registra DELETE.
module.exports = router; // Exporta módulo.
