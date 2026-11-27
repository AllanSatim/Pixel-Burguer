"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  resumir,
  limites,
  diaBrasil,
  validarDespesa,
} = require("../utils/financeiro");
const pedidoController = require("../controllers/pedidoController");
const financeiroController = require("../controllers/financeiroController");
const Financeiro = require("../models/Financeiro");
const { exigirAdminApi } = require("../middlewares/auth");

const resposta = () => ({
  codigo: 200,
  body: null,
  status(n) {
    this.codigo = n;
    return this;
  },
  json(dados) {
    this.body = dados;
    return this;
  },
  send() {
    return this;
  },
});

const lanche = {
  produto_id: 1,
  nome: "Cheeseburger Clássico",
  quantidade: 2,
  preco_unitario: 24.9,
};
const pedido = (
  id,
  dia,
  status = "Finalizado",
  pagamento = "pix",
  itens = [lanche],
) => ({
  id,
  dia,
  status,
  pagamento,
  itens,
});

test("os modelos de dados usam MySQL sem fallback em memória", () => {
  assert.strictEqual(
    require("../models/Usuario"),
    require("../models/UsuarioMysql"),
  );
  assert.strictEqual(
    require("../models/Produto"),
    require("../models/ProdutoMysql"),
  );
  assert.strictEqual(
    require("../models/Pedido"),
    require("../models/PedidoMysql"),
  );
  assert.equal(Financeiro.modo, "mysql");
});

test("períodos usam segunda-feira e respeitam virada de ano", () => {
  assert.deepEqual(limites("2026-01-01"), {
    dia: "2026-01-01",
    semana: "2025-12-29",
    mes: "2026-01-01",
    ano: "2026-01-01",
  });
  assert.equal(diaBrasil("2026-01-01T01:00:00Z"), "2025-12-31");
});

test("somente finalizados entram na receita e os totais são calculados corretamente", () => {
  const pedidos = [
    pedido(1, "2026-11-27"),
    pedido(2, "2026-11-23"),
    pedido(3, "2026-11-02"),
    pedido(4, "2026-01-03"),
    pedido(5, "2026-11-27", "Recebido"),
    pedido(6, "2026-11-27", "Cancelado"),
    pedido(7, "2025-12-31"),
    pedido(8, "2026-11-28"),
  ];
  const despesas = [
    { id: 1, data: "2026-11-27", valor_centavos: 1000 },
    { id: 2, data: "2026-11-24", valor_centavos: 500 },
    { id: 3, data: "2026-11-01", valor_centavos: 2000 },
  ];
  const resumo = resumir(pedidos, despesas, "2026-11-27");
  assert.deepEqual(
    Object.values(resumo).map((periodo) => periodo.faturamento),
    [4980, 9960, 14940, 19920],
  );
  assert.deepEqual(
    Object.values(resumo).map((periodo) => periodo.despesas),
    [1000, 1500, 3500, 3500],
  );
  assert.deepEqual(
    Object.values(resumo).map((periodo) => periodo.lanches),
    [2, 4, 6, 8],
  );
  assert.equal(resumo.dia.saldo, 3980);
  assert.equal(resumo.dia.pendentes, 1);
  assert.equal(resumo.dia.valorPendente, 4980);
  assert.equal(resumo.dia.pagamentos.pix, 4980);
  assert.equal(resumo.dia.ticketMedio, 4980);
});

test("bebidas, sobremesas kids e produtos sem categoria não contam como lanches", () => {
  const itens = [
    { ...lanche, quantidade: 1 },
    {
      produto_id: 2,
      nome: "Coca-Cola Lata 350ml",
      quantidade: 2,
      preco_unitario: 5,
    },
    {
      produto_id: 3,
      nome: "Creeper Brownie — Explosão de Chocolate",
      quantidade: 1,
      preco_unitario: 10,
    },
    { produto_id: 4, nome: "Produto novo", quantidade: 1, preco_unitario: 2 },
  ];
  const resumo = resumir(
    [pedido(1, "2026-11-27", "Finalizado", "cash", itens)],
    [],
    "2026-11-27",
  ).dia;
  assert.equal(resumo.unidades, 5);
  assert.equal(resumo.lanches, 1);
  assert.equal(resumo.naoClassificados, 1);
  assert.equal(resumo.pagamentos.cash, 4690);
});

test("validação de despesas rejeita datas e valores inválidos", () => {
  const despesa = {
    descricao: "Ingrediente",
    categoria: "Ingredientes",
    data: "2026-11-27",
    valor: "19.95",
  };
  assert.equal(validarDespesa(despesa, "2026-11-27").valor_centavos, 1995);
  for (const alteracao of [
    { data: "2026-02-30" },
    { data: "2026-11-28" },
    { valor: "-1" },
    { valor: "1.001" },
    { valor: "0" },
    { categoria: "x" },
  ]) {
    assert.throws(() =>
      validarDespesa({ ...despesa, ...alteracao }, "2026-11-27"),
    );
  }
});

test("APIs rejeitam dados inválidos antes de consultar o MySQL", async () => {
  const pedidoSemItens = resposta();
  await pedidoController.criar(
    { body: { itens: [], pagamento: "pix" } },
    pedidoSemItens,
  );
  assert.equal(pedidoSemItens.codigo, 400);

  const pagamentoInvalido = resposta();
  await pedidoController.criar(
    { body: { itens: [{ produto_id: 1, quantidade: 1 }], pagamento: "outro" } },
    pagamentoInvalido,
  );
  assert.equal(pagamentoInvalido.codigo, 400);

  const dataInvalida = resposta();
  await financeiroController.resumo(
    { query: { data: "data-inválida" } },
    dataInvalida,
  );
  assert.equal(dataInvalida.codigo, 400);

  const despesaInvalida = resposta();
  await financeiroController.criarDespesa({ body: {} }, despesaInvalida);
  assert.equal(despesaInvalida.codigo, 400);

  const idInvalido = resposta();
  await financeiroController.excluirDespesa(
    { params: { id: "abc" } },
    idInvalido,
  );
  assert.equal(idInvalido.codigo, 400);
});

test("middleware financeiro rejeita cliente e permite admin", () => {
  const respostaNegada = resposta();
  let continuou = false;
  exigirAdminApi({ usuario: { tipo: "cliente" } }, respostaNegada, () => {
    continuou = true;
  });
  assert.equal(respostaNegada.codigo, 403);
  assert.equal(continuou, false);

  exigirAdminApi({ usuario: { tipo: "admin" } }, resposta(), () => {
    continuou = true;
  });
  assert.equal(continuou, true);
});
