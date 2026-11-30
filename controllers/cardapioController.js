"use strict"; // Ativa modo estrito.

function criarCardapioController(Produto) {
  // Define criarCardapioController.
  function idValido(id) {
    // Define idValido.
    return (
      /^[1-9]\d*$/.test(String(id)) && // Retorna resultado.
      Number.isSafeInteger(Number(id))
    ); // Continua instrução.
  } // Fecha estrutura.

  function validarProduto(dados, parcial = false) {
    // Define validarProduto.
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
      // Verifica condição.
      return false; // Retorna resultado.
    } // Fecha estrutura.

    if (!parcial || dados.nome !== undefined) {
      // Verifica condição.
      if (
        // Verifica condição.
        typeof dados.nome !== "string" || // Combina condições.
        dados.nome.trim() === "" || // Combina condições.
        dados.nome.trim().length > 100 // Continua instrução.
      )
        return false; // Continua instrução.
    } // Fecha estrutura.

    if (!parcial || dados.preco !== undefined) {
      // Verifica condição.
      if (
        // Verifica condição.
        dados.preco === null || // Atualiza valor.
        dados.preco === undefined || // Atualiza valor.
        dados.preco === "" || // Atualiza valor.
        !Number.isFinite(Number(dados.preco)) || // Combina condições.
        Number(dados.preco) < 0 // Continua instrução.
      )
        return false; // Continua instrução.
    } // Fecha estrutura.

    if (!parcial || dados.categoria_id !== undefined) {
      // Verifica condição.
      if (
        // Verifica condição.
        !Number.isInteger(Number(dados.categoria_id)) || // Combina condições.
        Number(dados.categoria_id) <= 0 // Continua instrução.
      )
        return false; // Continua instrução.
    } // Fecha estrutura.

    if (
      // Verifica condição.
      dados.descricao !== undefined && // Combina condições.
      typeof dados.descricao !== "string" // Continua instrução.
    )
      return false; // Continua instrução.

    if (
      // Verifica condição.
      dados.imagem !== undefined && // Combina condições.
      typeof dados.imagem !== "string" // Continua instrução.
    )
      return false; // Continua instrução.

    if (
      // Verifica condição.
      dados.disponivel !== undefined && // Combina condições.
      typeof dados.disponivel !== "boolean" // Continua instrução.
    )
      return false; // Continua instrução.

    return true; // Retorna resultado.
  } // Fecha estrutura.

  function prepararDados(dados) {
    // Define prepararDados.
    return {
      // Retorna resultado.
      nome: dados.nome.trim(), // Define nome.
      descricao: dados.descricao ?? null, // Define descricao.
      preco: Number(dados.preco), // Define preco.
      categoria_id: Number(dados.categoria_id), // Define categoria_id.
      imagem: dados.imagem ?? null, // Define imagem.
      disponivel: dados.disponivel ?? true, // Define disponivel.
    }; // Fecha estrutura.
  } // Fecha estrutura.

  async function listar(req, res) {
    // Define listar.
    try {
      // Tenta operação.
      const produtos = await Produto.listar(); // Aguarda operação.
      return res.status(200).json(produtos); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao listar o cardápio:", erro?.code || erro?.name); // Registra diagnóstico.
      return res.status(500).json({
        // Envia resposta.
        erro: "Erro ao listar o cardápio", // Define erro.
      }); // Fecha estrutura.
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
        return res.status(404).json({
          // Envia resposta.
          erro: "Produto não encontrado", // Define erro.
        }); // Fecha estrutura.
      } // Fecha estrutura.

      return res.status(200).json(produto); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao buscar produto:", erro?.code || erro?.name); // Registra diagnóstico.
      return res.status(500).json({
        // Envia resposta.
        erro: "Erro ao buscar produto", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.
  } // Fecha estrutura.

  async function criar(req, res) {
    // Define criar.
    if (!validarProduto(req.body)) {
      // Verifica condição.
      return res.status(400).json({
        // Envia resposta.
        erro: "Dados inválidos", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      const dados = prepararDados(req.body); // Define dados.
      const id = await Produto.criar(dados); // Aguarda operação.

      return res.status(201).json({
        // Envia resposta.
        id, // Continua instrução.
        mensagem: "Produto cadastrado", // Define mensagem.
      }); // Fecha estrutura.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao cadastrar produto:", erro?.code || erro?.name); // Registra diagnóstico.
      return res.status(500).json({
        // Envia resposta.
        erro: "Erro ao cadastrar produto", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.
  } // Fecha estrutura.

  async function atualizar(req, res) {
    // Define atualizar.
    if (!idValido(req.params.id) || !validarProduto(req.body, true)) {
      // Verifica condição.
      return res.status(400).json({
        // Envia resposta.
        erro: "ID ou dados inválidos", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      const id = Number(req.params.id); // Define id.
      const atual = await Produto.buscarPorId(id); // Aguarda operação.

      if (!atual) {
        // Verifica condição.
        return res.status(404).json({
          // Envia resposta.
          erro: "Produto não encontrado", // Define erro.
        }); // Fecha estrutura.
      } // Fecha estrutura.

      const dados = prepararDados({
        // Define dados.
        nome: req.body.nome ?? atual.nome, // Define nome.
        descricao: req.body.descricao ?? atual.descricao, // Define descricao.
        preco: req.body.preco ?? atual.preco, // Define preco.
        categoria_id: req.body.categoria_id ?? atual.categoria_id, // Define categoria_id.
        imagem: req.body.imagem ?? atual.imagem, // Define imagem.
        disponivel: req.body.disponivel ?? atual.disponivel, // Define disponivel.
      }); // Fecha estrutura.

      const alterados = await Produto.atualizar(id, dados); // Aguarda operação.

      if (!alterados) {
        // Verifica condição.
        return res.status(200).json({
          // Envia resposta.
          mensagem: "Nenhuma alteração necessária", // Define mensagem.
        }); // Fecha estrutura.
      } // Fecha estrutura.

      return res.status(200).json({
        // Envia resposta.
        mensagem: "Produto atualizado", // Define mensagem.
      }); // Fecha estrutura.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao atualizar produto:", erro?.code || erro?.name); // Registra diagnóstico.
      return res.status(500).json({
        // Envia resposta.
        erro: "Erro ao atualizar produto", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.
  } // Fecha estrutura.

  async function excluir(req, res) {
    // Define excluir.
    if (!idValido(req.params.id)) {
      // Verifica condição.
      return res.status(400).json({
        // Envia resposta.
        erro: "ID inválido", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      const removidos = await Produto.excluir(Number(req.params.id)); // Aguarda operação.

      if (!removidos) {
        // Verifica condição.
        return res.status(404).json({
          // Envia resposta.
          erro: "Produto não encontrado", // Define erro.
        }); // Fecha estrutura.
      } // Fecha estrutura.

      return res.status(204).send(); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao excluir produto:", erro?.code || erro?.name); // Registra diagnóstico.
      return res.status(500).json({
        // Envia resposta.
        erro: "Erro ao excluir produto", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.
  } // Fecha estrutura.

  return {
    // Retorna resultado.
    listar, // Continua instrução.
    buscar, // Continua instrução.
    criar, // Continua instrução.
    atualizar, // Continua instrução.
    excluir, // Continua instrução.
  }; // Fecha estrutura.
} // Fecha estrutura.

module.exports = { criarCardapioController }; // Exporta módulo.
