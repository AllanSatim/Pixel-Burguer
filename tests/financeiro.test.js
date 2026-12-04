"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência do módulo.
const assert = require("node:assert/strict"); // Importa dependência do módulo.
const { // Extrai valores da estrutura.
  // Extrai valores.
  resumir, // Continua instrução em execução.
  limites, // Continua instrução em execução.
  diaBrasil, // Continua instrução em execução.
  validarDespesa, // Continua instrução em execução.
} = require("../src/utils/financeiro"); // Continua instrução em execução.
// Testes unitários de validação não devem abrir conexão com o MySQL.
for (const nome of ['Pedido','Produto','Financeiro']) { // Percorre elementos da coleção.
  const arquivo = require.resolve(`../src/models/${nome}`); // Inicializa variável arquivo.
  require.cache[arquivo] = { id: arquivo, filename: arquivo, loaded: true, exports: new Proxy({}, { get() { throw new Error('Validação inválida não deve consultar o banco'); } }) }; // Interrompe operação com erro.
} // Encerra estrutura de código.
const pedidoController = require('../src/controllers/pedidoController'); // Importa módulo ../src/controllers/pedidoController.
const financeiroController = require('../src/controllers/financeiroController'); // Importa módulo ../src/controllers/financeiroController.
const { exigirAdminApi } = require("../src/middlewares/auth"); // Importa dependência do módulo.

const resposta = () => ({ // Inicializa variável resposta.
  // Define valor de resposta.
  codigo: 200, // Define valor de codigo.
  body: null, // Define valor de body.
  status(n) { // Completa instrução do bloco.
    // Define valor de método.
    this.codigo = n; // Atualiza valor da variável.
    return this; // Retorna resultado da operação.
  }, // Encerra estrutura de código.
  json(dados) { // Completa instrução do bloco.
    // Define valor de método.
    this.body = dados; // Atualiza valor da variável.
    return this; // Retorna resultado da operação.
  }, // Encerra estrutura de código.
  send() { // Completa instrução do bloco.
    // Define valor de método.
    return this; // Retorna resultado da operação.
  }, // Encerra estrutura de código.
}); // Encerra estrutura de código.

const lanche = { // Inicializa variável lanche.
  // Define valor de lanche.
  produto_id: 1, // Define valor de produto_id.
  nome: "Cheeseburger Clássico", // Define valor de nome.
  quantidade: 2, // Define valor de quantidade.
  preco_unitario: 24.9, // Define valor de preco_unitario.
}; // Encerra estrutura de código.
const pedido = ( // Inicializa variável pedido.
  // Define valor de pedido.
  id, // Continua instrução em execução.
  dia, // Continua instrução em execução.
  status = "Finalizado", // Atualiza valor da variável.
  pagamento = "pix", // Atualiza valor da variável.
  itens = [lanche], // Atualiza valor da variável.
) => ({ // Define função de retorno.
  // Define função de retorno.
  id, // Continua instrução em execução.
  dia, // Continua instrução em execução.
  status, // Continua instrução em execução.
  pagamento, // Continua instrução em execução.
  itens, // Continua instrução em execução.
}); // Encerra estrutura de código.

test("períodos usam segunda-feira e respeitam virada de ano", () => { // Declara cenário de teste.
  // Define valor de teste.
  assert.deepEqual(limites("2026-01-01"), { // Confere resultado do teste.
    // Confere resultado.
    dia: "2026-01-01", // Define valor de dia.
    semana: "2025-12-29", // Define valor de semana.
    mes: "2026-01-01", // Define valor de mes.
    ano: "2026-01-01", // Define valor de ano.
  }); // Encerra estrutura de código.
  assert.equal(diaBrasil("2026-01-01T01:00:00Z"), "2025-12-31"); // Confere resultado.
}); // Encerra estrutura de código.

