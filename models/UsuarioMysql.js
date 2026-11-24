// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const banco = require("./UsuarioOriginal");
// Declara variável local.
const tokensTemporarios = new Map();
// Exporta funcionalidades disponíveis.
module.exports = {
  // Executa operação assíncrona.
  async buscarPorEmail(email) {
    // Aguarda resultado assíncrono.
    const u = await banco.buscarPorEmail(email);
    // Retorna resultado calculado.
    return u ? { ...u, senhaHash: u.senha_hash } : null;
    // Encerra bloco atual.
  },
  // Executa operação assíncrona.
  async criar({ nome, email, telefone, senhaHash }) {
    // Aguarda resultado assíncrono.
    const id = await banco.criar({ nome, email, senha_hash: senhaHash });
    // Retorna resultado calculado.
    return { id, nome, email, telefone };
    // Encerra bloco atual.
  },
  // Executa operação assíncrona.
  async salvarTokenRecuperacao(id, token, expiraEm) {
    // Executa instrução definida.
    tokensTemporarios.set(id, { token, expiraEm });
    // Encerra bloco atual.
  },
  // Encerra bloco atual.
};
