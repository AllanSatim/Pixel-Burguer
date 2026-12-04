'use strict'; // Ativa modo estrito.
const { Produto, Categoria } = require('./entities'); // Importa módulo ./entities.
const include = [{ model: Categoria, as: 'categoriaRelacionada', attributes: ['nome'], required: true }]; // Inicializa variável include.
function serializar(registro) { // Define função serializar.
  if (!registro) return null; // Verifica condição antes de executar.
  const { categoriaRelacionada, ...dados } = registro.get({ plain: true }); // Extrai valores da estrutura.
  return { ...dados, categoria: categoriaRelacionada.nome, disponivel: Boolean(dados.disponivel) }; // Retorna resultado da operação.
} // Encerra estrutura de código.
module.exports = { // Exporta funcionalidades do módulo.
  async listar() { return (await Produto.findAll({ include, order: [['id', 'ASC']]})).map(serializar); }, // Consulta registros pelo ORM. 
  // @@@ apos include where: { preco: 29.90 }, && apos include add  limit: 3, && no order: order: [['preco', 'DESC']]
  async buscarPorId(id) { return serializar(await Produto.findByPk(id, { include })); }, // Consulta registro pela chave primária.
  async criar(dados) { return (await Produto.create(dados)).id; }, // Cria registro ou objeto.
  async atualizar(id, dados) { const [n] = await Produto.update(dados, { where: { id } }); return n; }, // Atualiza dados do registro.
  async excluir(id) { return Produto.destroy({ where: { id } }); }, // Exclui registro pelo ORM.
}; // Encerra estrutura de código.