test("somente finalizados entram na receita e os totais são calculados corretamente", () => { // Declara cenário de teste.
  // Define valor de teste.
  const pedidos = [ // Inicializa variável pedidos.
    // Define valor de pedidos.
    pedido(1, "2026-11-27"), // Continua instrução em execução.
    pedido(2, "2026-11-23"), // Continua instrução em execução.
    pedido(3, "2026-11-02"), // Continua instrução em execução.
    pedido(4, "2026-01-03"), // Continua instrução em execução.
    pedido(5, "2026-11-27", "Recebido"), // Continua instrução em execução.
    pedido(6, "2026-11-27", "Cancelado"), // Continua instrução em execução.
    pedido(7, "2025-12-31"), // Continua instrução em execução.
    pedido(8, "2026-11-28"), // Continua instrução em execução.
  ]; // Encerra estrutura de código.
  const despesas = [ // Inicializa variável despesas.
    // Define valor de despesas.
    { id: 1, data: "2026-11-27", valor_centavos: 1000 }, // Continua instrução em execução.
    { id: 2, data: "2026-11-24", valor_centavos: 500 }, // Continua instrução em execução.
    { id: 3, data: "2026-11-01", valor_centavos: 2000 }, // Continua instrução em execução.
  ]; // Encerra estrutura de código.
  const resumo = resumir(pedidos, despesas, "2026-11-27"); // Define valor de resumo.
  assert.deepEqual( // Confere resultado do teste.
    // Confere resultado.
    Object.values(resumo).map((periodo) => periodo.faturamento), // Transforma elementos.
    [4980, 9960, 14940, 19920], // Continua instrução em execução.
  ); // Encerra estrutura de código.
  assert.deepEqual( // Confere resultado do teste.
    // Confere resultado.
    Object.values(resumo).map((periodo) => periodo.despesas), // Transforma elementos.
    [1000, 1500, 3500, 3500], // Continua instrução em execução.
  ); // Encerra estrutura de código.
  assert.deepEqual( // Confere resultado do teste.
    // Confere resultado.
    Object.values(resumo).map((periodo) => periodo.lanches), // Transforma elementos.
    [2, 4, 6, 8], // Continua instrução em execução.
  ); // Encerra estrutura de código.
  assert.equal(resumo.dia.saldo, 3980); // Confere resultado.
  assert.equal(resumo.dia.pendentes, 1); // Confere resultado.
  assert.equal(resumo.dia.valorPendente, 4980); // Confere resultado.
  assert.equal(resumo.dia.pagamentos.pix, 4980); // Confere resultado.
  assert.equal(resumo.dia.ticketMedio, 4980); // Confere resultado.
}); // Encerra estrutura de código.

test("bebidas, sobremesas kids e produtos sem categoria não contam como lanches", () => { // Declara cenário de teste.
  // Define valor de teste.
  const itens = [ // Inicializa variável itens.
    // Define valor de itens.
    { ...lanche, quantidade: 1 }, // Continua instrução em execução.
    { // Completa instrução do bloco.
      // Continua instrução em execução.
      produto_id: 2, // Define valor de produto_id.
      nome: "Coca-Cola Lata 350ml", // Define valor de nome.
      quantidade: 2, // Define valor de quantidade.
      preco_unitario: 5, // Define valor de preco_unitario.
    }, // Encerra estrutura de código.
    { // Completa instrução do bloco.
      // Continua instrução em execução.
      produto_id: 3, // Define valor de produto_id.
      nome: "Creeper Brownie — Explosão de Chocolate", // Define valor de nome.
      quantidade: 1, // Define valor de quantidade.
      preco_unitario: 10, // Define valor de preco_unitario.
    }, // Encerra estrutura de código.
    { produto_id: 4, nome: "Produto novo", quantidade: 1, preco_unitario: 2 }, // Continua instrução em execução.
  ]; // Encerra estrutura de código.
  const resumo = resumir( // Inicializa variável resumo.
    // Define valor de resumo.
    [pedido(1, "2026-11-27", "Finalizado", "cash", itens)], // Continua instrução em execução.
    [], // Continua instrução em execução.
    "2026-11-27", // Define valor de texto.
  ).dia; // Continua instrução em execução.
  assert.equal(resumo.unidades, 5); // Confere resultado.
  assert.equal(resumo.lanches, 1); // Confere resultado.
  assert.equal(resumo.naoClassificados, 1); // Confere resultado.
  assert.equal(resumo.pagamentos.cash, 4690); // Confere resultado.
}); // Encerra estrutura de código.

