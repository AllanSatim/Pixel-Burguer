// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const produtos = require("./catalogo.json").map((p) => ({ ...p }));
// Transforma elementos listados.
let proximoId = Math.max(...produtos.map((p) => p.id)) + 1;
// Exporta funcionalidades disponíveis.
module.exports = {
  // Transforma elementos listados.
  async listar() {
    return produtos.map((p) => ({ ...p }));
  },
  // Localiza elemento desejado.
  async buscarPorId(id) {
    const p = produtos.find((p) => p.id === Number(id));
    return p ? { ...p } : null;
  },
  // Adiciona elemento listado.
  async criar(d) {
    const p = { id: proximoId++, categoria: "outros", imagem: "", ...d };
    produtos.push(p);
    return p.id;
  },
  // Localiza elemento desejado.
  async atualizar(id, d) {
    const p = produtos.find((p) => p.id === Number(id));
    if (!p) return 0;
    Object.assign(p, d);
    return 1;
  },
  // Localiza elemento desejado.
  async excluir(id) {
    const i = produtos.findIndex((p) => p.id === Number(id));
    if (i === -1) return 0;
    produtos.splice(i, 1);
    return 1;
  },
  // Encerra bloco atual.
};
