// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const r = require("express").Router();
// Importa módulo necessário.
const c = require("../controllers/contatoController");
// Importa módulo necessário.
const { exigirAdminApi } = require("../middlewares/auth");
// Executa instrução definida.
r.post("/", c.enviar);
// Executa instrução definida.
r.get("/", exigirAdminApi, c.listar);
// Exporta funcionalidades disponíveis.
module.exports = r;
