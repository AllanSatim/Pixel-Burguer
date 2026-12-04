'use strict'; // Ativa modo estrito.
// Teste real, em transação revertida. Não apaga, recria nem sincroniza tabelas.
const assert = require('node:assert/strict'); // Importa módulo node:assert/strict.
const crypto = require('node:crypto'); // Importa módulo node:crypto.
const { sequelize, Categoria, Produto, Pedido, PedidoItem, Usuario, Despesa, ItemCardapio, AdminCredencial, Recuperacao } = require('../src/models/entities'); // Importa módulo ../src/models/entities.
async function main() { // Define função main.
  await sequelize.authenticate(); // Verifica conexão com banco.
  for (const m of [Categoria,Produto,Pedido,PedidoItem,Usuario,Despesa,ItemCardapio,AdminCredencial,Recuperacao]) await m.findOne(); // Consulta primeiro registro correspondente.
  console.log('Conexão e leitura das nove tabelas OK.'); // Registra mensagem no terminal.
  console.log('Produtos existentes:', await Produto.count()); // Registra mensagem no terminal.
  // Consultas usadas pela API, além de simples SELECTs dos models.
  await require('../src/models/Produto').listar(); // Importa módulo ../src/models/Produto.
  await require('../src/models/Pedido').listar(); // Importa módulo ../src/models/Pedido.
  const dia = require('../src/utils/financeiro').diaBrasil(); // Importa módulo ../src/utils/financeiro.
  await require('../src/models/Financeiro').listarDados(dia.slice(0,4)+'-01-01', dia); // Importa módulo ../src/models/Financeiro.
  console.log('Consultas de catálogo, pedidos e financeiro OK.'); // Registra mensagem no terminal.
  const t = await sequelize.transaction(); // Inicia transação do banco.
  try { // Inicia operação protegida.
    const nome = 'Teste ORM ' + crypto.randomUUID().slice(0,8); // Inicializa variável nome.
    const c = await Categoria.create({nome}, {transaction:t}); // Cria registro ou objeto.
    const p = await Produto.create({nome,preco:10.5,categoria_id:c.id}, {transaction:t}); // Cria registro ou objeto.
    assert.equal((await Produto.findByPk(p.id,{transaction:t,include:[{model:Categoria,as:'categoriaRelacionada'}]})).categoriaRelacionada.id,c.id); // Consulta registro pela chave primária.
    await c.update({descricao:'CRUD ORM'},{transaction:t}); // Atualiza dados do registro.
    await p.update({preco:12.5},{transaction:t}); // Atualiza dados do registro.
    assert.equal(Number((await Produto.findByPk(p.id,{transaction:t})).preco),12.5); // Consulta registro pela chave primária.
    const pedido = await Pedido.create({total:12.5,cliente:nome},{transaction:t}); // Cria registro ou objeto.
    await PedidoItem.create({pedido_id:pedido.id,produto_id:p.id,quantidade:1,preco_unitario:12.5},{transaction:t}); // Cria registro ou objeto.
    const rel = await Pedido.findByPk(pedido.id,{transaction:t,include:[{model:PedidoItem,as:'itens'}]}); // Consulta registro pela chave primária.
    assert.equal(rel.itens.length,1); // Confere resultado do teste.
    await pedido.destroy({transaction:t}); // Exclui registro pelo ORM.
    assert.equal(await PedidoItem.count({where:{pedido_id:pedido.id},transaction:t}),0); // Confere resultado do teste.
    await p.destroy({transaction:t}); await c.destroy({transaction:t}); // Exclui registro pelo ORM.
    assert.equal(await Produto.findByPk(p.id,{transaction:t}),null); // Consulta registro pela chave primária.
    assert.equal(await Categoria.findByPk(c.id,{transaction:t}),null); // Consulta registro pela chave primária.
    console.log('CRUD de produtos e categorias, relação 1:N, pedido e exclusão em cascata: OK.'); // Registra mensagem no terminal.
  } finally { await t.rollback(); } // Reverte alterações da transação.
  console.log('Transação revertida. Nenhum registro de teste persistido (IDs AUTO_INCREMENT podem avançar).'); // Registra mensagem no terminal.
} // Encerra estrutura de código.
main().catch(e=>{console.error('Falha na validação:',e.name,e.parent?.code||e.code||'');process.exitCode=1;}).finally(()=>sequelize.close()); // Registra mensagem no terminal.
