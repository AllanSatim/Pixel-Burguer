"use strict"; // Ativa modo estrito.
const mensagens = []; // Declara variável local.
module.exports = {
  // Exporta funcionalidades disponíveis.
  async enviar(dados) {
    // Adiciona elemento listado.
    const id = mensagens.length + 1; // Define id.
    mensagens.push({ id, ...dados, data: new Date().toISOString() }); // Acrescenta item.
    return id; // Retorna resultado.
  }, // Fecha estrutura.
  async listar() {
    // Transforma elementos listados.
    return mensagens.map((m) => ({ ...m })).reverse(); // Retorna resultado.
  }, // Fecha estrutura.
}; // Encerra bloco atual.
