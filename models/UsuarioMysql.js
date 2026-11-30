"use strict"; // Ativa modo estrito.
const banco = require("./UsuarioOriginal"); // Importa módulo necessário.
module.exports = {
  // Exporta funcionalidades disponíveis.
  async buscarPorEmail(email) {
    // Executa operação assíncrona.
    const u = await banco.buscarPorEmail(email); // Aguarda resultado assíncrono.
    return u ? { ...u, senhaHash: u.senha_hash } : null; // Retorna resultado calculado.
  }, // Encerra bloco atual.
  async criar({ nome, email, telefone, senhaHash }) {
    // Executa operação assíncrona.
    const id = await banco.criar({ nome, email, senha_hash: senhaHash }); // Aguarda resultado assíncrono.
    return { id, nome, email, telefone }; // Retorna resultado calculado.
  }, // Encerra bloco atual.
}; // Encerra bloco atual.
