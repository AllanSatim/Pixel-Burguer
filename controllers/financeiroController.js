"use strict"; // Ativa modo estrito.
const Financeiro = require("../models/Financeiro"); // Importa dependência.
const {
  // Extrai valores.
  diaBrasil, // Continua instrução.
  dataValida, // Continua instrução.
  limites, // Continua instrução.
  resumir, // Continua instrução.
  validarDespesa, // Continua instrução.
  METODOS, // Continua instrução.
  CATEGORIAS_DESPESA, // Continua instrução.
} = require("../utils/financeiro"); // Continua instrução.
function falha(res, e) {
  // Define falha.
  console.error("Erro financeiro:", e?.code || e?.name); // Registra diagnóstico.
  return res // Retorna resultado.
    .status(500) // Define status HTTP.
    .json({
      // Processa JSON.
      erro: "Não foi possível acessar os dados financeiros. Verifique o banco e a migração financeira.", // Define erro.
    }); // Fecha estrutura.
} // Fecha estrutura.
async function resumo(req, res) {
  // Define resumo.
  const referencia = req.query.data ?? diaBrasil(); // Define referencia.
  if (!dataValida(referencia) || referencia > diaBrasil())
    // Verifica condição.
    return res.status(400).json({ erro: "Data de referência inválida." }); // Envia resposta.
  try {
    // Tenta operação.
    const inicio = Object.values(limites(referencia)).sort()[0]; // Ordena elementos.
    const { pedidos, despesas } = await Financeiro.listarDados(
      // Aguarda operação.
      inicio, // Continua instrução.
      referencia, // Continua instrução.
    ); // Fecha estrutura.
    return res.json({
      // Envia resposta.
      referencia, // Continua instrução.
      modo: Financeiro.modo, // Define modo.
      metodos: METODOS, // Define metodos.
      categoriasDespesa: CATEGORIAS_DESPESA, // Define categoriasDespesa.
      periodos: resumir(pedidos, despesas, referencia), // Define periodos.
    }); // Fecha estrutura.
  } catch (e) {
    // Trata erro.
    return falha(res, e); // Retorna resultado.
  } // Fecha estrutura.
} // Fecha estrutura.
async function criarDespesa(req, res) {
  // Define criarDespesa.
  let dados; // Define dados.
  try {
    // Tenta operação.
    dados = validarDespesa(req.body); // Atualiza valor.
  } catch (e) {
    // Trata erro.
    return res.status(400).json({ erro: e.message }); // Envia resposta.
  } // Fecha estrutura.
  try {
    // Tenta operação.
    const id = await Financeiro.criarDespesa(dados); // Aguarda operação.
    return res.status(201).json({ id, ...dados }); // Envia resposta.
  } catch (e) {
    // Trata erro.
    return falha(res, e); // Retorna resultado.
  } // Fecha estrutura.
} // Fecha estrutura.
async function excluirDespesa(req, res) {
  // Define excluirDespesa.
  const id = Number(req.params.id); // Define id.
  if (!/^[1-9]\d*$/.test(req.params.id) || !Number.isSafeInteger(id))
    // Verifica condição.
    return res.status(400).json({ erro: "ID inválido." }); // Envia resposta.
  try {
    // Tenta operação.
    return (await Financeiro.excluirDespesa(id)) // Retorna resultado.
      ? res.status(204).send() // Define status HTTP.
      : res.status(404).json({ erro: "Despesa não encontrada." }); // Processa JSON.
  } catch (e) {
    // Trata erro.
    return falha(res, e); // Retorna resultado.
  } // Fecha estrutura.
} // Fecha estrutura.
module.exports = { resumo, criarDespesa, excluirDespesa }; // Exporta módulo.
