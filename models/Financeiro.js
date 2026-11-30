"use strict"; // Ativa modo estrito.
const pool = require("../config/db"); // Importa dependência.

async function listarDados(inicio, fim) {
  // Define listarDados.
  const [linhas] = await pool.execute(
    // Consulta banco.
    `SELECT p.id, DATE_FORMAT(CASE WHEN p.status='Finalizado' THEN COALESCE(p.finalizado_em,p.data) ELSE p.data END,'%Y-%m-%d') AS dia,
    p.status, p.pagamento, i.produto_id, i.quantidade, i.preco_unitario, pr.nome
    FROM pedidos p LEFT JOIN pedido_itens i ON i.pedido_id=p.id
    LEFT JOIN produtos pr ON pr.id=i.produto_id
    WHERE (CASE WHEN p.status='Finalizado' THEN COALESCE(p.finalizado_em,p.data) ELSE p.data END) >= ?
    AND (CASE WHEN p.status='Finalizado' THEN COALESCE(p.finalizado_em,p.data) ELSE p.data END) < DATE_ADD(?, INTERVAL 1 DAY)`, // Continua instrução.
    [inicio, fim], // Continua instrução.
  ); // Fecha estrutura.
  const pedidos = new Map(); // Define pedidos.
  for (const linha of linhas) {
    // Percorre elementos.
    if (!pedidos.has(linha.id))
      // Verifica condição.
      pedidos.set(linha.id, {
        // Define valor.
        id: linha.id, // Define id.
        dia: linha.dia, // Define dia.
        status: linha.status, // Define status.
        pagamento: linha.pagamento, // Define pagamento.
        itens: [], // Define itens.
      }); // Fecha estrutura.
    if (linha.produto_id != null)
      // Verifica condição.
      pedidos // Continua instrução.
        .get(linha.id) // Consulta valor.
        .itens.push({
          // Acrescenta item.
          produto_id: linha.produto_id, // Define produto_id.
          nome: linha.nome, // Define nome.
          quantidade: Number(linha.quantidade), // Define quantidade.
          preco_unitario: linha.preco_unitario, // Define preco_unitario.
        }); // Fecha estrutura.
  } // Fecha estrutura.
  const [gastos] = await pool.execute(
    // Consulta banco.
    `SELECT id, descricao, categoria, DATE_FORMAT(data,'%Y-%m-%d') AS data, valor_centavos FROM despesas_financeiras WHERE data BETWEEN ? AND ?`, // Define texto.
    [inicio, fim], // Continua instrução.
  ); // Fecha estrutura.
  return { pedidos: [...pedidos.values()], despesas: gastos }; // Retorna resultado.
} // Fecha estrutura.
async function criarDespesa(dados) {
  // Define criarDespesa.
  const [r] = await pool.execute(
    // Consulta banco.
    "INSERT INTO despesas_financeiras (descricao,categoria,data,valor_centavos) VALUES (?,?,?,?)", // Define texto.
    [dados.descricao, dados.categoria, dados.data, dados.valor_centavos], // Continua instrução.
  ); // Fecha estrutura.
  return r.insertId; // Retorna resultado.
} // Fecha estrutura.
async function excluirDespesa(id) {
  // Define excluirDespesa.
  const [r] = await pool.execute(
    // Consulta banco.
    "DELETE FROM despesas_financeiras WHERE id=?", // Define texto.
    [id], // Continua instrução.
  ); // Fecha estrutura.
  return r.affectedRows; // Retorna resultado.
} // Fecha estrutura.
module.exports = { listarDados, criarDespesa, excluirDespesa, modo: "mysql" }; // Exporta módulo.
