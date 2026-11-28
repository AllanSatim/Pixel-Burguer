"use strict";

const pool = require("../config/db");

/**
 * Busca pedidos e seus itens em duas consultas, evitando uma linha duplicada
 * por item e mantendo o formato esperado pelo painel administrativo.
 */
async function listarPedidosComItens(sql, parametros = []) {
  const [pedidos] = await pool.execute(sql, parametros);
  if (pedidos.length === 0) return [];

  const ids = pedidos.map((pedido) => pedido.id);
  const placeholders = ids.map(() => "?").join(", ");
  const [itens] = await pool.execute(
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
     ORDER BY pi.pedido_id, pi.id`,
    ids,
  );

  const itensPorPedido = new Map(ids.map((id) => [id, []]));
  for (const item of itens) {
    itensPorPedido.get(item.pedido_id)?.push(item);
  }

  return pedidos.map((pedido) => ({
    ...pedido,
    itens: itensPorPedido.get(pedido.id) || [],
  }));
}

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
`;

async function listar() {
  return listarPedidosComItens(`${CAMPOS_PEDIDO} ORDER BY p.data DESC, p.id DESC`);
}

async function buscarPorId(id) {
  const pedidos = await listarPedidosComItens(
    `${CAMPOS_PEDIDO} WHERE p.id = ? ORDER BY p.data DESC`,
    [id],
  );
  return pedidos[0] || null;
}

async function listarPorSessao(identificador) {
  if (typeof identificador !== "string" || identificador.length === 0) {
    return [];
  }

  return listarPedidosComItens(
    `${CAMPOS_PEDIDO}
     WHERE p.cliente_sessao = ?
     ORDER BY p.data DESC, p.id DESC`,
    [identificador],
  );
}

async function criar(dados) {
  if (!dados || !Array.isArray(dados.itens) || dados.itens.length === 0) {
    throw new TypeError("O pedido precisa conter pelo menos um item.");
  }

  const conexao = await pool.getConnection();
  try {
    await conexao.beginTransaction();

    const [resultado] = await conexao.execute(
      `INSERT INTO pedidos
        (usuario_id, cliente, mesa, cliente_sessao, status, pagamento,
         observacoes, total)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        dados.usuario_id ?? null,
        dados.cliente ? String(dados.cliente).slice(0, 100) : null,
        dados.mesa ? String(dados.mesa).slice(0, 30) : null,
        dados.clienteSessao ? String(dados.clienteSessao).slice(0, 128) : null,
        dados.status || "Recebido",
        dados.pagamento || null,
        typeof dados.observacoes === "string"
          ? dados.observacoes.slice(0, 500)
          : null,
        Number(dados.total || 0),
      ],
    );

    const pedidoId = resultado.insertId;

    for (const item of dados.itens) {
      await conexao.execute(
        `INSERT INTO pedido_itens
          (pedido_id, produto_id, quantidade, preco_unitario)
         VALUES (?, ?, ?, ?)`,
        [pedidoId, item.produto_id, item.quantidade, item.preco_unitario],
      );
    }

    await conexao.commit();
    return pedidoId;
  } catch (erro) {
    await conexao.rollback();
    throw erro;
  } finally {
    conexao.release();
  }
}

async function atualizarStatus(id, status) {
  const [resultado] = await pool.execute(
    `UPDATE pedidos
     SET finalizado_em = CASE
           WHEN ? = 'Finalizado' THEN COALESCE(finalizado_em, CURRENT_TIMESTAMP)
           ELSE NULL
         END,
         status = ?
     WHERE id = ?`,
    [status, status, id],
  );
  return resultado.affectedRows;
}

async function excluir(id) {
  const conexao = await pool.getConnection();
  try {
    await conexao.beginTransaction();
    await conexao.execute("DELETE FROM pedido_itens WHERE pedido_id = ?", [id]);
    const [resultado] = await conexao.execute(
      "DELETE FROM pedidos WHERE id = ?",
      [id],
    );
    await conexao.commit();
    return resultado.affectedRows;
  } catch (erro) {
    await conexao.rollback();
    throw erro;
  } finally {
    conexao.release();
  }
}

module.exports = {
  listar,
  buscarPorId,
  listarPorSessao,
  criar,
  atualizarStatus,
  excluir,
};
