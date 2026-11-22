// Ativa modo estrito.
"use strict";

// Importa módulo necessário.
const pool = require("../config/db");

// Lista registros existentes.
async function listar() {
  // Executa consulta SQL.
  const [linhas] = await pool.query("SELECT id, nome, email FROM usuarios");

  // Retorna resultado calculado.
  return linhas;
  // Encerra bloco atual.
}

// Recupera dados solicitados.
async function buscarPorId(id) {
  // Executa consulta SQL.
  const [linhas] = await pool.execute(
    // Define conteúdo textual.
    "SELECT id, nome, email FROM usuarios WHERE id = ?",
    // Executa instrução definida.
    [id],
    // Finaliza estrutura atual.
  );

  // Retorna resultado calculado.
  return linhas[0] || null;
  // Encerra bloco atual.
}

// Recupera dados solicitados.
async function buscarPorEmail(email) {
  // Executa consulta SQL.
  const [linhas] = await pool.execute(
    // Define conteúdo textual.
    "SELECT id, nome, email, senha_hash FROM usuarios WHERE email = ?",
    // Executa instrução definida.
    [email],
    // Finaliza estrutura atual.
  );

  // Retorna resultado calculado.
  return linhas[0] || null;
  // Encerra bloco atual.
}

// Cria registro novo.
async function criar(dados) {
  // Executa consulta SQL.
  const [resultado] = await pool.execute(
    // Define conteúdo textual.
    `INSERT INTO usuarios (nome, email, senha_hash)
         VALUES (?, ?, ?)`,
    // Executa instrução definida.
    [dados.nome, dados.email, dados.senha_hash],
    // Finaliza estrutura atual.
  );

  // Retorna resultado calculado.
  return resultado.insertId;
  // Encerra bloco atual.
}

// Atualiza informações existentes.
async function atualizar(id, dados) {
  // Executa consulta SQL.
  const [resultado] = await pool.execute(
    // Define conteúdo textual.
    `UPDATE usuarios
         SET nome = ?, email = ?
         WHERE id = ?`,
    // Executa instrução definida.
    [dados.nome, dados.email, id],
    // Finaliza estrutura atual.
  );

  // Retorna resultado calculado.
  return resultado.affectedRows;
  // Encerra bloco atual.
}

// Exclui registro selecionado.
async function excluir(id) {
  // Executa consulta SQL.
  const [resultado] = await pool.execute("DELETE FROM usuarios WHERE id = ?", [
    // Executa instrução definida.
    id,
    // Encerra bloco atual.
  ]);

  // Retorna resultado calculado.
  return resultado.affectedRows;
  // Encerra bloco atual.
}

// Exporta funcionalidades disponíveis.
module.exports = {
  // Executa instrução definida.
  listar,
  // Executa instrução definida.
  buscarPorId,
  // Executa instrução definida.
  buscarPorEmail,
  // Executa instrução definida.
  criar,
  // Executa instrução definida.
  atualizar,
  // Executa instrução definida.
  excluir,
  // Encerra bloco atual.
};
