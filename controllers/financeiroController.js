"use strict";
const Financeiro = require("../models/Financeiro");
const {
  diaBrasil,
  dataValida,
  limites,
  resumir,
  validarDespesa,
  METODOS,
  CATEGORIAS_DESPESA,
} = require("../utils/financeiro");
function falha(res, e) {
  console.error("Erro financeiro:", e.message);
  return res
    .status(500)
    .json({
      erro: "Não foi possível acessar os dados financeiros. Verifique o banco e a migração financeira.",
    });
}
async function resumo(req, res) {
  const referencia = req.query.data ?? diaBrasil();
  if (!dataValida(referencia) || referencia > diaBrasil())
    return res.status(400).json({ erro: "Data de referência inválida." });
  try {
    const inicio = Object.values(limites(referencia)).sort()[0];
    const { pedidos, despesas } = await Financeiro.listarDados(
      inicio,
      referencia,
    );
    return res.json({
      referencia,
      modo: Financeiro.modo,
      metodos: METODOS,
      categoriasDespesa: CATEGORIAS_DESPESA,
      periodos: resumir(pedidos, despesas, referencia),
    });
  } catch (e) {
    return falha(res, e);
  }
}
async function criarDespesa(req, res) {
  let dados;
  try {
    dados = validarDespesa(req.body);
  } catch (e) {
    return res.status(400).json({ erro: e.message });
  }
  try {
    const id = await Financeiro.criarDespesa(dados);
    return res.status(201).json({ id, ...dados });
  } catch (e) {
    return falha(res, e);
  }
}
async function excluirDespesa(req, res) {
  const id = Number(req.params.id);
  if (!/^[1-9]\d*$/.test(req.params.id) || !Number.isSafeInteger(id))
    return res.status(400).json({ erro: "ID inválido." });
  try {
    return (await Financeiro.excluirDespesa(id))
      ? res.status(204).send()
      : res.status(404).json({ erro: "Despesa não encontrada." });
  } catch (e) {
    return falha(res, e);
  }
}
module.exports = { resumo, criarDespesa, excluirDespesa };
