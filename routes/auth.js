"use strict"; // Ativa modo estrito.
const router = require("express").Router(); // Importa módulo necessário.
const c = require("../controllers/authController"); // Importa módulo necessário.
const { limitar } = require("../middlewares/seguranca"); // Importa dependência.
const login = limitar({ max: 10 }); // Define login.
const checkin = limitar({ max: 30 }); // Define checkin.
const cadastro = limitar({ max: 10 }); // Define cadastro.
const recuperacao = limitar({ max: 10 }); // Define recuperacao.
router.post("/auth/cliente", checkin, c.loginCliente); // Registra rota POST.
router.post("/auth/conta", login, c.loginConta); // Registra rota POST.
router.post("/auth/admin", login, c.loginAdmin); // Registra POST.
router.post("/auth/cadastro", cadastro, c.cadastrar); // Registra rota POST.
router.post("/auth/recuperar-senha", recuperacao, c.recuperarSenha); // Registra rota POST.
router.post(
  "/auth/recuperar-senha/autorizar",
  recuperacao,
  c.autorizarRecuperacao,
); // Registra POST.
router.post(
  "/auth/recuperar-senha/redefinir",
  recuperacao,
  c.concluirRecuperacao,
); // Registra POST.
router.get("/redefinir-senha/:token", c.paginaRedefinir); // Registra rota GET.
router.post("/redefinir-senha/:token", recuperacao, c.redefinirSenha); // Registra rota POST.
router.post("/auth/logout", c.logout); // Registra rota POST.
router.get("/auth/logout", (req, res) =>
  res.status(405).set("Allow", "POST").json({ erro: "Use POST para sair." }),
); // Registra rota GET.
router.get("/api/auth/me", c.sessaoAtual); // Registra rota GET.
module.exports = router; // Exporta funcionalidades disponíveis.
