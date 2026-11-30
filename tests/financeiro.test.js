"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência.
const assert = require("node:assert/strict"); // Importa dependência.
const {
  // Extrai valores.
  resumir, // Continua instrução.
  limites, // Continua instrução.
  diaBrasil, // Continua instrução.
  validarDespesa, // Continua instrução.
} = require("../utils/financeiro"); // Continua instrução.
const pedidoController = require("../controllers/pedidoController"); // Importa dependência.
const financeiroController = require("../controllers/financeiroController"); // Importa dependência.
const Financeiro = require("../models/Financeiro"); // Importa dependência.
const { exigirAdminApi } = require("../middlewares/auth"); // Importa dependência.

const resposta = () => ({
  // Define resposta.
  codigo: 200, // Define codigo.
  body: null, // Define body.
  status(n) {
    // Define método.
    this.codigo = n; // Atualiza valor.
    return this; // Retorna resultado.
  }, // Fecha estrutura.
  json(dados) {
    // Define método.
    this.body = dados; // Atualiza valor.
    return this; // Retorna resultado.
  }, // Fecha estrutura.
  send() {
    // Define método.
    return this; // Retorna resultado.
  }, // Fecha estrutura.
}); // Fecha estrutura.

const lanche = {
  // Define lanche.
  produto_id: 1, // Define produto_id.
  nome: "Cheeseburger Clássico", // Define nome.
  quantidade: 2, // Define quantidade.
  preco_unitario: 24.9, // Define preco_unitario.
}; // Fecha estrutura.
const pedido = (
  // Define pedido.
  id, // Continua instrução.
  dia, // Continua instrução.
  status = "Finalizado", // Atualiza valor.
  pagamento = "pix", // Atualiza valor.
  itens = [lanche], // Atualiza valor.
) => ({
  // Define callback.
  id, // Continua instrução.
  dia, // Continua instrução.
  status, // Continua instrução.
  pagamento, // Continua instrução.
  itens, // Continua instrução.
}); // Fecha estrutura.

test("os modelos de dados usam MySQL sem fallback em memória", () => {
  // Define teste.
  assert.strictEqual(
    // Confere resultado.
    require("../models/Usuario"), // Importa dependência.
    require("../models/UsuarioMysql"), // Importa dependência.
  ); // Fecha estrutura.
  assert.strictEqual(
    // Confere resultado.
    require("../models/Produto"), // Importa dependência.
    require("../models/ProdutoMysql"), // Importa dependência.
  ); // Fecha estrutura.
  assert.strictEqual(
    // Confere resultado.
    require("../models/Pedido"), // Importa dependência.
    require("../models/PedidoMysql"), // Importa dependência.
  ); // Fecha estrutura.
  assert.equal(Financeiro.modo, "mysql"); // Confere resultado.
}); // Fecha estrutura.

test("períodos usam segunda-feira e respeitam virada de ano", () => {
  // Define teste.
  assert.deepEqual(limites("2026-01-01"), {
    // Confere resultado.
    dia: "2026-01-01", // Define dia.
    semana: "2025-12-29", // Define semana.
    mes: "2026-01-01", // Define mes.
    ano: "2026-01-01", // Define ano.
  }); // Fecha estrutura.
  assert.equal(diaBrasil("2026-01-01T01:00:00Z"), "2025-12-31"); // Confere resultado.
}); // Fecha estrutura.

test("somente finalizados entram na receita e os totais são calculados corretamente", () => {
  // Define teste.
  const pedidos = [
    // Define pedidos.
    pedido(1, "2026-11-27"), // Continua instrução.
    pedido(2, "2026-11-23"), // Continua instrução.
    pedido(3, "2026-11-02"), // Continua instrução.
    pedido(4, "2026-01-03"), // Continua instrução.
    pedido(5, "2026-11-27", "Recebido"), // Continua instrução.
    pedido(6, "2026-11-27", "Cancelado"), // Continua instrução.
    pedido(7, "2025-12-31"), // Continua instrução.
    pedido(8, "2026-11-28"), // Continua instrução.
  ]; // Fecha estrutura.
  const despesas = [
    // Define despesas.
    { id: 1, data: "2026-11-27", valor_centavos: 1000 }, // Continua instrução.
    { id: 2, data: "2026-11-24", valor_centavos: 500 }, // Continua instrução.
    { id: 3, data: "2026-11-01", valor_centavos: 2000 }, // Continua instrução.
  ]; // Fecha estrutura.
  const resumo = resumir(pedidos, despesas, "2026-11-27"); // Define resumo.
  assert.deepEqual(
    // Confere resultado.
    Object.values(resumo).map((periodo) => periodo.faturamento), // Transforma elementos.
    [4980, 9960, 14940, 19920], // Continua instrução.
  ); // Fecha estrutura.
  assert.deepEqual(
    // Confere resultado.
    Object.values(resumo).map((periodo) => periodo.despesas), // Transforma elementos.
    [1000, 1500, 3500, 3500], // Continua instrução.
  ); // Fecha estrutura.
  assert.deepEqual(
    // Confere resultado.
    Object.values(resumo).map((periodo) => periodo.lanches), // Transforma elementos.
    [2, 4, 6, 8], // Continua instrução.
  ); // Fecha estrutura.
  assert.equal(resumo.dia.saldo, 3980); // Confere resultado.
  assert.equal(resumo.dia.pendentes, 1); // Confere resultado.
  assert.equal(resumo.dia.valorPendente, 4980); // Confere resultado.
  assert.equal(resumo.dia.pagamentos.pix, 4980); // Confere resultado.
  assert.equal(resumo.dia.ticketMedio, 4980); // Confere resultado.
}); // Fecha estrutura.

