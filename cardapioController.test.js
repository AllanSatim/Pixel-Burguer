"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  criarCardapioController,
} = require("../controllers/cardapioController");

function criarRespostaFalsa() {
  return {
    statusCode: null,
    body: undefined,
    sent: false,
    status(codigo) {
      this.statusCode = codigo;
      return this;
    },
    json(dados) {
      this.body = dados;
      return this;
    },
    send() {
      this.sent = true;
      return this;
    },
  };
}

test("listar devolve os produtos com status 200", async () => {
  const produtos = [
    { id: 1, nome: "Pixel Smash", preco: 29.9, disponivel: true },
  ];
  const controller = criarCardapioController({
    listar: async () => produtos,
  });
  const res = criarRespostaFalsa();

  await controller.listar({}, res);

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, produtos);
});

test("buscar rejeita ID inválido antes de consultar o Model", async () => {
  let consultouModel = false;
  const controller = criarCardapioController({
    buscarPorId: async () => {
      consultouModel = true;
      return null;
    },
  });
  const res = criarRespostaFalsa();

  await controller.buscar({ params: { id: "abc" } }, res);

  assert.equal(res.statusCode, 400);
  assert.equal(consultouModel, false);
});

test("buscar responde 404 quando o Model não encontra o produto", async () => {
  const controller = criarCardapioController({ buscarPorId: async () => null });
  const res = criarRespostaFalsa();

  await controller.buscar({ params: { id: "99" } }, res);

  assert.equal(res.statusCode, 404);
  assert.deepEqual(res.body, { erro: "Produto não encontrado" });
});

test("criar rejeita preço negativo sem chamar o Model", async () => {
  let tentouCriar = false;
  const controller = criarCardapioController({
    criar: async () => {
      tentouCriar = true;
      return 1;
    },
  });
  const res = criarRespostaFalsa();

  await controller.criar(
    { body: { nome: "Produto inválido", preco: -1, disponivel: true } },
    res,
  );

  assert.equal(res.statusCode, 400);
  assert.equal(tentouCriar, false);
});

test("criar normaliza os dados, salva e responde 201", async () => {
  let dadosRecebidos;
  const controller = criarCardapioController({
    criar: async (dados) => {
      dadosRecebidos = dados;
      return 7;
    },
  });
  const res = criarRespostaFalsa();

  await controller.criar(
    { body: { nome: "  Pixel Smash  ", preco: "29.90", disponivel: true } },
    res,
  );

  assert.equal(res.statusCode, 201);
  assert.deepEqual(dadosRecebidos, {
    nome: "Pixel Smash",
    preco: 29.9,
    disponivel: true,
  });
  assert.deepEqual(res.body, { id: 7, mensagem: "Produto cadastrado" });
});

test("atualizar e excluir respondem 404 quando o produto não existe", async () => {
  const controller = criarCardapioController({
    atualizar: async () => false,
    excluir: async () => false,
  });
  const dados = { nome: "Pixel Smash", preco: 29.9, disponivel: true };
  const respostaAtualizar = criarRespostaFalsa();
  const respostaExcluir = criarRespostaFalsa();

  await controller.atualizar(
    { params: { id: "42" }, body: dados },
    respostaAtualizar,
  );
  await controller.excluir({ params: { id: "42" } }, respostaExcluir);

  assert.equal(respostaAtualizar.statusCode, 404);
  assert.equal(respostaExcluir.statusCode, 404);
});
