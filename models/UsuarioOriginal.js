"use strict"; // Ativa modo estrito.

const pool = require("../config/db"); // Importa módulo necessário.

async function listar() {
  // Lista registros existentes.
  const [linhas] = await pool.query("SELECT id, nome, email FROM usuarios"); // Executa consulta SQL.

  return linhas; // Retorna resultado calculado.
} // Encerra bloco atual.

async function buscarPorId(id) {
  // Recupera dados solicitados.
  const [linhas] = await pool.execute(
    // Executa consulta SQL.
    "SELECT id, nome, email FROM usuarios WHERE id = ?", // Define conteúdo textual.
    [id], // Executa instrução definida.
  ); // Finaliza estrutura atual.

  return linhas[0] || null; // Retorna resultado calculado.
} // Encerra bloco atual.

async function buscarPorEmail(email) {
  // Recupera dados solicitados.
  const [linhas] = await pool.execute(
    // Executa consulta SQL.
    "SELECT id, nome, email, senha_hash FROM usuarios WHERE email = ?", // Define conteúdo textual.
    [email], // Executa instrução definida.
  ); // Finaliza estrutura atual.

  return linhas[0] || null; // Retorna resultado calculado.
} // Encerra bloco atual.

async function criar(dados) {
  // Cria registro novo.
  const [resultado] = await pool.execute(
    // Executa consulta SQL.
    `INSERT INTO usuarios (nome, email, senha_hash)
         VALUES (?, ?, ?)`, // Define conteúdo textual.
    [dados.nome, dados.email, dados.senha_hash], // Executa instrução definida.
  ); // Finaliza estrutura atual.

  return resultado.insertId; // Retorna resultado calculado.
} // Encerra bloco atual.

async function atualizar(id, dados) {
  // Atualiza informações existentes.
  const [resultado] = await pool.execute(
    // Executa consulta SQL.
    `UPDATE usuarios
         SET nome = ?, email = ?
         WHERE id = ?`, // Define conteúdo textual.
    [dados.nome, dados.email, id], // Executa instrução definida.
  ); // Finaliza estrutura atual.

  return resultado.affectedRows; // Retorna resultado calculado.
} // Encerra bloco atual.

async function excluir(id) {
  // Exclui registro selecionado.
  const [resultado] = await pool.execute("DELETE FROM usuarios WHERE id = ?", [
    // Executa consulta SQL.
    id, // Executa instrução definida.
  ]); // Encerra bloco atual.

  return resultado.affectedRows; // Retorna resultado calculado.
} // Encerra bloco atual.

module.exports = {
  // Exporta funcionalidades disponíveis.
  listar, // Executa instrução definida.
  buscarPorId, // Executa instrução definida.
  buscarPorEmail, // Executa instrução definida.
  criar, // Executa instrução definida.
  atualizar, // Executa instrução definida.
  excluir, // Executa instrução definida.
}; // Encerra bloco atual.
