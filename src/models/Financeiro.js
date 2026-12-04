'use strict'; // Ativa modo estrito.
const { Op, fn, col, where } = require('sequelize'); // Importa módulo sequelize.
const { Pedido, PedidoItem, Produto, Categoria, Despesa } = require('./entities'); // Importa módulo ./entities.
// Mantém a data de finalização como referência de receita, e data original nos demais casos.
async function listarDados(inicio, fim) { // Define função listarDados.
  const prox = new Date(`${fim}T00:00:00Z`); prox.setUTCDate(prox.getUTCDate() + 1); // Inicializa variável prox.
  const timezone = process.env.DB_TIMEZONE || '-03:00'; // Inicializa variável timezone.
  const faixa = { [Op.gte]: new Date(`${inicio}T00:00:00${timezone}`), [Op.lt]: new Date(`${prox.toISOString().slice(0,10)}T00:00:00${timezone}`) }; // Inicializa variável faixa.
  const pedidos = await Pedido.findAll({ where: { [Op.or]: [ // Consulta registros pelo ORM.
    { status: 'Finalizado', [Op.and]: [where(fn('COALESCE', col('Pedido.finalizado_em'), col('Pedido.data')), faixa)] }, // Completa instrução do bloco.
    { [Op.or]: [{ status: { [Op.ne]: 'Finalizado' } }, { status: null }], data: faixa }, // Completa instrução do bloco.
  ] }, include: [{ model: PedidoItem, as: 'itens', include: [{ model: Produto, as: 'produtoRelacionado', attributes: ['nome'], include: [{ model: Categoria, as: 'categoriaRelacionada', attributes: ['nome'] }] }] }] }); // Completa instrução do bloco.
  const [h,m] = timezone.slice(1).split(':').map(Number); // Extrai valores da estrutura.
  const offset = (timezone.startsWith('-') ? -1 : 1) * (h*60+m); // Inicializa variável offset.
  const dataLocal = d => new Date(new Date(d).getTime() + offset*60000).toISOString().slice(0,10); // Inicializa variável dataLocal.
  const despesas = await Despesa.findAll({ where: { data: { [Op.between]: [inicio, fim] } }, raw: true }); // Consulta registros pelo ORM.
  return { pedidos: pedidos.map(p => ({ id: p.id, dia: dataLocal(p.status === 'Finalizado' ? p.finalizado_em || p.data : p.data), status: p.status, pagamento: p.pagamento, itens: p.itens.map(i => ({ produto_id: i.produto_id, nome: i.produtoRelacionado?.nome, categoria: i.produtoRelacionado?.categoriaRelacionada?.nome, quantidade: Number(i.quantidade), preco_unitario: i.preco_unitario })) })), despesas }; // Retorna resultado da operação.
} // Encerra estrutura de código.
module.exports = { listarDados, criarDespesa: async dados => (await Despesa.create(dados)).id, excluirDespesa: id => Despesa.destroy({ where: { id } }), modo: 'mysql' }; // Cria registro ou objeto.
