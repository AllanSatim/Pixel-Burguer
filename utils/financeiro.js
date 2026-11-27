"use strict";

// Regras de negócio independentes do Express e do banco de dados.
const catalogo = require("../models/catalogo.json");
const categorias = new Map(catalogo.map((p) => [p.nome, p.categoria]));
const kidsLanches = new Set([
  "Bloco Craft",
  "Combo Creeper Crunch",
  "X-Player Verde",
  "Play Power Azul",
  "Super Hero Smash",
  "Aranha Burger",
  "Kart Turbo",
  "Combo Mini Boss",
]);
const FUSO = "America/Sao_Paulo";
const METODOS = {
  pix: "Pix (demo)",
  cash: "Dinheiro",
  credit: "Crédito",
  debit: "Débito",
  desconhecido: "Não informado",
};
const CATEGORIAS_DESPESA = [
  "Ingredientes",
  "Embalagens",
  "Contas e aluguel",
  "Equipe",
  "Outros",
];

function diaBrasil(data = new Date()) {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(data));
  const obter = (t) => partes.find((p) => p.type === t).value;
  return `${obter("year")}-${obter("month")}-${obter("day")}`;
}
function dataValida(dia) {
  if (
    typeof dia !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dia) ||
    dia < "1900-01-01"
  )
    return false;
  const data = new Date(`${dia}T00:00:00Z`);
  return (
    Number.isFinite(data.getTime()) && data.toISOString().slice(0, 10) === dia
  );
}
function limites(referencia) {
  if (!dataValida(referencia)) throw new Error("Data inválida");
  const segunda = new Date(`${referencia}T00:00:00Z`);
  segunda.setUTCDate(segunda.getUTCDate() - ((segunda.getUTCDay() + 6) % 7));
  return {
    dia: referencia,
    semana: segunda.toISOString().slice(0, 10),
    mes: referencia.slice(0, 7) + "-01",
    ano: referencia.slice(0, 4) + "-01-01",
  };
}
function centavos(valor) {
  const n = Number(valor);
  if (!Number.isFinite(n) || n < 0)
    throw new Error("Valor monetário inválido nos dados");
  const c = Math.round(n * 100);
  if (!Number.isSafeInteger(c))
    throw new Error("Valor monetário excede o limite");
  return c;
}
function classificar(item) {
  const nome = item.nome || item.produto || "";
  const categoria = item.categoria || categorias.get(nome);
  if (categoria === "hamburgueres" || categoria === "combos") return "lanche";
  if (categoria === "kids" && kidsLanches.has(nome)) return "lanche";
  if (categoria === "kids" && categorias.has(nome)) return "outro";
  if (["acompanhamentos", "bebidas", "sobremesas"].includes(categoria))
    return "outro";
  return "desconhecido";
}
function resumir(pedidos, despesas, referencia) {
  const periodos = limites(referencia);
  return Object.fromEntries(
    Object.entries(periodos).map(([periodo, inicio]) => {
      const vendas = pedidos.filter(
        (p) =>
          p.dia >= inicio && p.dia <= referencia && p.status === "Finalizado",
      );
      const pendentes = pedidos.filter(
        (p) =>
          p.dia >= inicio &&
          p.dia <= referencia &&
          ["Recebido", "Em Preparo", "Pronto"].includes(p.status),
      );
      const gastos = despesas.filter(
        (d) => d.data >= inicio && d.data <= referencia,
      );
      const receita = (p) =>
        p.itens.reduce(
          (n, i) => n + centavos(i.preco_unitario) * Number(i.quantidade),
          0,
        );
      const faturamento = vendas.reduce((n, p) => n + receita(p), 0);
      const totalDespesas = gastos.reduce(
        (n, d) => n + Number(d.valor_centavos),
        0,
      );
      const pagamentos = Object.fromEntries(
        Object.keys(METODOS).map((m) => [m, 0]),
      );
      const produtos = new Map();
      const serie = new Map();
      const bucket = (dia) => (periodo === "ano" ? dia.slice(0, 7) : dia);
      function ponto(dia) {
        const chave = bucket(dia);
        if (!serie.has(chave))
          serie.set(chave, { periodo: chave, faturamento: 0, despesas: 0 });
        return serie.get(chave);
      }
      // Inclui intervalos sem vendas para que o gráfico represente todo o período.
      for (
        let d = new Date(inicio + "T00:00:00Z");
        d.toISOString().slice(0, 10) <= referencia;
        d.setUTCDate(d.getUTCDate() + 1)
      )
        ponto(d.toISOString().slice(0, 10));
      let unidades = 0,
        lanches = 0,
        naoClassificados = 0;
      for (const p of vendas) {
        const metodo = Object.hasOwn(METODOS, p.pagamento)
          ? p.pagamento
          : "desconhecido";
        pagamentos[metodo] += receita(p);
        ponto(p.dia).faturamento += receita(p);
        for (const i of p.itens) {
          const qtd = Number(i.quantidade);
          const tipo = classificar(i);
          unidades += qtd;
          if (tipo === "lanche") lanches += qtd;
          if (tipo === "desconhecido") naoClassificados += qtd;
          const chave = String(i.produto_id ?? i.nome ?? i.produto);
          const linha = produtos.get(chave) || {
            nome: i.nome || i.produto || "Produto sem nome",
            quantidade: 0,
            valor: 0,
          };
          linha.quantidade += qtd;
          linha.valor += centavos(i.preco_unitario) * qtd;
          produtos.set(chave, linha);
        }
      }
      for (const gasto of gastos)
        ponto(gasto.data).despesas += Number(gasto.valor_centavos);
      return [
        periodo,
        {
          inicio,
          fim: referencia,
          pedidos: vendas.length,
          unidades,
          lanches,
          naoClassificados,
          pedidosSemItens: vendas.filter((p) => !p.itens.length).length,
          faturamento,
          despesas: totalDespesas,
          saldo: faturamento - totalDespesas,
          ticketMedio: vendas.length
            ? Math.round(faturamento / vendas.length)
            : 0,
          pendentes: pendentes.length,
          valorPendente: pendentes.reduce((n, p) => n + receita(p), 0),
          pagamentos,
          produtos: [...produtos.values()].sort(
            (a, b) =>
              b.quantidade - a.quantidade || a.nome.localeCompare(b.nome),
          ),
          gastos: [...gastos].sort(
            (a, b) => b.data.localeCompare(a.data) || b.id - a.id,
          ),
          serie: [...serie.values()],
        },
      ];
    }),
  );
}
function validarDespesa(body, hoje = diaBrasil()) {
  const descricao =
    typeof body?.descricao === "string" ? body.descricao.trim() : "";
  const categoria = body?.categoria;
  const data = body?.data;
  const valor = String(body?.valor ?? "");
  if (!descricao || descricao.length > 120)
    throw new Error("Informe uma descrição de até 120 caracteres.");
  if (!CATEGORIAS_DESPESA.includes(categoria))
    throw new Error("Categoria inválida.");
  if (!dataValida(data) || data > hoje)
    throw new Error("Informe uma data válida, sem ser futura.");
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(valor) || centavos(valor) <= 0)
    throw new Error("Informe um valor positivo com até duas casas decimais.");
  return { descricao, categoria, data, valor_centavos: centavos(valor) };
}
module.exports = {
  diaBrasil,
  dataValida,
  limites,
  centavos,
  resumir,
  validarDespesa,
  METODOS,
  CATEGORIAS_DESPESA,
};
