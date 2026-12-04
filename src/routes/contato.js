"use strict"; // Ativa modo estrito.

const router = require("express").Router(); // Importa dependência do módulo.

const { // Extrai valores da estrutura.
  // Extrai valores.
  criarContatoController, // Continua instrução em execução.
} = require("../controllers/contatoController"); // Continua instrução em execução.

const Contato = require("../models/ContatoMemoria"); // Importa dependência do módulo.

const c = criarContatoController(Contato); // Define valor de c.

const { exigirAdminApi } = require("../middlewares/auth"); // Importa dependência do módulo.

router.post("/", require("../middlewares/seguranca").limitar({ max: 10 }), c.enviar); // Registra POST.

router.get("/", exigirAdminApi, c.listar); // Registra GET.

module.exports = router; // Exporta módulo.
