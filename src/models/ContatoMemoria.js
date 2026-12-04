"use strict"; // Ativa modo estrito.
const mensagens = []; // Inicializa variável mensagens.
let proximoId = 1; // Declara variável local.
module.exports = { // Exporta funcionalidades do módulo.
  // Exporta funcionalidades disponíveis.
  async enviar(dados) { // Completa instrução do bloco.
    // Adiciona elemento listado.
    if (mensagens.length >= 1000) mensagens.shift(); // Verifica condição antes de executar.
    const id = proximoId++; // Define valor de id.
    mensagens.push({ id, ...dados, data: new Date().toISOString() }); // Acrescenta item à coleção.
    return id; // Retorna resultado da operação.
  }, // Encerra estrutura de código.
  async listar() { // Completa instrução do bloco.
    // Transforma elementos listados.
    return mensagens.map((m) => ({ ...m })).reverse(); // Retorna resultado da operação.
  }, // Encerra estrutura de código.
}; // Encerra bloco atual.
