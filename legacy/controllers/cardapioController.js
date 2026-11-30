"use strict"; // Ativa modo estrito.

function criarCardapioController(Produto) {
  // Define criarCardapioController.
  function idValido(id) {
    // Define idValido.
    return /^[1-9]\d*$/.test(String(id)) && Number.isSafeInteger(Number(id)); // Retorna resultado.
  } // Fecha estrutura.

  function validarProduto(dados) {
    // Define validarProduto.
    return (
      // Retorna resultado.
      dados && // Combina condições.
      typeof dados.nome === "string" && // Combina condições.
      dados.nome.trim() !== "" && // Combina condições.
      dados.preco !== null && // Combina condições.
      dados.preco !== undefined && // Combina condições.
      dados.preco !== "" && // Combina condições.
      Number.isFinite(Number(dados.preco)) && // Combina condições.
      Number(dados.preco) >= 0 && // Combina condições.
      typeof dados.disponivel === "boolean" // Continua instrução.
    ); // Fecha estrutura.
  } // Fecha estrutura.

  async function listar(req, res) {
    // Define listar.
    try {
      // Tenta operação.
      const produtos = await Produto.listar(); // Aguarda operação.
      return res.status(200).json(produtos); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao listar o cardápio:", erro); // Registra diagnóstico.
      return res.status(500).json({ erro: "Erro ao listar o cardápio" }); // Envia resposta.
    } // Fecha estrutura.
  } // Fecha estrutura.

  async function buscar(req, res) {
    // Define buscar.
    if (!idValido(req.params.id)) {
      // Verifica condição.
      return res.status(400).json({ erro: "ID inválido" }); // Envia resposta.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      const produto = await Produto.buscarPorId(Number(req.params.id)); // Aguarda operação.
      if (!produto) {
        // Verifica condição.
        return res.status(404).json({ erro: "Produto não encontrado" }); // Envia resposta.
      } // Fecha estrutura.
      return res.status(200).json(produto); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao buscar produto do cardápio:", erro); // Registra diagnóstico.
      return res.status(500).json({ erro: "Erro ao buscar produto" }); // Envia resposta.
    } // Fecha estrutura.
  } // Fecha estrutura.

  async function criar(req, res) {
    // Define criar.
    if (!validarProduto(req.body)) {
      // Verifica condição.
      return res.status(400).json({ erro: "Dados inválidos" }); // Envia resposta.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      const dados = {
        // Define dados.
        nome: req.body.nome.trim(), // Define nome.
        preco: Number(req.body.preco), // Define preco.
        disponivel: req.body.disponivel, // Define disponivel.
      }; // Fecha estrutura.
      const id = await Produto.criar(dados); // Aguarda operação.
      return res.status(201).json({ id, mensagem: "Produto cadastrado" }); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao cadastrar produto no cardápio:", erro); // Registra diagnóstico.
      return res.status(500).json({ erro: "Erro ao cadastrar produto" }); // Envia resposta.
    } // Fecha estrutura.
  } // Fecha estrutura.

  async function atualizar(req, res) {
    // Define atualizar.
    if (!idValido(req.params.id) || !validarProduto(req.body)) {
      // Verifica condição.
      return res.status(400).json({ erro: "ID ou dados inválidos" }); // Envia resposta.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      const dados = {
        // Define dados.
        nome: req.body.nome.trim(), // Define nome.
        preco: Number(req.body.preco), // Define preco.
        disponivel: req.body.disponivel, // Define disponivel.
      }; // Fecha estrutura.
      const alterados = await Produto.atualizar(Number(req.params.id), dados); // Aguarda operação.
      if (!alterados) {
        // Verifica condição.
        return res.status(404).json({ erro: "Produto não encontrado" }); // Envia resposta.
      } // Fecha estrutura.
      return res.status(200).json({ mensagem: "Produto atualizado" }); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao atualizar produto do cardápio:", erro); // Registra diagnóstico.
      return res.status(500).json({ erro: "Erro ao atualizar produto" }); // Envia resposta.
    } // Fecha estrutura.
  } // Fecha estrutura.

  async function excluir(req, res) {
    // Define excluir.
    if (!idValido(req.params.id)) {
      // Verifica condição.
      return res.status(400).json({ erro: "ID inválido" }); // Envia resposta.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      const removidos = await Produto.excluir(Number(req.params.id)); // Aguarda operação.
      if (!removidos) {
        // Verifica condição.
        return res.status(404).json({ erro: "Produto não encontrado" }); // Envia resposta.
      } // Fecha estrutura.
      return res.status(204).send(); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao excluir produto do cardápio:", erro); // Registra diagnóstico.
      return res.status(500).json({ erro: "Erro ao excluir produto" }); // Envia resposta.
    } // Fecha estrutura.
  } // Fecha estrutura.

  return { listar, buscar, criar, atualizar, excluir }; // Retorna resultado.
} // Fecha estrutura.

module.exports = { criarCardapioController }; // Exporta módulo.
