'use strict'; // Ativa modo estrito.
const express = require('express'); // Importa módulo express.
const { exigirAdminApi } = require('../middlewares/auth'); // Importa módulo ../middlewares/auth.
const { limitar } = require('../middlewares/seguranca'); // Importa módulo ../middlewares/seguranca.
const { criarImagemController, LIMITE } = require('../controllers/imagemController'); // Importa módulo ../controllers/imagemController.
function criarRotasImagens(pasta) { // Define função criarRotasImagens.
  const router = express.Router(); // Inicializa variável router.
  router.post('/', exigirAdminApi, limitar({ max: 60, janelaMs: 60000 }), // Registra rota HTTP POST.
    express.raw({ type: ['image/png', 'image/jpeg', 'image/webp'], limit: LIMITE, inflate: false }), // Completa instrução do bloco.
    criarImagemController(pasta)); // Completa instrução do bloco.
  return router; // Retorna resultado da operação.
} // Encerra estrutura de código.
module.exports = { criarRotasImagens }; // Exporta funcionalidades do módulo.
