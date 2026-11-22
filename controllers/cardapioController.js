// Ativa modo estrito.
"use strict";

// Cria registro novo.
function criarCardapioController(Produto) {
  // Valida dados recebidos.
  function idValido(id) {
    // Retorna resultado calculado.
    return /^[1-9]\d*$/.test(String(id)) && Number.isSafeInteger(Number(id));
    // Encerra bloco atual.
  }

  // Valida dados recebidos.
  function validarProduto(dados) {
    // Retorna resultado calculado.
    return (
      // Executa instrução definida.
      dados &&
      // Executa instrução definida.
      typeof dados.nome === "string" &&
      // Executa instrução definida.
      dados.nome.trim() !== "" &&
      // Executa instrução definida.
      dados.preco !== null &&
      // Executa instrução definida.
      dados.preco !== undefined &&
      // Executa instrução definida.
      dados.preco !== "" &&
      // Executa instrução definida.
      Number.isFinite(Number(dados.preco)) &&
      // Executa instrução definida.
      Number(dados.preco) >= 0 &&
      // Executa instrução definida.
      typeof dados.disponivel === "boolean"
      // Finaliza estrutura atual.
    );
    // Encerra bloco atual.
  }

  // Lista registros existentes.
  async function listar(req, res) {
    // Inicia execução protegida.
    try {
      // Aguarda resultado assíncrono.
      const produtos = await Produto.listar();
      // Retorna resultado calculado.
      return res.status(200).json(produtos);
      // Trata falha encontrada.
    } catch (erro) {
      // Registra falha técnica.
      console.error("Erro ao listar o cardápio:", erro);
      // Retorna resultado calculado.
      return res.status(500).json({ erro: "Erro ao listar o cardápio" });
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }

  // Recupera dados solicitados.
  async function buscar(req, res) {
    // Verifica condição lógica.
    if (!idValido(req.params.id)) {
      // Retorna resultado calculado.
      return res.status(400).json({ erro: "ID inválido" });
      // Encerra bloco atual.
    }

    // Inicia execução protegida.
    try {
      // Extrai dados recebidos.
      const produto = await Produto.buscarPorId(Number(req.params.id));
      // Verifica condição lógica.
      if (!produto) {
        // Retorna resultado calculado.
        return res.status(404).json({ erro: "Produto não encontrado" });
        // Encerra bloco atual.
      }
      // Retorna resultado calculado.
      return res.status(200).json(produto);
      // Trata falha encontrada.
    } catch (erro) {
      // Registra falha técnica.
      console.error("Erro ao buscar produto do cardápio:", erro);
      // Retorna resultado calculado.
      return res.status(500).json({ erro: "Erro ao buscar produto" });
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }

  // Cria registro novo.
  async function criar(req, res) {
    // Verifica condição lógica.
    if (!validarProduto(req.body)) {
      // Retorna resultado calculado.
      return res.status(400).json({ erro: "Dados inválidos" });
      // Encerra bloco atual.
    }

    // Inicia execução protegida.
    try {
      // Declara variável local.
      const dados = {
        // Define propriedade interna.
        nome: req.body.nome.trim(),
        // Define propriedade interna.
        preco: Number(req.body.preco),
        // Define propriedade interna.
        disponivel: req.body.disponivel,
        // Encerra bloco atual.
      };
      // Aguarda resultado assíncrono.
      const id = await Produto.criar(dados);
      // Retorna resultado calculado.
      return res.status(201).json({ id, mensagem: "Produto cadastrado" });
      // Trata falha encontrada.
    } catch (erro) {
      // Registra falha técnica.
      console.error("Erro ao cadastrar produto no cardápio:", erro);
      // Retorna resultado calculado.
      return res.status(500).json({ erro: "Erro ao cadastrar produto" });
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }

  // Atualiza informações existentes.
  async function atualizar(req, res) {
    // Verifica condição lógica.
    if (!idValido(req.params.id) || !validarProduto(req.body)) {
      // Retorna resultado calculado.
      return res.status(400).json({ erro: "ID ou dados inválidos" });
      // Encerra bloco atual.
    }

    // Inicia execução protegida.
    try {
      // Declara variável local.
      const dados = {
        // Define propriedade interna.
        nome: req.body.nome.trim(),
        // Define propriedade interna.
        preco: Number(req.body.preco),
        // Define propriedade interna.
        disponivel: req.body.disponivel,
        // Encerra bloco atual.
      };
      // Extrai dados recebidos.
      const alterados = await Produto.atualizar(Number(req.params.id), dados);
      // Verifica condição lógica.
      if (!alterados) {
        // Retorna resultado calculado.
        return res.status(404).json({ erro: "Produto não encontrado" });
        // Encerra bloco atual.
      }
      // Retorna resultado calculado.
      return res.status(200).json({ mensagem: "Produto atualizado" });
      // Trata falha encontrada.
    } catch (erro) {
      // Registra falha técnica.
      console.error("Erro ao atualizar produto do cardápio:", erro);
      // Retorna resultado calculado.
      return res.status(500).json({ erro: "Erro ao atualizar produto" });
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }

  // Exclui registro selecionado.
  async function excluir(req, res) {
    // Verifica condição lógica.
    if (!idValido(req.params.id)) {
      // Retorna resultado calculado.
      return res.status(400).json({ erro: "ID inválido" });
      // Encerra bloco atual.
    }

    // Inicia execução protegida.
    try {
      // Extrai dados recebidos.
      const removidos = await Produto.excluir(Number(req.params.id));
      // Verifica condição lógica.
      if (!removidos) {
        // Retorna resultado calculado.
        return res.status(404).json({ erro: "Produto não encontrado" });
        // Encerra bloco atual.
      }
      // Retorna resultado calculado.
      return res.status(204).send();
      // Trata falha encontrada.
    } catch (erro) {
      // Registra falha técnica.
      console.error("Erro ao excluir produto do cardápio:", erro);
      // Retorna resultado calculado.
      return res.status(500).json({ erro: "Erro ao excluir produto" });
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }

  // Retorna resultado calculado.
  return { listar, buscar, criar, atualizar, excluir };
  // Encerra bloco atual.
}

// Exporta funcionalidades disponíveis.
module.exports = { criarCardapioController };
