"use strict"; // Ativa modo estrito.
const Pedido = require("../models/Pedido"); // Importa módulo necessário.
const Produto = require("../models/Produto"); // Importa módulo necessário.
const PIX = require("../config/pix"); // Importa dependência.
const STATUS = ["Recebido", "Em Preparo", "Pronto", "Finalizado", "Cancelado"]; // Declara variável local.
const PAGAMENTOS = ["cash", "credit", "debit", "pix"]; // Declara variável local.
function idValido(id) {
  // Valida dados recebidos.
  return /^[1-9]\d*$/.test(String(id)) && Number.isSafeInteger(Number(id)); // Retorna resultado.
} // Fecha estrutura.
function erroServidor(res, op, err) {
  // Converte dados JSON.
  console.error(`Erro ao ${op}:`, err?.code || err?.name); // Registra diagnóstico.
  return res.status(500).json({ erro: `Erro ao ${op}` }); // Envia resposta.
} // Fecha estrutura.
async function listar(req, res) {
  // Converte dados JSON.
  try {
    // Tenta operação.
    return res.json(await Pedido.listar()); // Envia resposta.
  } catch (e) {
    // Trata erro.
    return erroServidor(res, "listar pedidos", e); // Retorna resultado.
  } // Fecha estrutura.
} // Fecha estrutura.
async function buscar(req, res) {
  // Recupera dados solicitados.
  if (!idValido(req.params.id))
    // Verifica condição lógica.
    return res.status(400).json({ erro: "ID inválido" }); // Envia resposta.
  try {
    // Inicia execução protegida.
    const p = await Pedido.buscarPorId(Number(req.params.id)); // Aguarda operação.
    return p // Retorna resultado.
      ? res.json(p) // Processa JSON.
      : res.status(404).json({ erro: "Pedido não encontrado" }); // Processa JSON.
  } catch (e) {
    // Trata erro.
    return erroServidor(res, "buscar pedido", e); // Trata falha encontrada.
  } // Fecha estrutura.
} // Encerra bloco atual.
async function meusPedidos(req, res) {
  // Define função executável.
  if (typeof Pedido.listarPorSessao !== "function")
    // Verifica condição lógica.
    return res.status(501).json({
      // Envia resposta.
      erro: "Histórico individual ainda não integrado ao banco MySQL", // Define erro.
    }); // Fecha estrutura.
  try {
    // Inicia execução protegida.
    return res.json(await Pedido.listarPorSessao(req.usuario.identificador)); // Envia resposta.
  } catch (e) {
    // Trata erro.
    return erroServidor(res, "buscar histórico", e); // Trata falha encontrada.
  } // Fecha estrutura.
} // Encerra bloco atual.
async function criar(req, res) {
  // Cria registro novo.
  const itens = req.body?.itens; // Extrai dados recebidos.
  if (!Array.isArray(itens) || !itens.length || itens.length > 100)
    // Verifica condição lógica.
    return res.status(400).json({ erro: "Informe de 1 a 100 itens" }); // Envia resposta.
  if (
    // Verifica condição lógica.
    !itens.every(
      // Continua instrução.
      (
        i, // Define callback.
      ) =>
        i && // Combina condições.
        idValido(i.produto_id) && // Combina condições.
        Number.isInteger(i.quantidade) && // Combina condições.
        i.quantidade >= 1 && // Combina condições.
        i.quantidade <= 99, // Continua instrução.
    ) // Fecha estrutura.
  )
    // Fecha estrutura.
    return res.status(400).json({ erro: "Itens ou quantidades inválidas" }); // Retorna resultado calculado.
  const pagamento = req.body.pagamento; // Extrai dados recebidos.
  if (!PAGAMENTOS.includes(pagamento))
    // Verifica condição lógica.
    return res.status(400).json({ erro: "Forma de pagamento inválida" }); // Envia resposta.
  try {
    // Inicia execução protegida.
    const detalhes = []; // Declara variável local.
    for (const item of itens) {
      // Percorre valores repetidos.
      const produto = await Produto.buscarPorId(Number(item.produto_id)); // Aguarda resultado assíncrono.
      if (!produto || !produto.disponivel)
        // Verifica condição lógica.
        return res // Retorna resultado.
          .status(409) // Define status HTTP.
          .json({ erro: `Produto ${item.produto_id} indisponível` }); // Processa JSON.
      const preco = Number(produto.preco); // Declara variável local.
      if (!Number.isFinite(preco) || preco < 0)
        // Verifica condição lógica.
        return res.status(409).json({ erro: "Preço do catálogo inválido" }); // Envia resposta.
      detalhes.push({
        // Adiciona elemento listado.
        produto_id: produto.id, // Define produto_id.
        nome: produto.nome, // Define nome.
        categoria: produto.categoria, // Define categoria.
        quantidade: item.quantidade, // Define quantidade.
        preco_unitario: preco, // Define preco_unitario.
      }); // Fecha estrutura.
    } // Encerra bloco atual.
    const dados = {
      // Declara variável local.
      usuario_id: req.usuario.id || null, // Define usuario_id.
      cliente: req.usuario.nome, // Define cliente.
      mesa: req.usuario.mesa || "Balcão", // Define mesa.
      clienteSessao: req.usuario.identificador, // Define clienteSessao.
      status: "Recebido", // Define propriedade interna.
      pagamento, // Continua instrução.
      // Define observacoes.
      observacoes:
        typeof req.body.observacoes === "string" // Continua instrução.
          ? req.body.observacoes.slice(0, 500) // Seleciona valor.
          : "", // Seleciona valor.
      itens: detalhes, // Acumula valores processados.
      total: Number(
        // Define total.
        detalhes // Continua instrução.
          .reduce((n, i) => n + i.quantidade * i.preco_unitario, 0) // Acumula valores.
          .toFixed(2), // Encadeia toFixed.
      ), // Fecha estrutura.
    }; // Fecha estrutura.
    const id = await Pedido.criar(dados); // Aguarda resultado assíncrono.
    return res.status(201).json({
      // Retorna resultado calculado.
      id, // Continua instrução.
      mensagem: "Pedido criado com sucesso", // Define mensagem.
      total: dados.total, // Define total.
      pagamento, // Continua instrução.
      ...(pagamento === "pix" ? { pix: PIX } : {}), // Expande dados.
    }); // Fecha estrutura.
  } catch (e) {
    // Trata falha encontrada.
    return erroServidor(res, "criar pedido", e); // Retorna resultado.
  } // Fecha estrutura.
} // Encerra bloco atual.
async function atualizarStatus(req, res) {
  // Atualiza informações existentes.
  if (!idValido(req.params.id))
    // Verifica condição lógica.
    return res.status(400).json({ erro: "ID inválido" }); // Envia resposta.
  if (!STATUS.includes(req.body?.status))
    // Verifica condição lógica.
    return res // Retorna resultado.
      .status(400) // Define status HTTP.
      .json({ erro: "Status inválido", permitidos: STATUS }); // Processa JSON.
  try {
    // Inicia execução protegida.
    const atualizado = await Pedido.atualizarStatus(
      // Aguarda operação.
      Number(req.params.id), // Continua instrução.
      req.body.status, // Continua instrução.
    ); // Fecha estrutura.
    return atualizado // Retorna resultado.
      ? res.json({ mensagem: "Status atualizado" }) // Processa JSON.
      : res.status(404).json({ erro: "Pedido não encontrado" }); // Processa JSON.
  } catch (e) {
    // Trata erro.
    return erroServidor(res, "atualizar status", e); // Trata falha encontrada.
  } // Fecha estrutura.
} // Encerra bloco atual.
async function excluir(req, res) {
  // Exclui registro selecionado.
  if (!idValido(req.params.id))
    // Verifica condição lógica.
    return res.status(400).json({ erro: "ID inválido" }); // Envia resposta.
  try {
    // Inicia execução protegida.
    const excluido = await Pedido.excluir(Number(req.params.id)); // Aguarda operação.
    return excluido // Retorna resultado.
      ? res.json({ mensagem: "Pedido excluído" }) // Processa JSON.
      : res.status(404).json({ erro: "Pedido não encontrado" }); // Processa JSON.
  } catch (e) {
    // Trata erro.
    return erroServidor(res, "excluir pedido", e); // Trata falha encontrada.
  } // Fecha estrutura.
} // Encerra bloco atual.
module.exports = {
  // Exporta funcionalidades disponíveis.
  listar, // Continua instrução.
  buscar, // Continua instrução.
  criar, // Continua instrução.
  atualizarStatus, // Continua instrução.
  excluir, // Continua instrução.
  meusPedidos, // Continua instrução.
}; // Fecha estrutura.
