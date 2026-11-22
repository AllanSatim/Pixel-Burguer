// Ativa modo estrito.
"use strict";
// Declara variável local.
const pedidos = [];
// Declara variável local.
let proximoId = 1;
// Exporta funcionalidades disponíveis.
module.exports = {
  // Transforma elementos listados.
  async listar() {
    return pedidos
      .map((p) => ({ ...p, itens: p.itens.map((i) => ({ ...i })) }))
      .reverse();
  },
  // Transforma elementos listados.
  async buscarPorId(id) {
    const p = pedidos.find((p) => p.id === Number(id));
    return p ? { ...p, itens: p.itens.map((i) => ({ ...i })) } : null;
  },
  // Transforma elementos listados.
  async listarPorSessao(s) {
    return pedidos
      .filter((p) => p.clienteSessao === s)
      .map((p) => ({ ...p, itens: p.itens.map((i) => ({ ...i })) }))
      .reverse();
  },
  // Transforma elementos listados.
  async criar(d) {
    const id = proximoId++;
    pedidos.push({
      id,
      ...d,
      itens: d.itens.map((i) => ({ ...i })),
      data: new Date().toISOString(),
    });
    return id;
  },
  // Localiza elemento desejado.
  async atualizarStatus(id, status) {
    const p = pedidos.find((p) => p.id === Number(id));
    if (!p) return 0;
    p.status = status;
    return 1;
  },
  // Localiza elemento desejado.
  async excluir(id) {
    const i = pedidos.findIndex((p) => p.id === Number(id));
    if (i < 0) return 0;
    pedidos.splice(i, 1);
    return 1;
  },
  // Encerra bloco atual.
};
