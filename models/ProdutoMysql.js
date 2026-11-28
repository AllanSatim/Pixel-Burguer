"use strict";

const pool = require("../config/db");

module.exports = {
  async listar() {
    const [rows] = await pool.query(`
      SELECT
        p.id,
        p.nome,
        p.descricao,
        p.preco,
        p.categoria_id,
        c.nome AS categoria,
        p.imagem,
        p.disponivel
      FROM produtos p
      INNER JOIN categorias c ON c.id = p.categoria_id
      ORDER BY p.id
    `);

    return rows.map((p) => ({
      ...p,
      disponivel: Boolean(p.disponivel),
    }));
  },

  async buscarPorId(id) {
    const [rows] = await pool.execute(`
      SELECT
        p.id,
        p.nome,
        p.descricao,
        p.preco,
        p.categoria_id,
        c.nome AS categoria,
        p.imagem,
        p.disponivel
      FROM produtos p
      INNER JOIN categorias c ON c.id = p.categoria_id
      WHERE p.id = ?
    `, [id]);

    const produto = rows[0];

    return produto
      ? {
          ...produto,
          disponivel: Boolean(produto.disponivel),
        }
      : null;
  },

  async criar(p) {
    const [resultado] = await pool.execute(
      `INSERT INTO produtos
        (nome, descricao, preco, categoria_id, imagem, disponivel)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        p.nome,
        p.descricao ?? null,
        p.preco,
        p.categoria_id,
        p.imagem ?? null,
        p.disponivel === undefined ? 1 : Number(Boolean(p.disponivel)),
      ]
    );

    return resultado.insertId;
  },

  async atualizar(id, p) {
    const disponibilidade =
      p.disponivel === undefined
        ? null
        : Number(Boolean(p.disponivel));

    const [resultado] = await pool.execute(
      `UPDATE produtos
       SET nome = ?,
           descricao = ?,
           preco = ?,
           categoria_id = ?,
           imagem = ?,
           disponivel = COALESCE(?, disponivel)
       WHERE id = ?`,
      [
        p.nome,
        p.descricao ?? null,
        p.preco,
        p.categoria_id,
        p.imagem ?? null,
        disponibilidade,
        id,
      ]
    );

    return resultado.affectedRows;
  },

  async excluir(id) {
    const [resultado] = await pool.execute(
      "DELETE FROM produtos WHERE id = ?",
      [id]
    );

    return resultado.affectedRows;
  },
};
