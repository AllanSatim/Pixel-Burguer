"use strict"; // Ativa modo estrito.

const pool = require("../config/db"); // Importa dependência.

module.exports = {
  // Exporta módulo.
  async listar() {
    // Define método.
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
    `); // Consulta banco.

    return rows.map((p) => ({
      // Retorna resultado.
      ...p, // Expande dados.
      disponivel: Boolean(p.disponivel), // Define disponivel.
    })); // Fecha estrutura.
  }, // Fecha estrutura.

  async buscarPorId(id) {
    // Define método.
    const [rows] = await pool.execute(
      `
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
    `,
      [id],
    ); // Consulta banco.

    const produto = rows[0]; // Define produto.

    return produto // Retorna resultado.
      ? {
          // Seleciona valor.
          ...produto, // Expande dados.
          disponivel: Boolean(produto.disponivel), // Define disponivel.
        } // Fecha estrutura.
      : null; // Seleciona valor.
  }, // Fecha estrutura.

  async criar(p) {
    // Define método.
    const [resultado] = await pool.execute(
      // Consulta banco.
      `INSERT INTO produtos
        (nome, descricao, preco, categoria_id, imagem, disponivel)
       VALUES (?, ?, ?, ?, ?, ?)`, // Continua instrução.
      [
        // Continua instrução.
        p.nome, // Continua instrução.
        p.descricao ?? null, // Continua instrução.
        p.preco, // Continua instrução.
        p.categoria_id, // Continua instrução.
        p.imagem ?? null, // Continua instrução.
        p.disponivel === undefined ? 1 : Number(Boolean(p.disponivel)), // Atualiza valor.
      ], // Fecha estrutura.
    ); // Fecha estrutura.

    return resultado.insertId; // Retorna resultado.
  }, // Fecha estrutura.

  async atualizar(id, p) {
    // Define método.
    const disponibilidade = // Define disponibilidade.
      p.disponivel === undefined // Atualiza valor.
        ? null // Seleciona valor.
        : Number(Boolean(p.disponivel)); // Seleciona valor.

    const [resultado] = await pool.execute(
      // Consulta banco.
      `UPDATE produtos
       SET nome = ?,
           descricao = ?,
           preco = ?,
           categoria_id = ?,
           imagem = ?,
           disponivel = COALESCE(?, disponivel)
       WHERE id = ?`, // Continua instrução.
      [
        // Continua instrução.
        p.nome, // Continua instrução.
        p.descricao ?? null, // Continua instrução.
        p.preco, // Continua instrução.
        p.categoria_id, // Continua instrução.
        p.imagem ?? null, // Continua instrução.
        disponibilidade, // Continua instrução.
        id, // Continua instrução.
      ], // Fecha estrutura.
    ); // Fecha estrutura.

    return resultado.affectedRows; // Retorna resultado.
  }, // Fecha estrutura.

  async excluir(id) {
    // Define método.
    const [resultado] = await pool.execute(
      // Consulta banco.
      "DELETE FROM produtos WHERE id = ?", // Define texto.
      [id], // Continua instrução.
    ); // Fecha estrutura.

    return resultado.affectedRows; // Retorna resultado.
  }, // Fecha estrutura.
}; // Fecha estrutura.