test("validação de despesas rejeita datas e valores inválidos", () => { // Declara cenário de teste.
  // Define valor de teste.
  const despesa = { // Inicializa variável despesa.
    // Define valor de despesa.
    descricao: "Ingrediente", // Define valor de descricao.
    categoria: "Ingredientes", // Define valor de categoria.
    data: "2026-11-27", // Define valor de data.
    valor: "19.95", // Define valor de valor.
  }; // Encerra estrutura de código.
  assert.equal(validarDespesa(despesa, "2026-11-27").valor_centavos, 1995); // Confere resultado.
  for (const alteracao of [ // Percorre elementos da coleção.
    // Percorre elementos.
    { data: "2026-02-30" }, // Continua instrução em execução.
    { data: "2026-11-28" }, // Continua instrução em execução.
    { valor: "-1" }, // Continua instrução em execução.
    { valor: "1.001" }, // Continua instrução em execução.
    { valor: "0" }, // Continua instrução em execução.
    { categoria: "x" }, // Continua instrução em execução.
  ]) { // Completa instrução do bloco.
    // Continua instrução em execução.
    assert.throws( // Confere resultado do teste.
      () => // Define função de retorno.
        // Confere resultado.
        validarDespesa({ ...despesa, ...alteracao }, "2026-11-27"), // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
}); // Encerra estrutura de código.

test("APIs rejeitam dados inválidos antes de consultar o MySQL", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const pedidoSemItens = resposta(); // Define valor de pedidoSemItens.
  await pedidoController.criar( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { body: { itens: [], pagamento: "pix" } }, // Continua instrução em execução.
    pedidoSemItens, // Continua instrução em execução.
  ); // Encerra estrutura de código.
  assert.equal(pedidoSemItens.codigo, 400); // Confere resultado.

  const pagamentoInvalido = resposta(); // Define valor de pagamentoInvalido.
  await pedidoController.criar( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { body: { itens: [{ produto_id: 1, quantidade: 1 }], pagamento: "outro" } }, // Continua instrução em execução.
    pagamentoInvalido, // Continua instrução em execução.
  ); // Encerra estrutura de código.
  assert.equal(pagamentoInvalido.codigo, 400); // Confere resultado.

  const dataInvalida = resposta(); // Define valor de dataInvalida.
  await financeiroController.resumo( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { query: { data: "data-inválida" } }, // Continua instrução em execução.
    dataInvalida, // Continua instrução em execução.
  ); // Encerra estrutura de código.
  assert.equal(dataInvalida.codigo, 400); // Confere resultado.

  const despesaInvalida = resposta(); // Define valor de despesaInvalida.
  await financeiroController.criarDespesa({ body: {} }, despesaInvalida); // Aguarda conclusão da operação.
  assert.equal(despesaInvalida.codigo, 400); // Confere resultado.

  const idInvalido = resposta(); // Define valor de idInvalido.
  await financeiroController.excluirDespesa( // Aguarda conclusão da operação.
    // Aguarda conclusão da operação.
    { params: { id: "abc" } }, // Continua instrução em execução.
    idInvalido, // Continua instrução em execução.
  ); // Encerra estrutura de código.
  assert.equal(idInvalido.codigo, 400); // Confere resultado.
}); // Encerra estrutura de código.

test("middleware financeiro rejeita cliente e permite admin", () => { // Declara cenário de teste.
  // Define valor de teste.
  const respostaNegada = resposta(); // Define valor de respostaNegada.
  let continuou = false; // Define valor de continuou.
  exigirAdminApi({ usuario: { tipo: "cliente" } }, respostaNegada, () => { // Define função de retorno.
    // Define função de retorno.
    continuou = true; // Atualiza valor da variável.
  }); // Encerra estrutura de código.
  assert.equal(respostaNegada.codigo, 403); // Confere resultado.
  assert.equal(continuou, false); // Confere resultado.

  exigirAdminApi({ usuario: { tipo: "admin" } }, resposta(), () => { // Define função de retorno.
    // Define função de retorno.
    continuou = true; // Atualiza valor da variável.
  }); // Encerra estrutura de código.
  assert.equal(continuou, true); // Confere resultado.
}); // Encerra estrutura de código.
