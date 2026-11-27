"use strict";
const router = require("express").Router();
const { exigirAdminApi } = require("../middlewares/auth");
const c = require("../controllers/financeiroController");
router.use(exigirAdminApi);
router.get("/resumo", c.resumo);
router.post("/despesas", c.criarDespesa);
router.delete("/despesas/:id", c.excluirDespesa);
module.exports = router;
