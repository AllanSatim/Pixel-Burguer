"use strict";
const pool = require("../config/db");

async function listarDados(inicio, fim) {
  // O SQL complementar deve ser aplicado após a criação das tabelas-base pelo responsável.
  const [linhas] = await pool.execute(
    `SELECT p.id, DATE_FORMAT(CASE WHEN p.status='Finalizado' THEN COALESCE(p.finalizado_em,p.data) ELSE p.data END,'%Y-%m-%d') AS dia,
    p.status, p.pagamento, i.produto_id, i.quantidade, i.preco_unitario, pr.nome
    FROM pedidos p LEFT JOIN pedido_itens i ON i.pedido_id=p.id
    LEFT JOIN produtos pr ON pr.id=i.produto_id
    WHERE (CASE WHEN p.status='Finalizado' THEN COALESCE(p.finalizado_em,p.data) ELSE p.data END) >= ?
    AND (CASE WHEN p.status='Finalizado' THEN COALESCE(p.finalizado_em,p.data) ELSE p.data END) < DATE_ADD(?, INTERVAL 1 DAY)`,
    [inicio, fim],
  );
  const pedidos = new Map();
  for (const linha of linhas) {
    if (!pedidos.has(linha.id))
      pedidos.set(linha.id, {
        id: linha.id,
        dia: linha.dia,
        status: linha.status,
        pagamento: linha.pagamento,
        itens: [],
      });
    if (linha.produto_id != null)
      pedidos
        .get(linha.id)
        .itens.push({
          produto_id: linha.produto_id,
          nome: linha.nome,
          quantidade: Number(linha.quantidade),
          preco_unitario: linha.preco_unitario,
        });
  }
  const [gastos] = await pool.execute(
    `SELECT id, descricao, categoria, DATE_FORMAT(data,'%Y-%m-%d') AS data, valor_centavos FROM despesas_financeiras WHERE data BETWEEN ? AND ?`,
    [inicio, fim],
  );
  return { pedidos: [...pedidos.values()], despesas: gastos };
}
async function criarDespesa(dados) {
  const [r] = await pool.execute(
    "INSERT INTO despesas_financeiras (descricao,categoria,data,valor_centavos) VALUES (?,?,?,?)",
    [dados.descricao, dados.categoria, dados.data, dados.valor_centavos],
  );
  return r.insertId;
}
async function excluirDespesa(id) {
  const [r] = await pool.execute(
    "DELETE FROM despesas_financeiras WHERE id=?",
    [id],
  );
  return r.affectedRows;
}
module.exports = { listarDados, criarDespesa, excluirDespesa, modo: "mysql" };
