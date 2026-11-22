// Ativa modo estrito.
"use strict";
// Declara variável local.
const mensagens = [];
// Exporta funcionalidades disponíveis.
module.exports = {
  // Adiciona elemento listado.
  async enviar(dados) {
    const id = mensagens.length + 1;
    mensagens.push({ id, ...dados, data: new Date().toISOString() });
    return id;
  },
  // Transforma elementos listados.
  async listar() {
    return mensagens.map((m) => ({ ...m })).reverse();
  },
  // Encerra bloco atual.
};
