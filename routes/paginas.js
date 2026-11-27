// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const express = require("express");
const path = require("node:path");
// Configura aplicação Express.
const router = express.Router();
// Importa módulo necessário.
const { exigirLogin, exigirAdmin } = require("../middlewares/auth");
// Declara variável local.
const PAGES = [
  "index",
  "sobre",
  "contato",
  "cardapio",
  "kids",
  "login",
  "cadastro",
  "recuperar-senha",
  "pedido",
  "perfil",
  "admin",
  "estoque",
  "historico",
  "financeiro",
];
// Percorre valores repetidos.
for (const pagina of PAGES) {
  // Encaminha próxima etapa.
  const middleware = ["admin", "estoque", "historico", "financeiro"].includes(
    pagina,
  )
    ? exigirAdmin
    : ["pedido", "perfil"].includes(pagina)
      ? exigirLogin
      : (req, res, next) => next();
  // Declara variável local.
  const url = pagina === "index" ? "/" : `/${pagina}`;
  // Registra rota GET.
  router.get(url, middleware, (req, res) =>
    res.sendFile(path.join(__dirname, "..", "views", `${pagina}.html`)),
  );
  // Registra rota GET.
  router.get(`/${pagina}.html`, (req, res) => res.redirect(302, url));
  // Encerra bloco atual.
}
// Exporta funcionalidades disponíveis.
module.exports = router;
