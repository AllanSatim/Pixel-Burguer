"use strict"; // Ativa modo estrito.

const test = require("node:test"); // Importa dependência do módulo.
const assert = require("node:assert/strict"); // Importa dependência do módulo.

const { // Extrai valores da estrutura.
  // Extrai valores.
  criarCardapioController, // Continua instrução em execução.
} = require("../src/controllers/cardapioController"); // Continua instrução em execução.

function criarRespostaFalsa() { // Define função criarRespostaFalsa.
  // Define valor de criarRespostaFalsa.
  return { // Retorna resultado da operação.
    // Retorna resultado da operação.
    statusCode: null, // Define valor de statusCode.
    body: undefined, // Define valor de body.
    sent: false, // Define valor de sent.
    status(codigo) { // Completa instrução do bloco.
      // Define valor de método.
      this.statusCode = codigo; // Atualiza valor da variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    json(dados) { // Completa instrução do bloco.
      // Define valor de método.
      this.body = dados; // Atualiza valor da variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    send() { // Completa instrução do bloco.
      // Define valor de método.
      this.sent = true; // Atualiza valor da variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
} // Encerra estrutura de código.

test("listar devolve os produtos com status 200", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const produtos = [ // Inicializa variável produtos.
    // Define valor de produtos.
    { id: 1, nome: "Pixel Smash", preco: 29.9, disponivel: true }, // Continua instrução em execução.
  ]; // Encerra estrutura de código.

  const controller = criarCardapioController({ // Inicializa variável controller.
    // Define valor de controller.
    listar: async () => produtos, // Define valor de listar.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Define valor de res.

  await controller.listar({}, res); // Aguarda conclusão da operação.

  assert.equal(res.statusCode, 200); // Confere resultado.
  assert.deepEqual(res.body, produtos); // Confere resultado.
}); // Encerra estrutura de código.

test("buscar rejeita ID inválido antes de consultar o Model", async () => { // Declara cenário de teste.
  // Define valor de teste.
  let consultouModel = false; // Define valor de consultouModel.

  const controller = criarCardapioController({ // Inicializa variável controller.
    // Define valor de controller.
    buscarPorId: async () => { // Define propriedade buscarPorId.
      // Define valor de buscarPorId.
      consultouModel = true; // Atualiza valor da variável.
      return null; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Define valor de res.

  await controller.buscar({ params: { id: "abc" } }, res); // Aguarda conclusão da operação.

  assert.equal(res.statusCode, 400); // Confere resultado.
  assert.equal(consultouModel, false); // Confere resultado.
}); // Encerra estrutura de código.

test("buscar responde 404 quando o produto não existe", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const controller = criarCardapioController({ // Inicializa variável controller.
    // Define valor de controller.
    buscarPorId: async () => null, // Define valor de buscarPorId.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Define valor de res.

  await controller.buscar({ params: { id: "99" } }, res); // Aguarda conclusão da operação.

  assert.equal(res.statusCode, 404); // Confere resultado.
  assert.deepEqual(res.body, { // Confere resultado do teste.
    // Confere resultado.
    erro: "Produto não encontrado", // Define valor de erro.
  }); // Encerra estrutura de código.
}); // Encerra estrutura de código.

test("criar rejeita preço negativo sem chamar o Model", async () => { // Declara cenário de teste.
  // Define valor de teste.
  let tentouCriar = false; // Define valor de tentouCriar.

  const controller = criarCardapioController({ // Inicializa variável controller.
    // Define valor de controller.
    criar: async () => { // Define propriedade criar.
      // Define valor de criar.
      tentouCriar = true; // Atualiza valor da variável.
      return 1; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Define valor de res.

  await controller.criar( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { // Completa instrução do bloco.
      // Continua instrução em execução.
      body: { // Define propriedade body.
        // Define valor de body.
        nome: "Produto inválido", // Define valor de nome.
        preco: -1, // Define valor de preco.
        categoria_id: 1, // Define valor de categoria_id.
        disponivel: true, // Define valor de disponivel.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    res, // Continua instrução em execução.
  ); // Encerra estrutura de código.

  assert.equal(res.statusCode, 400); // Confere resultado.
  assert.equal(tentouCriar, false); // Confere resultado.
}); // Encerra estrutura de código.

test("criar normaliza os dados e responde 201", async () => { // Declara cenário de teste.
  // Define valor de teste.
  let dadosRecebidos; // Define valor de dadosRecebidos.

  const controller = criarCardapioController({ // Inicializa variável controller.
    // Define valor de controller.
    criar: async (dados) => { // Define propriedade criar.
      // Define valor de criar.
      dadosRecebidos = dados; // Atualiza valor da variável.
      return 7; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Define valor de res.

  await controller.criar( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { // Completa instrução do bloco.
      // Continua instrução em execução.
      body: { // Define propriedade body.
        // Define valor de body.
        nome: "  Pixel Smash  ", // Define valor de nome.
        preco: "29.90", // Define valor de preco.
        categoria_id: "1", // Define valor de categoria_id.
        disponivel: true, // Define valor de disponivel.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    res, // Continua instrução em execução.
  ); // Encerra estrutura de código.

  assert.equal(res.statusCode, 201); // Confere resultado.

  assert.deepEqual(dadosRecebidos, { // Confere resultado do teste.
    // Confere resultado.
    nome: "Pixel Smash", // Define valor de nome.
    descricao: null, // Define valor de descricao.
    preco: 29.9, // Define valor de preco.
    categoria_id: 1, // Define valor de categoria_id.
    imagem: null, // Define valor de imagem.
    disponivel: true, // Define valor de disponivel.
  }); // Encerra estrutura de código.

  assert.deepEqual(res.body, { // Confere resultado do teste.
    // Confere resultado.
    id: 7, // Define valor de id.
    mensagem: "Produto cadastrado", // Define valor de mensagem.
  }); // Encerra estrutura de código.
}); // Encerra estrutura de código.

test("atualizar permite alterar somente a disponibilidade", async () => { // Declara cenário de teste.
  // Define valor de teste.
  let dadosRecebidos; // Define valor de dadosRecebidos.
  let idRecebido; // Define valor de idRecebido.

  const produtoAtual = { // Inicializa variável produtoAtual.
    // Define valor de produtoAtual.
    id: 1, // Define valor de id.
    nome: "Pixel Smash", // Define valor de nome.
    descricao: "Hambúrguer especial", // Define valor de descricao.
    preco: 29.9, // Define valor de preco.
    categoria_id: 1, // Define valor de categoria_id.
    imagem: "pixel-smash.jpg", // Define valor de imagem.
    disponivel: true, // Define valor de disponivel.
  }; // Encerra estrutura de código.

  const controller = criarCardapioController({ // Inicializa variável controller.
    // Define valor de controller.
    buscarPorId: async () => produtoAtual, // Define valor de buscarPorId.
    atualizar: async (id, dados) => { // Define propriedade atualizar.
      // Define valor de atualizar.
      idRecebido = id; // Atualiza valor da variável.
      dadosRecebidos = dados; // Atualiza valor da variável.
      return 1; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.

  const res = criarRespostaFalsa(); // Define valor de res.

  await controller.atualizar( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { // Completa instrução do bloco.
      // Continua instrução em execução.
      params: { id: "1" }, // Define valor de params.
      body: { disponivel: false }, // Define valor de body.
    }, // Encerra estrutura de código.
    res, // Continua instrução em execução.
  ); // Encerra estrutura de código.

  assert.equal(res.statusCode, 200); // Confere resultado.
  assert.equal(idRecebido, 1); // Confere resultado.
  assert.equal(dadosRecebidos.nome, "Pixel Smash"); // Confere resultado.
  assert.equal(dadosRecebidos.categoria_id, 1); // Confere resultado.
  assert.equal(dadosRecebidos.preco, 29.9); // Confere resultado.
  assert.equal(dadosRecebidos.disponivel, false); // Confere resultado.
}); // Encerra estrutura de código.

test("atualizar e excluir respondem 404 quando o produto não existe", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const controller = criarCardapioController({ // Inicializa variável controller.
    // Define valor de controller.
    buscarPorId: async () => null, // Define valor de buscarPorId.
    excluir: async () => false, // Define valor de excluir.
  }); // Encerra estrutura de código.

  const respostaAtualizar = criarRespostaFalsa(); // Define valor de respostaAtualizar.
  const respostaExcluir = criarRespostaFalsa(); // Define valor de respostaExcluir.

  await controller.atualizar( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { // Completa instrução do bloco.
      // Continua instrução em execução.
      params: { id: "42" }, // Define valor de params.
      body: { disponivel: false }, // Define valor de body.
    }, // Encerra estrutura de código.
    respostaAtualizar, // Continua instrução em execução.
  ); // Encerra estrutura de código.

  await controller.excluir( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { params: { id: "42" } }, // Continua instrução em execução.
    respostaExcluir, // Continua instrução em execução.
  ); // Encerra estrutura de código.

  assert.equal(respostaAtualizar.statusCode, 404); // Confere resultado.
  assert.equal(respostaExcluir.statusCode, 404); // Confere resultado.
}); // Encerra estrutura de código.
