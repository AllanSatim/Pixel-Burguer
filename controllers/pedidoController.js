// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const Pedido = require("../models/Pedido");
// Importa módulo necessário.
const Produto = require("../models/Produto");
const PIX = require("../config/pix");
// Declara variável local.
const STATUS = ["Recebido", "Em Preparo", "Pronto", "Finalizado", "Cancelado"];
// Declara variável local.
const PAGAMENTOS = ["cash", "credit", "debit", "pix"];
// Valida dados recebidos.
function idValido(id) {
  return /^[1-9]\d*$/.test(String(id)) && Number.isSafeInteger(Number(id));
}
// Converte dados JSON.
function erroServidor(res, op, err) {
  console.error(`Erro ao ${op}:`, err);
  return res.status(500).json({ erro: `Erro ao ${op}` });
}
// Converte dados JSON.
async function listar(req, res) {
  try {
    return res.json(await Pedido.listar());
  } catch (e) {
    return erroServidor(res, "listar pedidos", e);
  }
}
// Recupera dados solicitados.
async function buscar(req, res) {
  // Verifica condição lógica.
  if (!idValido(req.params.id))
    return res.status(400).json({ erro: "ID inválido" });
  // Inicia execução protegida.
  try {
    const p = await Pedido.buscarPorId(Number(req.params.id));
    return p
      ? res.json(p)
      : res.status(404).json({ erro: "Pedido não encontrado" });
  } catch (e) {
    // Trata falha encontrada.
    return erroServidor(res, "buscar pedido", e);
  }
  // Encerra bloco atual.
}
// Define função executável.
async function meusPedidos(req, res) {
  // Verifica condição lógica.
  if (typeof Pedido.listarPorSessao !== "function")
    return res.status(501).json({
      erro: "Histórico individual ainda não integrado ao banco MySQL",
    });
  // Inicia execução protegida.
  try {
    return res.json(await Pedido.listarPorSessao(req.usuario.identificador));
  } catch (e) {
    // Trata falha encontrada.
    return erroServidor(res, "buscar histórico", e);
  }
  // Encerra bloco atual.
}
// Cria registro novo.
async function criar(req, res) {
  // Extrai dados recebidos.
  const itens = req.body?.itens;
  // Verifica condição lógica.
  if (!Array.isArray(itens) || !itens.length || itens.length > 100)
    return res.status(400).json({ erro: "Informe de 1 a 100 itens" });
  // Verifica condição lógica.
  if (
    !itens.every(
      (i) =>
        i &&
        idValido(i.produto_id) &&
        Number.isInteger(i.quantidade) &&
        i.quantidade >= 1 &&
        i.quantidade <= 99,
    )
  )
    // Retorna resultado calculado.
    return res.status(400).json({ erro: "Itens ou quantidades inválidas" });
  // Extrai dados recebidos.
  const pagamento = req.body.pagamento;
  // Verifica condição lógica.
  if (!PAGAMENTOS.includes(pagamento))
    return res.status(400).json({ erro: "Forma de pagamento inválida" });
  // Inicia execução protegida.
  try {
    // Declara variável local.
    const detalhes = [];
    // Percorre valores repetidos.
    for (const item of itens) {
      // Aguarda resultado assíncrono.
      const produto = await Produto.buscarPorId(Number(item.produto_id));
      // Verifica condição lógica.
      if (!produto || !produto.disponivel)
        return res
          .status(409)
          .json({ erro: `Produto ${item.produto_id} indisponível` });
      // Declara variável local.
      const preco = Number(produto.preco);
      // Verifica condição lógica.
      if (!Number.isFinite(preco) || preco < 0)
        return res.status(409).json({ erro: "Preço do catálogo inválido" });
      // Adiciona elemento listado.
      detalhes.push({
        produto_id: produto.id,
        nome: produto.nome,
        categoria: produto.categoria,
        quantidade: item.quantidade,
        preco_unitario: preco,
      });
      // Encerra bloco atual.
    }
    // Declara variável local.
    const dados = {
      usuario_id: req.usuario.id || null,
      cliente: req.usuario.nome,
      mesa: req.usuario.mesa || "Balcão",
      clienteSessao: req.usuario.identificador,
      // Define propriedade interna.
      status: "Recebido",
      pagamento,
      observacoes:
        typeof req.body.observacoes === "string"
          ? req.body.observacoes.slice(0, 500)
          : "",
      // Acumula valores processados.
      itens: detalhes,
      total: Number(
        detalhes
          .reduce((n, i) => n + i.quantidade * i.preco_unitario, 0)
          .toFixed(2),
      ),
    };
    // Aguarda resultado assíncrono.
    const id = await Pedido.criar(dados);
    // Retorna resultado calculado.
    return res.status(201).json({
      id,
      mensagem: "Pedido criado com sucesso",
      total: dados.total,
      pagamento,
      ...(pagamento === "pix" ? { pix: PIX } : {}),
    });
    // Trata falha encontrada.
  } catch (e) {
    return erroServidor(res, "criar pedido", e);
  }
  // Encerra bloco atual.
}
// Atualiza informações existentes.
async function atualizarStatus(req, res) {
  // Verifica condição lógica.
  if (!idValido(req.params.id))
    return res.status(400).json({ erro: "ID inválido" });
  // Verifica condição lógica.
  if (!STATUS.includes(req.body?.status))
    return res
      .status(400)
      .json({ erro: "Status inválido", permitidos: STATUS });
  // Inicia execução protegida.
  try {
    const atualizado = await Pedido.atualizarStatus(
      Number(req.params.id),
      req.body.status,
    );
    return atualizado
      ? res.json({ mensagem: "Status atualizado" })
      : res.status(404).json({ erro: "Pedido não encontrado" });
  } catch (e) {
    // Trata falha encontrada.
    return erroServidor(res, "atualizar status", e);
  }
  // Encerra bloco atual.
}
// Exclui registro selecionado.
async function excluir(req, res) {
  // Verifica condição lógica.
  if (!idValido(req.params.id))
    return res.status(400).json({ erro: "ID inválido" });
  // Inicia execução protegida.
  try {
    const excluido = await Pedido.excluir(Number(req.params.id));
    return excluido
      ? res.json({ mensagem: "Pedido excluído" })
      : res.status(404).json({ erro: "Pedido não encontrado" });
  } catch (e) {
    // Trata falha encontrada.
    return erroServidor(res, "excluir pedido", e);
  }
  // Encerra bloco atual.
}
// Exporta funcionalidades disponíveis.
module.exports = {
  listar,
  buscar,
  criar,
  atualizarStatus,
  excluir,
  meusPedidos,
};
