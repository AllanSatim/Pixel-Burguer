"use strict";

// Cria os handlers do cardápio recebendo o Model como dependência.
// Isso permite trocar o Model em memória pelo Model MySQL sem reescrever
// as regras HTTP deste controller.
function criarCardapioController(Produto) {
  function idValido(id) {
    return /^[1-9]\d*$/.test(String(id)) && Number.isSafeInteger(Number(id));
  }

  function validarProduto(dados) {
    return (
      dados &&
      typeof dados.nome === "string" &&
      dados.nome.trim() !== "" &&
      dados.preco !== null &&
      dados.preco !== undefined &&
      dados.preco !== "" &&
      Number.isFinite(Number(dados.preco)) &&
      Number(dados.preco) >= 0 &&
      typeof dados.disponivel === "boolean"
    );
  }

  // GET /api/cardapio: consulta a lista no Model e responde em JSON.
  async function listar(req, res) {
    try {
      const produtos = await Produto.listar();
      return res.status(200).json(produtos);
    } catch (erro) {
      console.error("Erro ao listar o cardápio:", erro);
      return res.status(500).json({ erro: "Erro ao listar o cardápio" });
    }
  }

  // GET /api/cardapio/:id: valida o ID antes de consultar o Model.
  async function buscar(req, res) {
    if (!idValido(req.params.id)) {
      return res.status(400).json({ erro: "ID inválido" });
    }

    try {
      const produto = await Produto.buscarPorId(Number(req.params.id));
      if (!produto) {
        return res.status(404).json({ erro: "Produto não encontrado" });
      }
      return res.status(200).json(produto);
    } catch (erro) {
      console.error("Erro ao buscar produto do cardápio:", erro);
      return res.status(500).json({ erro: "Erro ao buscar produto" });
    }
  }

  // POST /api/cardapio: valida e normaliza os campos antes de salvar.
  async function criar(req, res) {
    if (!validarProduto(req.body)) {
      return res.status(400).json({ erro: "Dados inválidos" });
    }

    try {
      const dados = {
        nome: req.body.nome.trim(),
        preco: Number(req.body.preco),
        disponivel: req.body.disponivel,
      };
      const id = await Produto.criar(dados);
      return res.status(201).json({ id, mensagem: "Produto cadastrado" });
    } catch (erro) {
      console.error("Erro ao cadastrar produto no cardápio:", erro);
      return res.status(500).json({ erro: "Erro ao cadastrar produto" });
    }
  }

  // PUT /api/cardapio/:id: atualiza o produto completo.
  async function atualizar(req, res) {
    if (!idValido(req.params.id) || !validarProduto(req.body)) {
      return res.status(400).json({ erro: "ID ou dados inválidos" });
    }

    try {
      const dados = {
        nome: req.body.nome.trim(),
        preco: Number(req.body.preco),
        disponivel: req.body.disponivel,
      };
      const alterados = await Produto.atualizar(Number(req.params.id), dados);
      if (!alterados) {
        return res.status(404).json({ erro: "Produto não encontrado" });
      }
      return res.status(200).json({ mensagem: "Produto atualizado" });
    } catch (erro) {
      console.error("Erro ao atualizar produto do cardápio:", erro);
      return res.status(500).json({ erro: "Erro ao atualizar produto" });
    }
  }

  // DELETE /api/cardapio/:id: pede ao Model para excluir o registro.
  async function excluir(req, res) {
    if (!idValido(req.params.id)) {
      return res.status(400).json({ erro: "ID inválido" });
    }

    try {
      const removidos = await Produto.excluir(Number(req.params.id));
      if (!removidos) {
        return res.status(404).json({ erro: "Produto não encontrado" });
      }
      return res.status(204).send();
    } catch (erro) {
      console.error("Erro ao excluir produto do cardápio:", erro);
      return res.status(500).json({ erro: "Erro ao excluir produto" });
    }
  }

  return { listar, buscar, criar, atualizar, excluir };
}

module.exports = { criarCardapioController };
