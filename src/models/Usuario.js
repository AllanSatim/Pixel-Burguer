'use strict'; // Ativa modo estrito.
const { Usuario } = require('./entities'); // Importa módulo ./entities.
module.exports = { // Exporta funcionalidades do módulo.
  async buscarPorEmail(email) { // Completa instrução do bloco.
    const u = await Usuario.findOne({ where: { email }, raw: true }); // Consulta primeiro registro correspondente.
    return u ? { ...u, senhaHash: u.senha_hash } : null; // Retorna resultado da operação.
  }, // Encerra estrutura de código.
  async criar({ nome, email, telefone, senhaHash }) { // Completa instrução do bloco.
    const u = await Usuario.create({ nome, email, telefone, senha_hash: senhaHash }); // Cria registro ou objeto.
    return { id: u.id, nome: u.nome, email: u.email, telefone: u.telefone }; // Retorna resultado da operação.
  }, // Encerra estrutura de código.
}; // Encerra estrutura de código.
