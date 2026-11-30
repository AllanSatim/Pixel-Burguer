"use strict"; // Ativa modo estrito.
const produtos = require("./catalogo.json").map((p) => ({ ...p })); // Importa módulo necessário.
let proximoId = Math.max(...produtos.map((p) => p.id)) + 1; // Transforma elementos listados.
module.exports = {
  // Exporta funcionalidades disponíveis.
  async listar() {
    // Transforma elementos listados.
    return produtos.map((p) => ({ ...p })); // Retorna resultado.
  }, // Fecha estrutura.
  async buscarPorId(id) {
    // Localiza elemento desejado.
    const p = produtos.find((p) => p.id === Number(id)); // Localiza elemento.
    return p ? { ...p } : null; // Retorna resultado.
  }, // Fecha estrutura.
  async criar(d) {
    // Adiciona elemento listado.
    const p = { id: proximoId++, categoria: "outros", imagem: "", ...d }; // Define p.
    produtos.push(p); // Acrescenta item.
    return p.id; // Retorna resultado.
  }, // Fecha estrutura.
  async atualizar(id, d) {
    // Localiza elemento desejado.
    const p = produtos.find((p) => p.id === Number(id)); // Localiza elemento.
    if (!p) return 0; // Verifica condição.
    Object.assign(p, d); // Continua instrução.
    return 1; // Retorna resultado.
  }, // Fecha estrutura.
  async excluir(id) {
    // Localiza elemento desejado.
    const i = produtos.findIndex((p) => p.id === Number(id)); // Define i.
    if (i === -1) return 0; // Verifica condição.
    produtos.splice(i, 1); // Continua instrução.
    return 1; // Retorna resultado.
  }, // Fecha estrutura.
}; // Encerra bloco atual.
