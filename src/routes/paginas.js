"use strict"; // Ativa modo estrito.
const express = require("express"); // Importa módulo necessário.
const router = express.Router(); // Configura aplicação Express.
const { exigirLogin, exigirAdmin } = require("../middlewares/auth"); // Importa módulo necessário.
const PIX = require("../config/pix"); // Importa módulo ../config/pix.
const PAGES = [ // Inicializa variável PAGES.
  // Declara variável local.
  "index", // Define valor de texto.
  "sobre", // Define valor de texto.
  "contato", // Define valor de texto.
  "cardapio", // Define valor de texto.
  "kids", // Define valor de texto.
  "login", // Define valor de texto.
  "cadastro", // Define valor de texto.
  "recuperar-senha", // Define valor de texto.
  "pedido", // Define valor de texto.
  "perfil", // Define valor de texto.
  "admin", // Define valor de texto.
  "estoque", // Define valor textual.
  "catalogo-admin", // Define valor de texto.
  "historico", // Define valor de texto.
  "financeiro", // Define valor de texto.
]; // Encerra estrutura de código.
for (const pagina of PAGES) { // Percorre elementos da coleção.
  // Percorre valores repetidos.
  const middleware = ["admin", "estoque", "historico", "financeiro", "catalogo-admin"].includes( // Inicializa variável middleware.
    // Encaminha próxima etapa.
    pagina, // Continua instrução em execução.
  ) // Encerra estrutura de código.
    ? exigirAdmin // Seleciona elemento valor.
    : ["pedido", "perfil"].includes(pagina) // Seleciona elemento valor.
      ? exigirLogin // Seleciona elemento valor.
      : (req, res, next) => next(); // Seleciona elemento valor.
  const url = pagina === "index" ? "/" : `/${pagina}`; // Declara variável local.
  router.get( // Registra rota HTTP GET.
    url, // Completa instrução do bloco.
    middleware, // Completa instrução do bloco.
    ( // Completa instrução do bloco.
      req, // Completa instrução do bloco.
      res, // Registra rota GET.
    ) => res.render(pagina, { // Define função de retorno.
      pagina, // Completa instrução do bloco.
      usuario: req.usuario || null, // Define propriedade usuario.
      ...(pagina === "pedido" ? { pixInfo: PIX } : {}), // Encadeia método da expressão.
    }), // Renderiza página.
  ); // Encerra estrutura de código.
  router.get(`/${pagina}.html`, (req, res) => res.redirect(302, url)); // Registra rota GET.
} // Encerra bloco atual.
module.exports = router; // Exporta funcionalidades disponíveis.
