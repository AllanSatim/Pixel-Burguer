"use strict"; // Ativa modo estrito.
const Financeiro = require("../models/Financeiro"); // Importa dependência do módulo.
const { // Extrai valores da estrutura.
  // Extrai valores.
  diaBrasil, // Continua instrução em execução.
  dataValida, // Continua instrução em execução.
  limites, // Continua instrução em execução.
  resumir, // Continua instrução em execução.
  validarDespesa, // Continua instrução em execução.
  METODOS, // Continua instrução em execução.
  CATEGORIAS_DESPESA, // Continua instrução em execução.
} = require("../utils/financeiro"); // Continua instrução em execução.
function falha(res, e) { // Define função falha.
  // Define valor de falha.
  console.error("Erro financeiro:", e?.code || e?.name); // Registra diagnóstico no terminal.
  return res // Retorna resultado da operação.
    .status(500) // Define status HTTP.
    .json({ // Processa dados em JSON.
      // Processa dados em JSON.
      erro: "Não foi possível acessar os dados financeiros. Verifique o banco e a migração financeira.", // Define valor de erro.
    }); // Encerra estrutura de código.
} // Encerra estrutura de código.
async function resumo(req, res) { // Define função resumo.
  // Define valor de resumo.
  const referencia = req.query.data ?? diaBrasil(); // Define valor de referencia.
  if (!dataValida(referencia) || referencia > diaBrasil()) // Verifica condição antes de executar.
    // Verifica condição de execução.
    return res.status(400).json({ erro: "Data de referência inválida." }); // Envia resposta ao cliente.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    const inicio = Object.values(limites(referencia)).sort()[0]; // Ordena elementos.
    const { pedidos, despesas } = await Financeiro.listarDados( // Extrai valores da estrutura.
      // Aguarda conclusão da operação.
      inicio, // Continua instrução em execução.
      referencia, // Continua instrução em execução.
    ); // Encerra estrutura de código.
    return res.json({ // Envia resposta em JSON.
      // Envia resposta ao cliente.
      referencia, // Continua instrução em execução.
      modo: Financeiro.modo, // Define valor de modo.
      metodos: METODOS, // Define valor de metodos.
      categoriasDespesa: CATEGORIAS_DESPESA, // Define valor de categoriasDespesa.
      periodos: resumir(pedidos, despesas, referencia), // Define valor de periodos.
    }); // Encerra estrutura de código.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return falha(res, e); // Retorna resultado da operação.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.
async function criarDespesa(req, res) { // Define função criarDespesa.
  // Define valor de criarDespesa.
  let dados; // Define valor de dados.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    dados = validarDespesa(req.body); // Atualiza valor da variável.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return res.status(400).json({ erro: e.message }); // Envia resposta ao cliente.
  } // Encerra estrutura de código.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    const id = await Financeiro.criarDespesa(dados); // Aguarda conclusão da operação.
    return res.status(201).json({ id, ...dados }); // Envia resposta ao cliente.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return falha(res, e); // Retorna resultado da operação.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.
async function excluirDespesa(req, res) { // Define função excluirDespesa.
  // Define valor de excluirDespesa.
  const id = Number(req.params.id); // Define valor de id.
  if (!/^[1-9]\d*$/.test(req.params.id) || !Number.isSafeInteger(id)) // Verifica condição antes de executar.
    // Verifica condição de execução.
    return res.status(400).json({ erro: "ID inválido." }); // Envia resposta ao cliente.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    return (await Financeiro.excluirDespesa(id)) // Retorna resultado da operação.
      ? res.status(204).send() // Define status HTTP.
      : res.status(404).json({ erro: "Despesa não encontrada." }); // Processa dados em JSON.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return falha(res, e); // Retorna resultado da operação.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.
module.exports = { resumo, criarDespesa, excluirDespesa }; // Exporta módulo.
