// Ativa modo estrito.
"use strict";

// Importa módulo necessário.
const pool = require("../config/db");

// Lista registros existentes.
async function listar() {
  // Executa consulta SQL.
  const [linhas] = await pool.query(
    // Define conteúdo textual.
    `SELECT
            p.id,
            p.usuario_id,
            u.nome AS nome_usuario,
            p.status,
            p.pagamento,
            p.finalizado_em,
            p.data
         FROM pedidos AS p
         LEFT JOIN usuarios AS u
            ON p.usuario_id = u.id
         ORDER BY p.data DESC`,
    // Finaliza estrutura atual.
  );

  // Retorna resultado calculado.
  return linhas;
  // Encerra bloco atual.
}

// Recupera dados solicitados.
async function buscarPorId(id) {
  // Executa consulta SQL.
  const [pedidos] = await pool.execute(
    // Define conteúdo textual.
    `SELECT
            p.id,
            p.usuario_id,
            u.nome AS nome_usuario,
            p.status,
            p.pagamento,
            p.finalizado_em,
            p.data
         FROM pedidos AS p
         LEFT JOIN usuarios AS u
            ON p.usuario_id = u.id
         WHERE p.id = ?`,
    // Executa instrução definida.
    [id],
    // Finaliza estrutura atual.
  );

  // Verifica condição lógica.
  if (pedidos.length === 0) {
    // Retorna resultado calculado.
    return null;
    // Encerra bloco atual.
  }

  // Executa consulta SQL.
  const [itens] = await pool.execute(
    // Define conteúdo textual.
    `SELECT
            pi.produto_id,
            pr.nome AS produto,
            pi.quantidade,
            pi.preco_unitario
         FROM pedido_itens AS pi
         INNER JOIN produtos AS pr
            ON pi.produto_id = pr.id
         WHERE pi.pedido_id = ?`,
    // Executa instrução definida.
    [id],
    // Finaliza estrutura atual.
  );

  // Retorna resultado calculado.
  return {
    // Continua chamada encadeada.
    ...pedidos[0],
    // Executa instrução definida.
    itens,
    // Encerra bloco atual.
  };
  // Encerra bloco atual.
}

// Cria registro novo.
async function criar(dados) {
  // Configura conexão dados.
  const conexao = await pool.getConnection();

  // Inicia execução protegida.
  try {
    // Inicia transação SQL.
    await conexao.beginTransaction();

    // Executa consulta SQL.
    const [resultado] = await conexao.execute(
      // Define conteúdo textual.
      `INSERT INTO pedidos (usuario_id, status, pagamento)
             VALUES (?, ?, ?)`,
      // Executa instrução definida.
      [dados.usuario_id, dados.status, dados.pagamento],
      // Finaliza estrutura atual.
    );

    // Declara variável local.
    const pedidoId = resultado.insertId;

    // Percorre valores repetidos.
    for (const item of dados.itens) {
      // Executa consulta SQL.
      await conexao.execute(
        // Define conteúdo textual.
        `INSERT INTO pedido_itens
                    (pedido_id, produto_id, quantidade, preco_unitario)
                 VALUES (?, ?, ?, ?)`,
        // Executa instrução definida.
        [pedidoId, item.produto_id, item.quantidade, item.preco_unitario],
        // Finaliza estrutura atual.
      );
      // Encerra bloco atual.
    }

    // Confirma transação SQL.
    await conexao.commit();

    // Retorna resultado calculado.
    return pedidoId;
    // Trata falha encontrada.
  } catch (erro) {
    // Desfaz transação SQL.
    await conexao.rollback();

    // Lança erro específico.
    throw erro;
    // Finaliza tratamento protegido.
  } finally {
    // Executa instrução definida.
    conexao.release();
    // Encerra bloco atual.
  }
  // Encerra bloco atual.
}

// Atualiza informações existentes.
async function atualizarStatus(id, status) {
  // Executa consulta SQL.
  const [resultado] = await pool.execute(
    // Define conteúdo textual.
    `UPDATE pedidos
         SET finalizado_em = CASE WHEN ? = 'Finalizado' THEN COALESCE(finalizado_em, CURRENT_TIMESTAMP) ELSE NULL END,
             status = ?
         WHERE id = ?`,
    // Executa instrução definida.
    [status, status, id],
    // Finaliza estrutura atual.
  );

  // Retorna resultado calculado.
  return resultado.affectedRows;
  // Encerra bloco atual.
}

// Exclui registro selecionado.
async function excluir(id) {
  // Configura conexão dados.
  const conexao = await pool.getConnection();

  // Inicia execução protegida.
  try {
    // Inicia transação SQL.
    await conexao.beginTransaction();

    // Executa consulta SQL.
    await conexao.execute("DELETE FROM pedido_itens WHERE pedido_id = ?", [id]);

    // Executa consulta SQL.
    const [resultado] = await conexao.execute(
      // Define conteúdo textual.
      "DELETE FROM pedidos WHERE id = ?",
      // Executa instrução definida.
      [id],
      // Finaliza estrutura atual.
    );

    // Confirma transação SQL.
    await conexao.commit();

    // Retorna resultado calculado.
    return resultado.affectedRows;
    // Trata falha encontrada.
  } catch (erro) {
    // Desfaz transação SQL.
    await conexao.rollback();

    // Lança erro específico.
    throw erro;
    // Finaliza tratamento protegido.
  } finally {
    // Executa instrução definida.
    conexao.release();
    // Encerra bloco atual.
  }
  // Encerra bloco atual.
}

// Exporta funcionalidades disponíveis.
module.exports = {
  // Executa instrução definida.
  listar,
  // Executa instrução definida.
  buscarPorId,
  // Executa instrução definida.
  criar,
  // Executa instrução definida.
  atualizarStatus,
  // Executa instrução definida.
  excluir,
  // Encerra bloco atual.
};