test("bebidas, sobremesas kids e produtos sem categoria não contam como lanches", () => {
  // Define teste.
  const itens = [
    // Define itens.
    { ...lanche, quantidade: 1 }, // Continua instrução.
    {
      // Continua instrução.
      produto_id: 2, // Define produto_id.
      nome: "Coca-Cola Lata 350ml", // Define nome.
      quantidade: 2, // Define quantidade.
      preco_unitario: 5, // Define preco_unitario.
    }, // Fecha estrutura.
    {
      // Continua instrução.
      produto_id: 3, // Define produto_id.
      nome: "Creeper Brownie — Explosão de Chocolate", // Define nome.
      quantidade: 1, // Define quantidade.
      preco_unitario: 10, // Define preco_unitario.
    }, // Fecha estrutura.
    { produto_id: 4, nome: "Produto novo", quantidade: 1, preco_unitario: 2 }, // Continua instrução.
  ]; // Fecha estrutura.
  const resumo = resumir(
    // Define resumo.
    [pedido(1, "2026-11-27", "Finalizado", "cash", itens)], // Continua instrução.
    [], // Continua instrução.
    "2026-11-27", // Define texto.
  ).dia; // Continua instrução.
  assert.equal(resumo.unidades, 5); // Confere resultado.
  assert.equal(resumo.lanches, 1); // Confere resultado.
  assert.equal(resumo.naoClassificados, 1); // Confere resultado.
  assert.equal(resumo.pagamentos.cash, 4690); // Confere resultado.
}); // Fecha estrutura.

test("validação de despesas rejeita datas e valores inválidos", () => {
  // Define teste.
  const despesa = {
    // Define despesa.
    descricao: "Ingrediente", // Define descricao.
    categoria: "Ingredientes", // Define categoria.
    data: "2026-11-27", // Define data.
    valor: "19.95", // Define valor.
  }; // Fecha estrutura.
  assert.equal(validarDespesa(despesa, "2026-11-27").valor_centavos, 1995); // Confere resultado.
  for (const alteracao of [
    // Percorre elementos.
    { data: "2026-02-30" }, // Continua instrução.
    { data: "2026-11-28" }, // Continua instrução.
    { valor: "-1" }, // Continua instrução.
    { valor: "1.001" }, // Continua instrução.
    { valor: "0" }, // Continua instrução.
    { categoria: "x" }, // Continua instrução.
  ]) {
    // Continua instrução.
    assert.throws(
      () =>
        // Confere resultado.
        validarDespesa({ ...despesa, ...alteracao }, "2026-11-27"), // Continua instrução.
    ); // Fecha estrutura.
  } // Fecha estrutura.
}); // Fecha estrutura.

test("APIs rejeitam dados inválidos antes de consultar o MySQL", async () => {
  // Define teste.
  const pedidoSemItens = resposta(); // Define pedidoSemItens.
  await pedidoController.criar(
    // Aguarda operação.
    { body: { itens: [], pagamento: "pix" } }, // Continua instrução.
    pedidoSemItens, // Continua instrução.
  ); // Fecha estrutura.
  assert.equal(pedidoSemItens.codigo, 400); // Confere resultado.

  const pagamentoInvalido = resposta(); // Define pagamentoInvalido.
  await pedidoController.criar(
    // Aguarda operação.
    { body: { itens: [{ produto_id: 1, quantidade: 1 }], pagamento: "outro" } }, // Continua instrução.
    pagamentoInvalido, // Continua instrução.
  ); // Fecha estrutura.
  assert.equal(pagamentoInvalido.codigo, 400); // Confere resultado.

  const dataInvalida = resposta(); // Define dataInvalida.
  await financeiroController.resumo(
    // Aguarda operação.
    { query: { data: "data-inválida" } }, // Continua instrução.
    dataInvalida, // Continua instrução.
  ); // Fecha estrutura.
  assert.equal(dataInvalida.codigo, 400); // Confere resultado.

  const despesaInvalida = resposta(); // Define despesaInvalida.
  await financeiroController.criarDespesa({ body: {} }, despesaInvalida); // Aguarda operação.
  assert.equal(despesaInvalida.codigo, 400); // Confere resultado.

  const idInvalido = resposta(); // Define idInvalido.
  await financeiroController.excluirDespesa(
    // Aguarda operação.
    { params: { id: "abc" } }, // Continua instrução.
    idInvalido, // Continua instrução.
  ); // Fecha estrutura.
  assert.equal(idInvalido.codigo, 400); // Confere resultado.
}); // Fecha estrutura.

test("middleware financeiro rejeita cliente e permite admin", () => {
  // Define teste.
  const respostaNegada = resposta(); // Define respostaNegada.
  let continuou = false; // Define continuou.
  exigirAdminApi({ usuario: { tipo: "cliente" } }, respostaNegada, () => {
    // Define callback.
    continuou = true; // Atualiza valor.
  }); // Fecha estrutura.
  assert.equal(respostaNegada.codigo, 403); // Confere resultado.
  assert.equal(continuou, false); // Confere resultado.

  exigirAdminApi({ usuario: { tipo: "admin" } }, resposta(), () => {
    // Define callback.
    continuou = true; // Atualiza valor.
  }); // Fecha estrutura.
  assert.equal(continuou, true); // Confere resultado.
}); // Fecha estrutura.
