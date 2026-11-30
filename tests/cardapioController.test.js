"use strict"; // Ativa modo estrito.

const test = require("node:test"); // Importa dependência.
const assert = require("node:assert/strict"); // Importa dependência.

const {
  // Extrai valores.
  criarCardapioController, // Continua instrução.
} = require("../controllers/cardapioController"); // Continua instrução.

function criarRespostaFalsa() {
  // Define criarRespostaFalsa.
  return {
    // Retorna resultado.
    statusCode: null, // Define statusCode.
    body: undefined, // Define body.
    sent: false, // Define sent.
    status(codigo) {
      // Define método.
      this.statusCode = codigo; // Atualiza valor.
      return this; // Retorna resultado.
    }, // Fecha estrutura.
    json(dados) {
      // Define método.
      this.body = dados; // Atualiza valor.
      return this; // Retorna resultado.
    }, // Fecha estrutura.
    send() {
      // Define método.
      this.sent = true; // Atualiza valor.
      return this; // Retorna resultado.
    }, // Fecha estrutura.
  }; // Fecha estrutura.
} // Fecha estrutura.

test("listar devolve os produtos com status 200", async () => {
  // Define teste.
  const produtos = [
    // Define produtos.
    { id: 1, nome: "Pixel Smash", preco: 29.9, disponivel: true }, // Continua instrução.
  ]; // Fecha estrutura.

  const controller = criarCardapioController({
    // Define controller.
    listar: async () => produtos, // Define listar.
  }); // Fecha estrutura.

  const res = criarRespostaFalsa(); // Define res.

  await controller.listar({}, res); // Aguarda operação.

  assert.equal(res.statusCode, 200); // Confere resultado.
  assert.deepEqual(res.body, produtos); // Confere resultado.
}); // Fecha estrutura.

test("buscar rejeita ID inválido antes de consultar o Model", async () => {
  // Define teste.
  let consultouModel = false; // Define consultouModel.

  const controller = criarCardapioController({
    // Define controller.
    buscarPorId: async () => {
      // Define buscarPorId.
      consultouModel = true; // Atualiza valor.
      return null; // Retorna resultado.
    }, // Fecha estrutura.
  }); // Fecha estrutura.

  const res = criarRespostaFalsa(); // Define res.

  await controller.buscar({ params: { id: "abc" } }, res); // Aguarda operação.

  assert.equal(res.statusCode, 400); // Confere resultado.
  assert.equal(consultouModel, false); // Confere resultado.
}); // Fecha estrutura.

test("buscar responde 404 quando o produto não existe", async () => {
  // Define teste.
  const controller = criarCardapioController({
    // Define controller.
    buscarPorId: async () => null, // Define buscarPorId.
  }); // Fecha estrutura.

  const res = criarRespostaFalsa(); // Define res.

  await controller.buscar({ params: { id: "99" } }, res); // Aguarda operação.

  assert.equal(res.statusCode, 404); // Confere resultado.
  assert.deepEqual(res.body, {
    // Confere resultado.
    erro: "Produto não encontrado", // Define erro.
  }); // Fecha estrutura.
}); // Fecha estrutura.

test("criar rejeita preço negativo sem chamar o Model", async () => {
  // Define teste.
  let tentouCriar = false; // Define tentouCriar.

  const controller = criarCardapioController({
    // Define controller.
    criar: async () => {
      // Define criar.
      tentouCriar = true; // Atualiza valor.
      return 1; // Retorna resultado.
    }, // Fecha estrutura.
  }); // Fecha estrutura.

  const res = criarRespostaFalsa(); // Define res.

  await controller.criar(
    // Aguarda operação.
    {
      // Continua instrução.
      body: {
        // Define body.
        nome: "Produto inválido", // Define nome.
        preco: -1, // Define preco.
        categoria_id: 1, // Define categoria_id.
        disponivel: true, // Define disponivel.
      }, // Fecha estrutura.
    }, // Fecha estrutura.
    res, // Continua instrução.
  ); // Fecha estrutura.

  assert.equal(res.statusCode, 400); // Confere resultado.
  assert.equal(tentouCriar, false); // Confere resultado.
}); // Fecha estrutura.

