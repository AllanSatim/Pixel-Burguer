"use strict"; // Ativa modo estrito.

const catalogo = require("../models/catalogo.json"); // Importa dependência.
const categorias = new Map(catalogo.map((p) => [p.nome, p.categoria])); // Transforma elementos.
const kidsLanches = new Set([
  // Define kidsLanches.
  "Bloco Craft", // Define texto.
  "Combo Creeper Crunch", // Define texto.
  "X-Player Verde", // Define texto.
  "Play Power Azul", // Define texto.
  "Super Hero Smash", // Define texto.
  "Aranha Burger", // Define texto.
  "Kart Turbo", // Define texto.
  "Combo Mini Boss", // Define texto.
]); // Fecha estrutura.
const FUSO = "America/Sao_Paulo"; // Define FUSO.
const METODOS = {
  // Define METODOS.
  pix: "Pix (demo)", // Define pix.
  cash: "Dinheiro", // Define cash.
  credit: "Crédito", // Define credit.
  debit: "Débito", // Define debit.
  desconhecido: "Não informado", // Define desconhecido.
}; // Fecha estrutura.
const CATEGORIAS_DESPESA = [
  // Define CATEGORIAS_DESPESA.
  "Ingredientes", // Define texto.
  "Embalagens", // Define texto.
  "Contas e aluguel", // Define texto.
  "Equipe", // Define texto.
  "Outros", // Define texto.
]; // Fecha estrutura.

