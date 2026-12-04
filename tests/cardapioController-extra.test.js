"use strict"; // Ativa modo estrito.

const test = require("node:test"); // Importa módulo node:test.
const assert = require("node:assert/strict"); // Importa módulo node:assert/strict.

const { // Extrai valores da estrutura.
  criarCardapioController, // Completa instrução do bloco.
} = require("../src/controllers/cardapioController"); // Importa módulo ../src/controllers/cardapioController.

function criarRespostaFalsa() { // Define função criarRespostaFalsa.
  return { // Retorna resultado da operação.
    statusCode: null, // Define propriedade statusCode.
    body: undefined, // Define propriedade body.
    sent: false, // Define propriedade sent.
    status(codigo) { // Completa instrução do bloco.
      this.statusCode = codigo; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    json(dados) { // Completa instrução do bloco.
      this.body = dados; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    send() { // Completa instrução do bloco.
      this.sent = true; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
} // Encerra estrutura de código.

test("listar devolve os produtos com status 200", async () => { // Declara cenário de teste.
  const produtos = [ // Inicializa variável produtos.
    { id: 1, nome: "Pixel Smash", preco: 29.9, disponivel: true }, // Completa instrução do bloco.
  ]; // Encerra estrutura de código.

  const controller = criarCardapioController({ // Inicializa variável controller.
    listar: async () => produtos, // Define propriedade listar.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Inicializa variável res.

  await controller.listar({}, res); // Aguarda conclusão da operação.

  assert.equal(res.statusCode, 200); // Confere resultado do teste.
  assert.deepEqual(res.body, produtos); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("buscar rejeita ID inválido antes de consultar o Model", async () => { // Declara cenário de teste.
  let consultouModel = false; // Inicializa variável consultouModel.

  const controller = criarCardapioController({ // Inicializa variável controller.
    buscarPorId: async () => { // Define propriedade buscarPorId.
      consultouModel = true; // Atribui valor à variável.
      return null; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Inicializa variável res.

  await controller.buscar({ params: { id: "abc" } }, res); // Aguarda conclusão da operação.

  assert.equal(res.statusCode, 400); // Confere resultado do teste.
  assert.equal(consultouModel, false); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("buscar responde 404 quando o produto não existe", async () => { // Declara cenário de teste.
  const controller = criarCardapioController({ // Inicializa variável controller.
    buscarPorId: async () => null, // Define propriedade buscarPorId.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Inicializa variável res.

  await controller.buscar({ params: { id: "99" } }, res); // Aguarda conclusão da operação.

  assert.equal(res.statusCode, 404); // Confere resultado do teste.
  assert.deepEqual(res.body, { // Confere resultado do teste.
    erro: "Produto não encontrado", // Define propriedade erro.
  }); // Encerra estrutura de código.
}); // Encerra estrutura de código.

test("criar rejeita preço negativo sem chamar o Model", async () => { // Declara cenário de teste.
  let tentouCriar = false; // Inicializa variável tentouCriar.

  const controller = criarCardapioController({ // Inicializa variável controller.
    criar: async () => { // Define propriedade criar.
      tentouCriar = true; // Atribui valor à variável.
      return 1; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Inicializa variável res.

  await controller.criar( // Aguarda conclusão da operação.
    { // Completa instrução do bloco.
      body: { // Define propriedade body.
        nome: "Produto inválido", // Define propriedade nome.
        preco: -1, // Define propriedade preco.
        categoria_id: 1, // Define propriedade categoria_id.
        disponivel: true, // Define propriedade disponivel.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    res, // Completa instrução do bloco.
  ); // Encerra estrutura de código.

  assert.equal(res.statusCode, 400); // Confere resultado do teste.
  assert.equal(tentouCriar, false); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("criar normaliza os dados e responde 201", async () => { // Declara cenário de teste.
  let dadosRecebidos; // Inicializa variável dadosRecebidos.

  const controller = criarCardapioController({ // Inicializa variável controller.
    criar: async (dados) => { // Define propriedade criar.
      dadosRecebidos = dados; // Atribui valor à variável.
      return 7; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Inicializa variável res.

  await controller.criar( // Aguarda conclusão da operação.
    { // Completa instrução do bloco.
      body: { // Define propriedade body.
        nome: "  Pixel Smash  ", // Define propriedade nome.
        preco: "29.90", // Define propriedade preco.
        categoria_id: "1", // Define propriedade categoria_id.
        disponivel: true, // Define propriedade disponivel.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    res, // Completa instrução do bloco.
  ); // Encerra estrutura de código.

  assert.equal(res.statusCode, 201); // Confere resultado do teste.

  assert.deepEqual(dadosRecebidos, { // Confere resultado do teste.
    nome: "Pixel Smash", // Define propriedade nome.
    descricao: null, // Define propriedade descricao.
    preco: 29.9, // Define propriedade preco.
    categoria_id: 1, // Define propriedade categoria_id.
    imagem: null, // Define propriedade imagem.
    disponivel: true, // Define propriedade disponivel.
  }); // Encerra estrutura de código.

  assert.deepEqual(res.body, { // Confere resultado do teste.
    id: 7, // Define propriedade id.
    mensagem: "Produto cadastrado", // Define propriedade mensagem.
  }); // Encerra estrutura de código.
}); // Encerra estrutura de código.

test("atualizar permite alterar somente a disponibilidade", async () => { // Declara cenário de teste.
  let dadosRecebidos; // Inicializa variável dadosRecebidos.
  let idRecebido; // Inicializa variável idRecebido.

  const produtoAtual = { // Inicializa variável produtoAtual.
    id: 1, // Define propriedade id.
    nome: "Pixel Smash", // Define propriedade nome.
    descricao: "Hambúrguer especial", // Define propriedade descricao.
    preco: 29.9, // Define propriedade preco.
    categoria_id: 1, // Define propriedade categoria_id.
    imagem: "pixel-smash.jpg", // Define propriedade imagem.
    disponivel: true, // Define propriedade disponivel.
  }; // Encerra estrutura de código.

  const controller = criarCardapioController({ // Inicializa variável controller.
    buscarPorId: async () => produtoAtual, // Define propriedade buscarPorId.
    atualizar: async (id, dados) => { // Define propriedade atualizar.
      idRecebido = id; // Atribui valor à variável.
      dadosRecebidos = dados; // Atribui valor à variável.
      return 1; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Inicializa variável res.

  await controller.atualizar( // Aguarda conclusão da operação.
    { // Completa instrução do bloco.
      params: { id: "1" }, // Define propriedade params.
      body: { disponivel: false }, // Define propriedade body.
    }, // Encerra estrutura de código.
    res, // Completa instrução do bloco.
  ); // Encerra estrutura de código.

  assert.equal(res.statusCode, 200); // Confere resultado do teste.
  assert.equal(idRecebido, 1); // Confere resultado do teste.
  assert.equal(dadosRecebidos.nome, "Pixel Smash"); // Confere resultado do teste.
  assert.equal(dadosRecebidos.categoria_id, 1); // Confere resultado do teste.
  assert.equal(dadosRecebidos.preco, 29.9); // Confere resultado do teste.
  assert.equal(dadosRecebidos.disponivel, false); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("atualizar e excluir respondem 404 quando o produto não existe", async () => { // Declara cenário de teste.
  const controller = criarCardapioController({ // Inicializa variável controller.
    buscarPorId: async () => null, // Define propriedade buscarPorId.
    excluir: async () => false, // Define propriedade excluir.
  }); // Encerra estrutura de código.

  const respostaAtualizar = criarRespostaFalsa(); // Inicializa variável respostaAtualizar.
  const respostaExcluir = criarRespostaFalsa(); // Inicializa variável respostaExcluir.

  await controller.atualizar( // Aguarda conclusão da operação.
    { // Completa instrução do bloco.
      params: { id: "42" }, // Define propriedade params.
      body: { disponivel: false }, // Define propriedade body.
    }, // Encerra estrutura de código.
    respostaAtualizar, // Completa instrução do bloco.
  ); // Encerra estrutura de código.

  await controller.excluir( // Aguarda conclusão da operação.
    { params: { id: "42" } }, // Completa instrução do bloco.
    respostaExcluir, // Completa instrução do bloco.
  ); // Encerra estrutura de código.

  assert.equal(respostaAtualizar.statusCode, 404); // Confere resultado do teste.
  assert.equal(respostaExcluir.statusCode, 404); // Confere resultado do teste.
}); // Encerra estrutura de código.
