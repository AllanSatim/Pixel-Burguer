'use strict'; // Ativa modo estrito.
const { Categoria } = require('./entities'); // Importa módulo ./entities.
module.exports = { // Exporta funcionalidades do módulo.
  listar: () => Categoria.findAll({ order: [['id','ASC']], raw: true }), // Consulta registros pelo ORM.
  buscar: id => Categoria.findByPk(id, { raw: true }), // Consulta registro pela chave primária.
  criar: async dados => (await Categoria.create(dados)).get({ plain: true }), // Cria registro ou objeto.
  atualizar: async (id, dados) => { const r = await Categoria.findByPk(id); return r ? (await r.update(dados)).get({ plain: true }) : null; }, // Consulta registro pela chave primária.
  excluir: id => Categoria.destroy({ where: { id } }), // Exclui registro pelo ORM.
}; // Encerra estrutura de código.
