
"use strict";

const router = require("express").Router();

const {
  criarContatoController
} = require("../controllers/contatoController");

const Contato = require("../models/ContatoMemoria");

const c = criarContatoController(Contato);

const { exigirAdminApi } = require("../middlewares/auth");

router.post("/", c.enviar);

router.get("/", exigirAdminApi, c.listar);

module.exports = router;
