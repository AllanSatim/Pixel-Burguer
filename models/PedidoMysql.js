"use strict"; // Ativa modo estrito.

const pool = require("../config/db"); // Importa dependência.

async function listarPedidosComItens(sql, parametros = []) {
  // Define listarPedidosComItens.
  const [pedidos] = await pool.execute(sql, parametros); // Consulta banco.
  if (pedidos.length === 0) return []; // Verifica condição.

  const ids = pedidos.map((pedido) => pedido.id); // Transforma elementos.
  const placeholders = ids.map(() => "?").join(", "); // Transforma elementos.
  const [itens] = await pool.execute(
    // Consulta banco.
    `SELECT
       pi.id,
       pi.pedido_id,
       pi.produto_id,
       pr.nome AS produto,
       pi.quantidade,
       pi.preco_unitario,
       (pi.quantidade * pi.preco_unitario) AS subtotal
     FROM pedido_itens AS pi
     INNER JOIN produtos AS pr ON pr.id = pi.produto_id
     WHERE pi.pedido_id IN (${placeholders})
     ORDER BY pi.pedido_id, pi.id`, // Continua instrução.
    ids, // Continua instrução.
  ); // Fecha estrutura.

  const itensPorPedido = new Map(ids.map((id) => [id, []])); // Transforma elementos.
  for (const item of itens) {
    // Percorre elementos.
    itensPorPedido.get(item.pedido_id)?.push(item); // Acrescenta item.
  } // Fecha estrutura.

  return pedidos.map((pedido) => ({
    // Retorna resultado.
    ...pedido, // Expande dados.
    itens: itensPorPedido.get(pedido.id) || [], // Consulta valor.
  })); // Fecha estrutura.
} // Fecha estrutura.

const CAMPOS_PEDIDO = `
  SELECT
    p.id,
    p.usuario_id,
    COALESCE(NULLIF(p.cliente, ''), u.nome, 'Cliente') AS cliente,
    u.nome AS nome_usuario,
    p.mesa,
    p.cliente_sessao,
    p.status,
    p.pagamento,
    p.observacoes,
    p.total,
    p.finalizado_em,
    p.data,
    p.data_criacao
  FROM pedidos AS p
  LEFT JOIN usuarios AS u ON u.id = p.usuario_id
`; // Define CAMPOS_PEDIDO.

async function listar() {
  // Define listar.
  return listarPedidosComItens(
    `${CAMPOS_PEDIDO} ORDER BY p.data DESC, p.id DESC`,
  ); // Retorna resultado.
} // Fecha estrutura.

async function buscarPorId(id) {
  // Define buscarPorId.
  const pedidos = await listarPedidosComItens(
    // Aguarda operação.
    `${CAMPOS_PEDIDO} WHERE p.id = ? ORDER BY p.data DESC`, // Define texto.
    [id], // Continua instrução.
  ); // Fecha estrutura.
  return pedidos[0] || null; // Retorna resultado.
} // Fecha estrutura.

async function listarPorSessao(identificador) {
  // Define listarPorSessao.
  if (typeof identificador !== "string" || identificador.length === 0) {
    // Verifica condição.
    return []; // Retorna resultado.
  } // Fecha estrutura.

  return listarPedidosComItens(
    // Retorna resultado.
    `${CAMPOS_PEDIDO}
     WHERE p.cliente_sessao = ?
     ORDER BY p.data DESC, p.id DESC`, // Continua instrução.
    [identificador], // Continua instrução.
  ); // Fecha estrutura.
} // Fecha estrutura.

async function criar(dados) {
  // Define criar.
  if (!dados || !Array.isArray(dados.itens) || dados.itens.length === 0) {
    // Verifica condição.
    throw new TypeError("O pedido precisa conter pelo menos um item."); // Lança erro.
  } // Fecha estrutura.

  const conexao = await pool.getConnection(); // Aguarda operação.
  try {
    // Tenta operação.
    await conexao.beginTransaction(); // Inicia transação.

    const [resultado] = await conexao.execute(
      // Consulta banco.
      `INSERT INTO pedidos
        (usuario_id, cliente, mesa, cliente_sessao, status, pagamento,
         observacoes, total)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, // Continua instrução.
      [
        // Continua instrução.
        dados.usuario_id ?? null, // Continua instrução.
        dados.cliente ? String(dados.cliente).slice(0, 100) : null, // Continua instrução.
        dados.mesa ? String(dados.mesa).slice(0, 30) : null, // Continua instrução.
        dados.clienteSessao ? String(dados.clienteSessao).slice(0, 128) : null, // Continua instrução.
        dados.status || "Recebido", // Combina condições.
        dados.pagamento || null, // Combina condições.
        typeof dados.observacoes === "string" // Continua instrução.
          ? dados.observacoes.slice(0, 500) // Seleciona valor.
          : null, // Seleciona valor.
        Number(dados.total || 0), // Combina condições.
      ], // Fecha estrutura.
    ); // Fecha estrutura.

    const pedidoId = resultado.insertId; // Define pedidoId.

    for (const item of dados.itens) {
      // Percorre elementos.
      await conexao.execute(
        // Consulta banco.
        `INSERT INTO pedido_itens
          (pedido_id, produto_id, quantidade, preco_unitario)
         VALUES (?, ?, ?, ?)`, // Continua instrução.
        [pedidoId, item.produto_id, item.quantidade, item.preco_unitario], // Continua instrução.
      ); // Fecha estrutura.
    } // Fecha estrutura.

    await conexao.commit(); // Confirma transação.
    return pedidoId; // Retorna resultado.
  } catch (erro) {
    // Trata erro.
    await conexao.rollback(); // Desfaz transação.
    throw erro; // Lança erro.
  } finally {
    // Finaliza operação.
    conexao.release(); // Libera conexão.
  } // Fecha estrutura.
} // Fecha estrutura.

async function atualizarStatus(id, status) {
  // Define atualizarStatus.
  const [resultado] = await pool.execute(
    // Consulta banco.
    `UPDATE pedidos
     SET finalizado_em = CASE
           WHEN ? = 'Finalizado' THEN COALESCE(finalizado_em, CURRENT_TIMESTAMP)
           ELSE NULL
         END,
         status = ?
     WHERE id = ?`, // Continua instrução.
    [status, status, id], // Continua instrução.
  ); // Fecha estrutura.
  return resultado.affectedRows; // Retorna resultado.
} // Fecha estrutura.

async function excluir(id) {
  // Define excluir.
  const conexao = await pool.getConnection(); // Aguarda operação.
  try {
    // Tenta operação.
    await conexao.beginTransaction(); // Inicia transação.
    await conexao.execute("DELETE FROM pedido_itens WHERE pedido_id = ?", [id]); // Consulta banco.
    const [resultado] = await conexao.execute(
      // Consulta banco.
      "DELETE FROM pedidos WHERE id = ?", // Define texto.
      [id], // Continua instrução.
    ); // Fecha estrutura.
    await conexao.commit(); // Confirma transação.
    return resultado.affectedRows; // Retorna resultado.
  } catch (erro) {
    // Trata erro.
    await conexao.rollback(); // Desfaz transação.
    throw erro; // Lança erro.
  } finally {
    // Finaliza operação.
    conexao.release(); // Libera conexão.
  } // Fecha estrutura.
} // Fecha estrutura.

module.exports = {
  // Exporta módulo.
  listar, // Continua instrução.
  buscarPorId, // Continua instrução.
  listarPorSessao, // Continua instrução.
  criar, // Continua instrução.
  atualizarStatus, // Continua instrução.
  excluir, // Continua instrução.
}; // Fecha estrutura.
