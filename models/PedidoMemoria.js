"use strict"; // Ativa modo estrito.
const pedidos = []; // Declara variável local.
let proximoId = 1; // Declara variável local.
module.exports = {
  // Exporta funcionalidades disponíveis.
  async listar() {
    // Transforma elementos listados.
    return pedidos // Retorna resultado.
      .map((p) => ({ ...p, itens: p.itens.map((i) => ({ ...i })) })) // Transforma elementos.
      .reverse(); // Encadeia reverse.
  }, // Fecha estrutura.
  async buscarPorId(id) {
    // Transforma elementos listados.
    const p = pedidos.find((p) => p.id === Number(id)); // Localiza elemento.
    return p ? { ...p, itens: p.itens.map((i) => ({ ...i })) } : null; // Retorna resultado.
  }, // Fecha estrutura.
  async listarPorSessao(s) {
    // Transforma elementos listados.
    return pedidos // Retorna resultado.
      .filter((p) => p.clienteSessao === s) // Filtra elementos.
      .map((p) => ({ ...p, itens: p.itens.map((i) => ({ ...i })) })) // Transforma elementos.
      .reverse(); // Encadeia reverse.
  }, // Fecha estrutura.
  async criar(d) {
    // Transforma elementos listados.
    const id = proximoId++; // Define id.
    pedidos.push({
      // Acrescenta item.
      id, // Continua instrução.
      ...d, // Expande dados.
      itens: d.itens.map((i) => ({ ...i })), // Transforma elementos.
      data: new Date().toISOString(), // Define data.
    }); // Fecha estrutura.
    return id; // Retorna resultado.
  }, // Fecha estrutura.
  async atualizarStatus(id, status) {
    // Localiza elemento desejado.
    const p = pedidos.find((p) => p.id === Number(id)); // Localiza elemento.
    if (!p) return 0; // Verifica condição.
    p.status = status; // Atualiza valor.
    return 1; // Retorna resultado.
  }, // Fecha estrutura.
  async excluir(id) {
    // Localiza elemento desejado.
    const i = pedidos.findIndex((p) => p.id === Number(id)); // Define i.
    if (i < 0) return 0; // Verifica condição.
    pedidos.splice(i, 1); // Continua instrução.
    return 1; // Retorna resultado.
  }, // Fecha estrutura.
}; // Encerra bloco atual.
