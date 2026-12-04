'use strict'; // Ativa modo estrito.
const router = require('express').Router(); // Importa módulo express.
const { exigirAdminApi } = require('../middlewares/auth'); // Importa módulo ../middlewares/auth.
const c = require('../controllers/categoriaController').criarController(require('../models/Categoria')); // Importa módulo ../controllers/categoriaController.
router.get('/', c.listar); // Registra rota HTTP GET.
router.get('/:id', c.buscar); // Registra rota HTTP GET.
router.post('/', exigirAdminApi, c.criar); // Registra rota HTTP POST.
router.put('/:id', exigirAdminApi, c.atualizar); // Registra rota HTTP PUT.
router.delete('/:id', exigirAdminApi, c.excluir); // Registra rota HTTP DELETE.
module.exports = router; // Exporta funcionalidades do módulo.
