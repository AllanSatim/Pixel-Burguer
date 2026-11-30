"use strict"; // Ativa modo estrito.
const express = require("express"); // Importa módulo necessário.
const router = express.Router(); // Configura aplicação Express.
const { exigirLogin, exigirAdmin } = require("../middlewares/auth"); // Importa módulo necessário.
const PAGES = [
  // Declara variável local.
  "index", // Define texto.
  "sobre", // Define texto.
  "contato", // Define texto.
  "cardapio", // Define texto.
  "kids", // Define texto.
  "login", // Define texto.
  "cadastro", // Define texto.
  "recuperar-senha", // Define texto.
  "pedido", // Define texto.
  "perfil", // Define texto.
  "admin", // Define texto.
  "estoque", // Define texto.
  "historico", // Define texto.
  "financeiro", // Define texto.
]; // Fecha estrutura.
for (const pagina of PAGES) {
  // Percorre valores repetidos.
  const middleware = ["admin", "estoque", "historico", "financeiro"].includes(
    // Encaminha próxima etapa.
    pagina, // Continua instrução.
  ) // Fecha estrutura.
    ? exigirAdmin // Seleciona valor.
    : ["pedido", "perfil"].includes(pagina) // Seleciona valor.
      ? exigirLogin // Seleciona valor.
      : (req, res, next) => next(); // Seleciona valor.
  const url = pagina === "index" ? "/" : `/${pagina}`; // Declara variável local.
  router.get(
    url,
    middleware,
    (
      req,
      res, // Registra rota GET.
    ) => res.render(pagina, { pagina }), // Renderiza página.
  ); // Fecha estrutura.
  router.get(`/${pagina}.html`, (req, res) => res.redirect(302, url)); // Registra rota GET.
} // Encerra bloco atual.
module.exports = router; // Exporta funcionalidades disponíveis.