test("criar normaliza os dados e responde 201", async () => {
  // Define teste.
  let dadosRecebidos; // Define dadosRecebidos.

  const controller = criarCardapioController({
    // Define controller.
    criar: async (dados) => {
      // Define criar.
      dadosRecebidos = dados; // Atualiza valor.
      return 7; // Retorna resultado.
    }, // Fecha estrutura.
  }); // Fecha estrutura.

  const res = criarRespostaFalsa(); // Define res.

  await controller.criar(
    // Aguarda operação.
    {
      // Continua instrução.
      body: {
        // Define body.
        nome: "  Pixel Smash  ", // Define nome.
        preco: "29.90", // Define preco.
        categoria_id: "1", // Define categoria_id.
        disponivel: true, // Define disponivel.
      }, // Fecha estrutura.
    }, // Fecha estrutura.
    res, // Continua instrução.
  ); // Fecha estrutura.

  assert.equal(res.statusCode, 201); // Confere resultado.

  assert.deepEqual(dadosRecebidos, {
    // Confere resultado.
    nome: "Pixel Smash", // Define nome.
    descricao: null, // Define descricao.
    preco: 29.9, // Define preco.
    categoria_id: 1, // Define categoria_id.
    imagem: null, // Define imagem.
    disponivel: true, // Define disponivel.
  }); // Fecha estrutura.

  assert.deepEqual(res.body, {
    // Confere resultado.
    id: 7, // Define id.
    mensagem: "Produto cadastrado", // Define mensagem.
  }); // Fecha estrutura.
}); // Fecha estrutura.

test("atualizar permite alterar somente a disponibilidade", async () => {
  // Define teste.
  let dadosRecebidos; // Define dadosRecebidos.
  let idRecebido; // Define idRecebido.

  const produtoAtual = {
    // Define produtoAtual.
    id: 1, // Define id.
    nome: "Pixel Smash", // Define nome.
    descricao: "Hambúrguer especial", // Define descricao.
    preco: 29.9, // Define preco.
    categoria_id: 1, // Define categoria_id.
    imagem: "pixel-smash.jpg", // Define imagem.
    disponivel: true, // Define disponivel.
  }; // Fecha estrutura.

  const controller = criarCardapioController({
    // Define controller.
    buscarPorId: async () => produtoAtual, // Define buscarPorId.
    atualizar: async (id, dados) => {
      // Define atualizar.
      idRecebido = id; // Atualiza valor.
      dadosRecebidos = dados; // Atualiza valor.
      return 1; // Retorna resultado.
    }, // Fecha estrutura.
  }); // Fecha estrutura.

  const res = criarRespostaFalsa(); // Define res.

  await controller.atualizar(
    // Aguarda operação.
    {
      // Continua instrução.
      params: { id: "1" }, // Define params.
      body: { disponivel: false }, // Define body.
    }, // Fecha estrutura.
    res, // Continua instrução.
  ); // Fecha estrutura.

  assert.equal(res.statusCode, 200); // Confere resultado.
  assert.equal(idRecebido, 1); // Confere resultado.
  assert.equal(dadosRecebidos.nome, "Pixel Smash"); // Confere resultado.
  assert.equal(dadosRecebidos.categoria_id, 1); // Confere resultado.
  assert.equal(dadosRecebidos.preco, 29.9); // Confere resultado.
  assert.equal(dadosRecebidos.disponivel, false); // Confere resultado.
}); // Fecha estrutura.

test("atualizar e excluir respondem 404 quando o produto não existe", async () => {
  // Define teste.
  const controller = criarCardapioController({
    // Define controller.
    buscarPorId: async () => null, // Define buscarPorId.
    excluir: async () => false, // Define excluir.
  }); // Fecha estrutura.

  const respostaAtualizar = criarRespostaFalsa(); // Define respostaAtualizar.
  const respostaExcluir = criarRespostaFalsa(); // Define respostaExcluir.

  await controller.atualizar(
    // Aguarda operação.
    {
      // Continua instrução.
      params: { id: "42" }, // Define params.
      body: { disponivel: false }, // Define body.
    }, // Fecha estrutura.
    respostaAtualizar, // Continua instrução.
  ); // Fecha estrutura.

  await controller.excluir(
    // Aguarda operação.
    { params: { id: "42" } }, // Continua instrução.
    respostaExcluir, // Continua instrução.
  ); // Fecha estrutura.

  assert.equal(respostaAtualizar.statusCode, 404); // Confere resultado.
  assert.equal(respostaExcluir.statusCode, 404); // Confere resultado.
}); // Fecha estrutura.
