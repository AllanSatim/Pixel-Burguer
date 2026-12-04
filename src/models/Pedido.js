'use strict'; // Ativa modo estrito.
const { sequelize, Pedido, PedidoItem, Produto, Usuario } = require('./entities'); // Importa módulo ./entities.
const include = [ // Inicializa variável include.
  { model: Usuario, as: 'usuario', attributes: ['nome'] }, // Completa instrução do bloco.
  { model: PedidoItem, as: 'itens', separate: true, order: [['id','ASC']], include: [{ model: Produto, as: 'produtoRelacionado', attributes: ['nome'] }] }, // Completa instrução do bloco.
]; // Encerra estrutura de código.
function serializar(row) { // Define função serializar.
  if (!row) return null; // Verifica condição antes de executar.
  const { usuario, itens, produto_id, quantidade, observacao, ...p } = row.get({ plain: true }); // Extrai valores da estrutura.
  return { ...p, cliente: p.cliente || usuario?.nome || 'Cliente', nome_usuario: usuario?.nome ?? null, // Retorna resultado da operação.
    itens: itens.map(({ produtoRelacionado, ...i }) => ({ ...i, produto: produtoRelacionado?.nome ?? null, subtotal: (Number(i.quantidade) * Number(i.preco_unitario)).toFixed(2) })) }; // Define propriedade itens.
} // Encerra estrutura de código.
async function listar(where = {}) { // Define função listar.
  return (await Pedido.findAll({ where, include, order: [['data','DESC'],['id','DESC']] })).map(serializar); // Consulta registros pelo ORM.
} // Encerra estrutura de código.
async function criar(dados) { // Define função criar.
  if (!Array.isArray(dados?.itens) || !dados.itens.length) throw new TypeError('Pedido sem itens'); // Interrompe operação com erro.
  return sequelize.transaction(async transaction => { // Inicia transação do banco.
    const p = await Pedido.create({ usuario_id: dados.usuario_id ?? null, cliente: dados.cliente || null, mesa: dados.mesa || null, cliente_sessao: dados.clienteSessao || null, status: dados.status || 'Recebido', pagamento: dados.pagamento || null, observacoes: dados.observacoes ?? null, total: dados.total || 0 }, { transaction }); // Cria registro ou objeto.
    await PedidoItem.bulkCreate(dados.itens.map(i => ({ pedido_id: p.id, produto_id: i.produto_id, quantidade: i.quantidade, preco_unitario: i.preco_unitario })), { transaction }); // Aguarda conclusão da operação.
    return p.id; // Retorna resultado da operação.
  }); // Encerra estrutura de código.
} // Encerra estrutura de código.
async function atualizarStatus(id, status) { // Define função atualizarStatus.
  return sequelize.transaction(async transaction => { // Inicia transação do banco.
    const p = await Pedido.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE }); // Consulta registro pela chave primária.
    if (!p) return 0; // Verifica condição antes de executar.
    await p.update({ status, finalizado_em: status === 'Finalizado' ? p.finalizado_em || new Date() : null }, { transaction }); // Atualiza dados do registro.
    return 1; // Retorna resultado da operação.
  }); // Encerra estrutura de código.
} // Encerra estrutura de código.
module.exports = { listar: () => listar(), buscarPorId: async id => serializar(await Pedido.findByPk(id, { include })), listarPorSessao: s => typeof s === 'string' && s ? listar({ cliente_sessao: s }) : Promise.resolve([]), criar, atualizarStatus, excluir: id => Pedido.destroy({ where: { id } }) }; // Consulta registro pela chave primária.
