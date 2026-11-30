"use strict"; // Ativa modo estrito.
const usuarios = []; // Declara variável local.
let proximoId = 1; // Declara variável local.
module.exports = {
  // Exporta funcionalidades disponíveis.
  async buscarPorEmail(email) {
    return usuarios.find((u) => u.email === email) || null;
  }, // Localiza elemento desejado.
  async buscarPorId(id) {
    return usuarios.find((u) => u.id === Number(id)) || null;
  }, // Localiza elemento desejado.
  async criar({ nome, email, telefone, senhaHash }) {
    // Executa operação assíncrona.
    if (usuarios.some((u) => u.email === email))
      throw new Error("EMAIL_DUPLICADO"); // Verifica condição lógica.
    const u = { id: proximoId++, nome, email, telefone, senhaHash };
    usuarios.push(u);
    return { ...u }; // Adiciona elemento listado.
  }, // Encerra bloco atual.
  async salvarTokenRecuperacao(id, token, expiraEm) {
    const u = usuarios.find((u) => u.id === Number(id));
    if (u) {
      u.token = token;
      u.expiraEm = +expiraEm;
    }
  }, // Localiza elemento desejado.
  async buscarPorToken(token) {
    return (
      usuarios.find((u) => u.token === token && u.expiraEm > Date.now()) || null
    );
  }, // Localiza elemento desejado.
  async atualizarSenha(id, senhaHash) {
    const u = usuarios.find((u) => u.id === Number(id));
    if (!u) return 0;
    u.senhaHash = senhaHash;
    u.token = null;
    u.expiraEm = 0;
    return 1;
  }, // Localiza elemento desejado.
}; // Encerra bloco atual.