function diaBrasil(data = new Date()) {
  // Define diaBrasil.
  const partes = new Intl.DateTimeFormat("en-CA", {
    // Define partes.
    timeZone: FUSO, // Define timeZone.
    year: "numeric", // Define year.
    month: "2-digit", // Define month.
    day: "2-digit", // Define day.
  }).formatToParts(new Date(data)); // Continua instrução.
  const obter = (t) => partes.find((p) => p.type === t).value; // Localiza elemento.
  return `${obter("year")}-${obter("month")}-${obter("day")}`; // Retorna resultado.
} // Fecha estrutura.
function dataValida(dia) {
  // Define dataValida.
  if (
    // Verifica condição.
    typeof dia !== "string" || // Combina condições.
    !/^\d{4}-\d{2}-\d{2}$/.test(dia) || // Combina condições.
    dia < "1900-01-01" // Continua instrução.
  )
    // Fecha estrutura.
    return false; // Retorna resultado.
  const data = new Date(`${dia}T00:00:00Z`); // Define data.
  return (
    // Retorna resultado.
    Number.isFinite(data.getTime()) && data.toISOString().slice(0, 10) === dia // Combina condições.
  ); // Fecha estrutura.
} // Fecha estrutura.
function limites(referencia) {
  // Define limites.
  if (!dataValida(referencia)) throw new Error("Data inválida"); // Verifica condição.
  const segunda = new Date(`${referencia}T00:00:00Z`); // Define segunda.
  segunda.setUTCDate(segunda.getUTCDate() - ((segunda.getUTCDay() + 6) % 7)); // Continua instrução.
  return {
    // Retorna resultado.
    dia: referencia, // Define dia.
    semana: segunda.toISOString().slice(0, 10), // Define semana.
    mes: referencia.slice(0, 7) + "-01", // Define mes.
    ano: referencia.slice(0, 4) + "-01-01", // Define ano.
  }; // Fecha estrutura.
} // Fecha estrutura.
function centavos(valor) {
  // Define centavos.
  const n = Number(valor); // Define n.
  if (!Number.isFinite(n) || n < 0)
    // Verifica condição.
    throw new Error("Valor monetário inválido nos dados"); // Lança erro.
  const c = Math.round(n * 100); // Define c.
  if (!Number.isSafeInteger(c))
    // Verifica condição.
    throw new Error("Valor monetário excede o limite"); // Lança erro.
  return c; // Retorna resultado.
} // Fecha estrutura.
function classificar(item) {
  // Define classificar.
  const nome = item.nome || item.produto || ""; // Define nome.
  const categoria = item.categoria || categorias.get(nome); // Consulta valor.
  if (categoria === "hamburgueres" || categoria === "combos") return "lanche"; // Verifica condição.
  if (categoria === "kids" && kidsLanches.has(nome)) return "lanche"; // Verifica condição.
  if (categoria === "kids" && categorias.has(nome)) return "outro"; // Verifica condição.
  if (["acompanhamentos", "bebidas", "sobremesas"].includes(categoria))
    // Verifica condição.
    return "outro"; // Retorna resultado.
  return "desconhecido"; // Retorna resultado.
} // Fecha estrutura.
function resumir(pedidos, despesas, referencia) {
  // Define resumir.
  const periodos = limites(referencia); // Define periodos.
  return Object.fromEntries(
    // Retorna resultado.
    Object.entries(periodos).map(([periodo, inicio]) => {
      // Transforma elementos.
      const vendas = pedidos.filter(
        // Filtra elementos.
        (
          p, // Define callback.
        ) =>
          p.dia >= inicio && p.dia <= referencia && p.status === "Finalizado", // Combina condições.
      ); // Fecha estrutura.
      const pendentes = pedidos.filter(
        // Filtra elementos.
        (
          p, // Define callback.
        ) =>
          p.dia >= inicio && // Combina condições.
          p.dia <= referencia && // Combina condições.
          ["Recebido", "Em Preparo", "Pronto"].includes(p.status), // Continua instrução.
      ); // Fecha estrutura.
      const gastos = despesas.filter(
        // Filtra elementos.
        (d) => d.data >= inicio && d.data <= referencia, // Combina condições.
      ); // Fecha estrutura.
      const receita = (
        p, // Define receita.
      ) =>
        p.itens.reduce(
          // Acumula valores.
          (n, i) => n + centavos(i.preco_unitario) * Number(i.quantidade), // Define callback.
          0, // Continua instrução.
        ); // Fecha estrutura.
      const faturamento = vendas.reduce((n, p) => n + receita(p), 0); // Acumula valores.
      const totalDespesas = gastos.reduce(
        // Acumula valores.
        (n, d) => n + Number(d.valor_centavos), // Define callback.
        0, // Continua instrução.
      ); // Fecha estrutura.
      const pagamentos = Object.fromEntries(
        // Define pagamentos.
        Object.keys(METODOS).map((m) => [m, 0]), // Transforma elementos.
      ); // Fecha estrutura.
      const produtos = new Map(); // Define produtos.
      const serie = new Map(); // Define serie.
      const bucket = (dia) => (periodo === "ano" ? dia.slice(0, 7) : dia); // Define bucket.
      function ponto(dia) {
        // Define ponto.
        const chave = bucket(dia); // Define chave.
        if (!serie.has(chave))
          // Verifica condição.
          serie.set(chave, { periodo: chave, faturamento: 0, despesas: 0 }); // Define valor.
        return serie.get(chave); // Retorna resultado.
      } // Fecha estrutura.
      for (
        // Percorre elementos.
        let d = new Date(inicio + "T00:00:00Z"); // Define d.
        d.toISOString().slice(0, 10) <= referencia; // Continua instrução.
        d.setUTCDate(d.getUTCDate() + 1) // Continua instrução.
        // Fecha estrutura.
      )
        ponto(d.toISOString().slice(0, 10)); // Continua instrução.
      let unidades = 0, // Define unidades.
        lanches = 0, // Atualiza valor.
        naoClassificados = 0; // Atualiza valor.
      for (const p of vendas) {
        // Percorre elementos.
        const metodo = Object.hasOwn(METODOS, p.pagamento) // Define metodo.
          ? p.pagamento // Seleciona valor.
          : "desconhecido"; // Seleciona valor.
        pagamentos[metodo] += receita(p); // Atualiza valor.
        ponto(p.dia).faturamento += receita(p); // Continua instrução.
        for (const i of p.itens) {
          // Percorre elementos.
          const qtd = Number(i.quantidade); // Define qtd.
          const tipo = classificar(i); // Define tipo.
          unidades += qtd; // Atualiza valor.
          if (tipo === "lanche") lanches += qtd; // Verifica condição.
          if (tipo === "desconhecido") naoClassificados += qtd; // Verifica condição.
          const chave = String(i.produto_id ?? i.nome ?? i.produto); // Define chave.
          const linha = produtos.get(chave) || {
            // Consulta valor.
            nome: i.nome || i.produto || "Produto sem nome", // Define nome.
            quantidade: 0, // Define quantidade.
            valor: 0, // Define valor.
          }; // Fecha estrutura.
          linha.quantidade += qtd; // Atualiza valor.
          linha.valor += centavos(i.preco_unitario) * qtd; // Atualiza valor.
          produtos.set(chave, linha); // Define valor.
        } // Fecha estrutura.
      } // Fecha estrutura.
      for (const gasto of gastos) // Percorre elementos.
        ponto(gasto.data).despesas += Number(gasto.valor_centavos); // Continua instrução.
      return [
        // Retorna resultado.
        periodo, // Continua instrução.
        {
          // Continua instrução.
          inicio, // Continua instrução.
          fim: referencia, // Define fim.
          pedidos: vendas.length, // Define pedidos.
          unidades, // Continua instrução.
          lanches, // Continua instrução.
          naoClassificados, // Continua instrução.
          pedidosSemItens: vendas.filter((p) => !p.itens.length).length, // Filtra elementos.
          faturamento, // Continua instrução.
          despesas: totalDespesas, // Define despesas.
          saldo: faturamento - totalDespesas, // Define saldo.
          ticketMedio: vendas.length // Define ticketMedio.
            ? Math.round(faturamento / vendas.length) // Seleciona valor.
            : 0, // Seleciona valor.
          pendentes: pendentes.length, // Define pendentes.
          valorPendente: pendentes.reduce((n, p) => n + receita(p), 0), // Acumula valores.
          pagamentos, // Continua instrução.
          produtos: [...produtos.values()].sort(
            // Ordena elementos.
            (
              a,
              b, // Define callback.
            ) => b.quantidade - a.quantidade || a.nome.localeCompare(b.nome), // Combina condições.
          ), // Fecha estrutura.
          gastos: [...gastos].sort(
            // Ordena elementos.
            (a, b) => b.data.localeCompare(a.data) || b.id - a.id, // Combina condições.
          ), // Fecha estrutura.
          serie: [...serie.values()], // Define serie.
        }, // Fecha estrutura.
      ]; // Fecha estrutura.
    }), // Fecha estrutura.
  ); // Fecha estrutura.
} // Fecha estrutura.
function validarDespesa(body, hoje = diaBrasil()) {
  // Define validarDespesa.
  const descricao = // Define descricao.
    typeof body?.descricao === "string" ? body.descricao.trim() : ""; // Continua instrução.
  const categoria = body?.categoria; // Define categoria.
  const data = body?.data; // Define data.
  const valor = String(body?.valor ?? ""); // Define valor.
  if (!descricao || descricao.length > 120)
    // Verifica condição.
    throw new Error("Informe uma descrição de até 120 caracteres."); // Lança erro.
  if (!CATEGORIAS_DESPESA.includes(categoria))
    // Verifica condição.
    throw new Error("Categoria inválida."); // Lança erro.
  if (!dataValida(data) || data > hoje)
    // Verifica condição.
    throw new Error("Informe uma data válida, sem ser futura."); // Lança erro.
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(valor) || centavos(valor) <= 0)
    // Verifica condição.
    throw new Error("Informe um valor positivo com até duas casas decimais."); // Lança erro.
  return { descricao, categoria, data, valor_centavos: centavos(valor) }; // Retorna resultado.
} // Fecha estrutura.
module.exports = {
  // Exporta módulo.
  diaBrasil, // Continua instrução.
  dataValida, // Continua instrução.
  limites, // Continua instrução.
  centavos, // Continua instrução.
  resumir, // Continua instrução.
  validarDespesa, // Continua instrução.
  METODOS, // Continua instrução.
  CATEGORIAS_DESPESA, // Continua instrução.
}; // Fecha estrutura.
