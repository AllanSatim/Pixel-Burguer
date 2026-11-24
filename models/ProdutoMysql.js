// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const pool = require("../config/db");
// Exporta funcionalidades disponíveis.
module.exports = {
  // Transforma elementos listados.
  async listar() {
    const [rows] = await pool.query(
      "SELECT id, nome, preco, disponivel FROM produtos ORDER BY id",
    );
    return rows.map((p) => ({ ...p, disponivel: Boolean(p.disponivel) }));
  },
  // Executa consulta SQL.
  async buscarPorId(id) {
    const [rows] = await pool.execute(
      "SELECT id, nome, preco, disponivel FROM produtos WHERE id=?",
      [id],
    );
    const p = rows[0];
    return p ? { ...p, disponivel: Boolean(p.disponivel) } : null;
  },
  // Executa consulta SQL.
  async criar(p) {
    const [r] = await pool.execute(
      "INSERT INTO produtos (nome,preco,disponivel) VALUES (?,?,?)",
      [p.nome, p.preco, p.disponivel],
    );
    return r.insertId;
  },
  // Executa consulta SQL.
  async atualizar(id, p) {
    const [r] = await pool.execute(
      "UPDATE produtos SET nome=?,preco=?,disponivel=? WHERE id=?",
      [p.nome, p.preco, p.disponivel, id],
    );
    return r.affectedRows;
  },
  // Executa consulta SQL.
  async excluir(id) {
    const [r] = await pool.execute("DELETE FROM produtos WHERE id=?", [id]);
    return r.affectedRows;
  },
  // Encerra bloco atual.
};
