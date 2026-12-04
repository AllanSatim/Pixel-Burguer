"use strict"; // Ativa modo estrito.
const Pedido = require("../models/Pedido"); // Importa módulo necessário.
const Produto = require("../models/Produto"); // Importa módulo necessário.
const PIX = require("../config/pix"); // Importa dependência do módulo.
const STATUS = ["Recebido", "Em Preparo", "Pronto", "Finalizado", "Cancelado"]; // Declara variável local.
const PAGAMENTOS = ["cash", "credit", "debit", "pix"]; // Declara variável local.
function idValido(id) { // Define função idValido.
  // Valida dados recebidos.
  return /^[1-9]\d*$/.test(String(id)) && Number.isSafeInteger(Number(id)) && Number(id) <= 2147483647; // Retorna resultado da operação.
} // Encerra estrutura de código.
function erroServidor(res, op, err) { // Define função erroServidor.
  // Converte dados JSON.
  console.error(`Erro ao ${op}:`, err?.code || err?.name); // Registra diagnóstico no terminal.
  return res.status(500).json({ erro: `Erro ao ${op}` }); // Envia resposta ao cliente.
} // Encerra estrutura de código.
async function listar(req, res) { // Define função listar.
  // Converte dados JSON.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    return res.json(await Pedido.listar()); // Envia resposta ao cliente.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return erroServidor(res, "listar pedidos", e); // Retorna resultado da operação.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.
async function buscar(req, res) { // Define função buscar.
  // Recupera dados solicitados.
  if (!idValido(req.params.id)) // Verifica condição antes de executar.
    // Verifica condição lógica.
    return res.status(400).json({ erro: "ID inválido" }); // Envia resposta ao cliente.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const p = await Pedido.buscarPorId(Number(req.params.id)); // Aguarda conclusão da operação.
    return p // Retorna resultado da operação.
      ? res.json(p) // Processa dados em JSON.
      : res.status(404).json({ erro: "Pedido não encontrado" }); // Processa dados em JSON.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return erroServidor(res, "buscar pedido", e); // Trata falha encontrada.
  } // Encerra estrutura de código.
} // Encerra bloco atual.
async function meusPedidos(req, res) { // Define função meusPedidos.
  // Define função executável.
  if (typeof Pedido.listarPorSessao !== "function") // Verifica condição antes de executar.
    // Verifica condição lógica.
    return res.status(501).json({ // Envia resposta em JSON.
      // Envia resposta ao cliente.
      erro: "Histórico individual ainda não integrado ao banco MySQL", // Define valor de erro.
    }); // Encerra estrutura de código.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    return res.json(await Pedido.listarPorSessao(req.usuario.identificador)); // Envia resposta ao cliente.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return erroServidor(res, "buscar histórico", e); // Trata falha encontrada.
  } // Encerra estrutura de código.
} // Encerra bloco atual.
async function criar(req, res) { // Define função criar.
  // Cria registro novo.
  const itens = req.body?.itens; // Extrai dados recebidos.
  if (!Array.isArray(itens) || !itens.length || itens.length > 100) // Verifica condição antes de executar.
    // Verifica condição lógica.
    return res.status(400).json({ erro: "Informe de 1 a 100 itens" }); // Envia resposta ao cliente.
  if ( // Verifica condição antes de executar.
    // Verifica condição lógica.
    !itens.every( // Completa instrução do bloco.
      // Continua instrução em execução.
      ( // Completa instrução do bloco.
        i, // Define função de retorno.
      ) => // Define função de retorno.
        i && // Combina condições da expressão.
        idValido(i.produto_id) && // Combina condições da expressão.
        Number.isInteger(i.quantidade) && // Combina condições da expressão.
        i.quantidade >= 1 && // Combina condições da expressão.
        i.quantidade <= 99, // Continua instrução em execução.
    ) // Encerra estrutura de código.
  ) // Encerra estrutura de código.
    // Encerra estrutura de código.
    return res.status(400).json({ erro: "Itens ou quantidades inválidas" }); // Retorna resultado calculado.
  const pagamento = req.body.pagamento; // Extrai dados recebidos.
  if (!PAGAMENTOS.includes(pagamento)) // Verifica condição antes de executar.
    // Verifica condição lógica.
    return res.status(400).json({ erro: "Forma de pagamento inválida" }); // Envia resposta ao cliente.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const detalhes = []; // Declara variável local.
    for (const item of itens) { // Percorre elementos da coleção.
      // Percorre valores repetidos.
      const produto = await Produto.buscarPorId(Number(item.produto_id)); // Aguarda resultado assíncrono.
      if (!produto || !produto.disponivel) // Verifica condição antes de executar.
        // Verifica condição lógica.
        return res // Retorna resultado da operação.
          .status(409) // Define status HTTP.
          .json({ erro: `Produto ${item.produto_id} indisponível` }); // Processa dados em JSON.
      const preco = Number(produto.preco); // Declara variável local.
      if (!Number.isFinite(preco) || preco < 0) // Verifica condição antes de executar.
        // Verifica condição lógica.
        return res.status(409).json({ erro: "Preço do catálogo inválido" }); // Envia resposta ao cliente.
      detalhes.push({ // Completa instrução do bloco.
        // Adiciona elemento listado.
        produto_id: produto.id, // Define valor de produto_id.
        nome: produto.nome, // Define valor de nome.
        categoria: produto.categoria, // Define valor de categoria.
        quantidade: item.quantidade, // Define valor de quantidade.
        preco_unitario: preco, // Define valor de preco_unitario.
      }); // Encerra estrutura de código.
    } // Encerra bloco atual.
    const dados = { // Inicializa variável dados.
      // Declara variável local.
      usuario_id: req.usuario.id || null, // Define valor de usuario_id.
      cliente: req.usuario.nome, // Define valor de cliente.
      mesa: req.usuario.mesa || "Balcão", // Define valor de mesa.
      clienteSessao: req.usuario.identificador, // Define valor de clienteSessao.
      status: "Recebido", // Define propriedade interna.
      pagamento, // Continua instrução em execução.
      // Define valor de observacoes.
      observacoes: // Define propriedade observacoes.
        typeof req.body.observacoes === "string" // Continua instrução em execução.
          ? req.body.observacoes.slice(0, 500) // Seleciona elemento valor.
          : "", // Seleciona elemento valor.
      itens: detalhes, // Acumula valores processados.
      total: Number( // Define propriedade total.
        // Define valor de total.
        detalhes // Continua instrução em execução.
          .reduce((n, i) => n + i.quantidade * i.preco_unitario, 0) // Acumula valores.
          .toFixed(2), // Encadeia método toFixed.
      ), // Encerra estrutura de código.
    }; // Encerra estrutura de código.
    if (dados.total > 9999999999.99) return res.status(400).json({ erro: "Total do pedido excede o limite permitido." }); // Envia resposta em JSON.
    const id = await Pedido.criar(dados); // Aguarda resultado assíncrono.
    return res.status(201).json({ // Envia resposta em JSON.
      // Retorna resultado calculado.
      id, // Continua instrução em execução.
      mensagem: "Pedido criado com sucesso", // Define valor de mensagem.
      total: dados.total, // Define valor de total.
      pagamento, // Continua instrução em execução.
      ...(pagamento === "pix" ? { pix: PIX } : {}), // Expande dados.
    }); // Encerra estrutura de código.
  } catch (e) { // Trata falha da operação.
    // Trata falha encontrada.
    return erroServidor(res, "criar pedido", e); // Retorna resultado da operação.
  } // Encerra estrutura de código.
} // Encerra bloco atual.
async function atualizarStatus(req, res) { // Define função atualizarStatus.
  // Atualiza informações existentes.
  if (!idValido(req.params.id)) // Verifica condição antes de executar.
    // Verifica condição lógica.
    return res.status(400).json({ erro: "ID inválido" }); // Envia resposta ao cliente.
  if (!STATUS.includes(req.body?.status)) // Verifica condição antes de executar.
    // Verifica condição lógica.
    return res // Retorna resultado da operação.
      .status(400) // Define status HTTP.
      .json({ erro: "Status inválido", permitidos: STATUS }); // Processa dados em JSON.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const atualizado = await Pedido.atualizarStatus( // Inicializa variável atualizado.
      // Aguarda conclusão da operação.
      Number(req.params.id), // Continua instrução em execução.
      req.body.status, // Continua instrução em execução.
    ); // Encerra estrutura de código.
    return atualizado // Retorna resultado da operação.
      ? res.json({ mensagem: "Status atualizado" }) // Processa dados em JSON.
      : res.status(404).json({ erro: "Pedido não encontrado" }); // Processa dados em JSON.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return erroServidor(res, "atualizar status", e); // Trata falha encontrada.
  } // Encerra estrutura de código.
} // Encerra bloco atual.
async function excluir(req, res) { // Define função excluir.
  // Exclui registro selecionado.
  if (!idValido(req.params.id)) // Verifica condição antes de executar.
    // Verifica condição lógica.
    return res.status(400).json({ erro: "ID inválido" }); // Envia resposta ao cliente.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const excluido = await Pedido.excluir(Number(req.params.id)); // Aguarda conclusão da operação.
    return excluido // Retorna resultado da operação.
      ? res.json({ mensagem: "Pedido excluído" }) // Processa dados em JSON.
      : res.status(404).json({ erro: "Pedido não encontrado" }); // Processa dados em JSON.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    return erroServidor(res, "excluir pedido", e); // Trata falha encontrada.
  } // Encerra estrutura de código.
} // Encerra bloco atual.
module.exports = { // Exporta funcionalidades do módulo.
  // Exporta funcionalidades disponíveis.
  listar, // Continua instrução em execução.
  buscar, // Continua instrução em execução.
  criar, // Continua instrução em execução.
  atualizarStatus, // Continua instrução em execução.
  excluir, // Continua instrução em execução.
  meusPedidos, // Continua instrução em execução.
}; // Encerra estrutura de código.
