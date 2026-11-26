
"use strict";

function criarCardapioController(Produto) {
  function idValido(id) {
    return /^[1-9]\d*$/.test(String(id)) &&
      Number.isSafeInteger(Number(id));
  }

  function validarProduto(dados) {
    return (
      dados &&
      typeof dados.nome === "string" &&
      dados.nome.trim() !== "" &&
      dados.nome.trim().length <= 100 &&
      dados.preco !== null &&
      dados.preco !== undefined &&
      dados.preco !== "" &&
      Number.isFinite(Number(dados.preco)) &&
      Number(dados.preco) >= 0 &&
      Number.isInteger(Number(dados.categoria_id)) &&
      Number(dados.categoria_id) > 0 &&
      (dados.descricao === undefined ||
        typeof dados.descricao === "string") &&
      (dados.imagem === undefined ||
        typeof dados.imagem === "string")
    );
  }

  function prepararDados(dados) {
    return {
      nome: dados.nome.trim(),
      descricao: dados.descricao || "",
      preco: Number(dados.preco),
      categoria_id: Number(dados.categoria_id),
      imagem: dados.imagem || ""
    };
  }

  async function listar(req, res) {
    try {
      const produtos = await Produto.listar();
      return res.status(200).json(produtos);
    } catch (erro) {
      console.error("Erro ao listar o cardápio:", erro);
      return res.status(500).json({
        erro: "Erro ao listar o cardápio"
      });
    }
  }

  async function buscar(req, res) {
    if (!idValido(req.params.id)) {
      return res.status(400).json({ erro: "ID inválido" });
    }

    try {
      const produto = await Produto.buscarPorId(
        Number(req.params.id)
      );

      if (!produto) {
        return res.status(404).json({
          erro: "Produto não encontrado"
        });
      }

      return res.status(200).json(produto);
    } catch (erro) {
      console.error("Erro ao buscar produto:", erro);
      return res.status(500).json({
        erro: "Erro ao buscar produto"
      });
    }
  }

  async function criar(req, res) {
    if (!validarProduto(req.body)) {
      return res.status(400).json({
        erro: "Dados inválidos"
      });
    }

    try {
      const dados = prepararDados(req.body);
      const id = await Produto.criar(dados);

      return res.status(201).json({
        id,
        mensagem: "Produto cadastrado"
      });
    } catch (erro) {
      console.error("Erro ao cadastrar produto:", erro);
      return res.status(500).json({
        erro: "Erro ao cadastrar produto"
      });
    }
  }

  async function atualizar(req, res) {
    if (
      !idValido(req.params.id) ||
      !validarProduto(req.body)
    ) {
      return res.status(400).json({
        erro: "ID ou dados inválidos"
      });
    }

    try {
      const dados = prepararDados(req.body);

      const alterados = await Produto.atualizar(
        Number(req.params.id),
        dados
      );

      if (!alterados) {
        return res.status(404).json({
          erro: "Produto não encontrado"
        });
      }

      return res.status(200).json({
        mensagem: "Produto atualizado"
      });
    } catch (erro) {
      console.error("Erro ao atualizar produto:", erro);
      return res.status(500).json({
        erro: "Erro ao atualizar produto"
      });
    }
  }

  async function excluir(req, res) {
    if (!idValido(req.params.id)) {
      return res.status(400).json({
        erro: "ID inválido"
      });
    }

    try {
      const removidos = await Produto.excluir(
        Number(req.params.id)
      );

      if (!removidos) {
        return res.status(404).json({
          erro: "Produto não encontrado"
        });
      }

      return res.status(204).send();
    } catch (erro) {
      console.error("Erro ao excluir produto:", erro);
      return res.status(500).json({
        erro: "Erro ao excluir produto"
      });
    }
  }

  return {
    listar,
    buscar,
    criar,
    atualizar,
    excluir
  };
}

module.exports = { criarCardapioController };
