// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const router = require("express").Router();
// Importa módulo necessário.
const c = require("../controllers/authController");
// Registra rota POST.
router.post("/auth/cliente", c.loginCliente);
// Registra rota POST.
router.post("/auth/admin", c.loginAdmin);
// Registra rota POST.
router.post("/auth/cadastro", c.cadastrar);
// Registra rota POST.
router.post("/auth/recuperar-senha", c.recuperarSenha);
router.post('/auth/recuperar-senha/autorizar', c.autorizarRecuperacao);
router.post('/auth/recuperar-senha/redefinir', c.concluirRecuperacao);
// Registra rota GET.
router.get("/redefinir-senha/:token", c.paginaRedefinir);
// Registra rota POST.
router.post("/redefinir-senha/:token", c.redefinirSenha);
// Registra rota POST.
router.post("/auth/logout", c.logout);
// Registra rota GET.
router.get("/auth/logout", c.logout);
// Registra rota GET.
router.get("/api/auth/me", c.sessaoAtual);
// Exporta funcionalidades disponíveis.
module.exports = router;

