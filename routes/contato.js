"use strict"; // Ativa modo estrito.

const router = require("express").Router(); // Importa dependência.

const {
  // Extrai valores.
  criarContatoController, // Continua instrução.
} = require("../controllers/contatoController"); // Continua instrução.

const Contato = require("../models/ContatoMemoria"); // Importa dependência.

const c = criarContatoController(Contato); // Define c.

const { exigirAdminApi } = require("../middlewares/auth"); // Importa dependência.

router.post("/", c.enviar); // Registra POST.

router.get("/", exigirAdminApi, c.listar); // Registra GET.

module.exports = router; // Exporta módulo.
