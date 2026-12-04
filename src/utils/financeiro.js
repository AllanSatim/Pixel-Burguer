"use strict"; // Ativa modo estrito.

const catalogo = require("./catalogo-referencia.json"); // Importa dependência do módulo.
const categorias = new Map(catalogo.map((p) => [p.nome, p.categoria])); // Transforma elementos.
const kidsLanches = new Set([ // Inicializa variável kidsLanches.
  // Define valor de kidsLanches.
  "Bloco Craft", // Define valor de texto.
  "Combo Creeper Crunch", // Define valor de texto.
  "X-Player Verde", // Define valor de texto.
  "Play Power Azul", // Define valor de texto.
  "Super Hero Smash", // Define valor de texto.
  "Aranha Burger", // Define valor de texto.
  "Kart Turbo", // Define valor de texto.
  "Combo Mini Boss", // Define valor de texto.
]); // Encerra estrutura de código.
const FUSO = "America/Sao_Paulo"; // Define valor de FUSO.
const METODOS = { // Inicializa variável METODOS.
  // Define valor de METODOS.
  pix: "Pix (demo)", // Define valor de pix.
  cash: "Dinheiro", // Define valor de cash.
  credit: "Crédito", // Define valor de credit.
  debit: "Débito", // Define valor de debit.
  desconhecido: "Não informado", // Define valor de desconhecido.
}; // Encerra estrutura de código.
const CATEGORIAS_DESPESA = [ // Inicializa variável CATEGORIAS_DESPESA.
  // Define valor de CATEGORIAS_DESPESA.
  "Ingredientes", // Define valor de texto.
  "Embalagens", // Define valor de texto.
  "Contas e aluguel", // Define valor de texto.
  "Equipe", // Define valor de texto.
  "Outros", // Define valor de texto.
]; // Encerra estrutura de código.

function diaBrasil(data = new Date()) { // Define função diaBrasil.
  // Define valor de diaBrasil.
  const partes = new Intl.DateTimeFormat("en-CA", { // Inicializa variável partes.
    // Define valor de partes.
    timeZone: FUSO, // Define valor de timeZone.
    year: "numeric", // Define valor de year.
    month: "2-digit", // Define valor de month.
    day: "2-digit", // Define valor de day.
  }).formatToParts(new Date(data)); // Continua instrução em execução.
  const obter = (t) => partes.find((p) => p.type === t).value; // Localiza elemento.
  return `${obter("year")}-${obter("month")}-${obter("day")}`; // Retorna resultado da operação.
} // Encerra estrutura de código.
function dataValida(dia) { // Define função dataValida.
  // Define valor de dataValida.
  if ( // Verifica condição antes de executar.
    // Verifica condição de execução.
    typeof dia !== "string" || // Combina condições da expressão.
    !/^\d{4}-\d{2}-\d{2}$/.test(dia) || // Combina condições da expressão.
    dia < "1900-01-01" // Continua instrução em execução.
  ) // Encerra estrutura de código.
    // Encerra estrutura de código.
    return false; // Retorna resultado da operação.
  const data = new Date(`${dia}T00:00:00Z`); // Define valor de data.
  return ( // Retorna resultado da operação.
    // Retorna resultado da operação.
    Number.isFinite(data.getTime()) && data.toISOString().slice(0, 10) === dia // Combina condições da expressão.
  ); // Encerra estrutura de código.
} // Encerra estrutura de código.
function limites(referencia) { // Define função limites.
  // Define valor de limites.
  if (!dataValida(referencia)) throw new Error("Data inválida"); // Verifica condição de execução.
  const segunda = new Date(`${referencia}T00:00:00Z`); // Define valor de segunda.
  segunda.setUTCDate(segunda.getUTCDate() - ((segunda.getUTCDay() + 6) % 7)); // Continua instrução em execução.
  return { // Retorna resultado da operação.
    // Retorna resultado da operação.
    dia: referencia, // Define valor de dia.
    semana: segunda.toISOString().slice(0, 10), // Define valor de semana.
    mes: referencia.slice(0, 7) + "-01", // Define valor de mes.
    ano: referencia.slice(0, 4) + "-01-01", // Define valor de ano.
  }; // Encerra estrutura de código.
} // Encerra estrutura de código.
function centavos(valor) { // Define função centavos.
  // Define valor de centavos.
  const n = Number(valor); // Define valor de n.
  if (!Number.isFinite(n) || n < 0) // Verifica condição antes de executar.
    // Verifica condição de execução.
    throw new Error("Valor monetário inválido nos dados"); // Lança erro.
  const c = Math.round(n * 100); // Define valor de c.
  if (!Number.isSafeInteger(c)) // Verifica condição antes de executar.
    // Verifica condição de execução.
    throw new Error("Valor monetário excede o limite"); // Lança erro.
  return c; // Retorna resultado da operação.
} // Encerra estrutura de código.
function classificar(item) { // Define função classificar.
  // Define valor de classificar.
  const nome = item.nome || item.produto || ""; // Define valor de nome.
  const categoria = String(item.categoria || categorias.get(nome) || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); // Consulta valor.
  if (categoria === "hamburgueres" || categoria === "combos") return "lanche"; // Verifica condição de execução.
  if (categoria === "kids" && kidsLanches.has(nome)) return "lanche"; // Verifica condição de execução.
  if (categoria === "kids" && categorias.has(nome)) return "outro"; // Verifica condição de execução.
  if (["acompanhamentos", "bebidas", "sobremesas"].includes(categoria)) // Verifica condição antes de executar.
    // Verifica condição de execução.
    return "outro"; // Retorna resultado da operação.
  return "desconhecido"; // Retorna resultado da operação.
} // Encerra estrutura de código.
function resumir(pedidos, despesas, referencia) { // Define função resumir.
  // Define valor de resumir.
  const periodos = limites(referencia); // Define valor de periodos.
  return Object.fromEntries( // Retorna resultado da operação.
    // Retorna resultado da operação.
    Object.entries(periodos).map(([periodo, inicio]) => { // Transforma itens da coleção.
      // Transforma elementos.
      const vendas = pedidos.filter( // Inicializa variável vendas.
        // Filtra elementos.
        ( // Completa instrução do bloco.
          p, // Define função de retorno.
        ) => // Define função de retorno.
          p.dia >= inicio && p.dia <= referencia && p.status === "Finalizado", // Combina condições da expressão.
      ); // Encerra estrutura de código.
      const pendentes = pedidos.filter( // Inicializa variável pendentes.
        // Filtra elementos.
        ( // Completa instrução do bloco.
          p, // Define função de retorno.
        ) => // Define função de retorno.
          p.dia >= inicio && // Combina condições da expressão.
          p.dia <= referencia && // Combina condições da expressão.
          ["Recebido", "Em Preparo", "Pronto"].includes(p.status), // Continua instrução em execução.
      ); // Encerra estrutura de código.
      const gastos = despesas.filter( // Inicializa variável gastos.
        // Filtra elementos.
        (d) => d.data >= inicio && d.data <= referencia, // Combina condições da expressão.
      ); // Encerra estrutura de código.
      const receita = ( // Inicializa variável receita.
        p, // Define valor de receita.
      ) => // Define função de retorno.
        p.itens.reduce( // Acumula valores da coleção.
          // Acumula valores.
          (n, i) => n + centavos(i.preco_unitario) * Number(i.quantidade), // Define função de retorno.
          0, // Continua instrução em execução.
        ); // Encerra estrutura de código.
      const faturamento = vendas.reduce((n, p) => n + receita(p), 0); // Acumula valores.
      const totalDespesas = gastos.reduce( // Inicializa variável totalDespesas.
        // Acumula valores.
        (n, d) => n + Number(d.valor_centavos), // Define função de retorno.
        0, // Continua instrução em execução.
      ); // Encerra estrutura de código.
      const pagamentos = Object.fromEntries( // Inicializa variável pagamentos.
        // Define valor de pagamentos.
        Object.keys(METODOS).map((m) => [m, 0]), // Transforma elementos.
      ); // Encerra estrutura de código.
      const produtos = new Map(); // Define valor de produtos.
      const serie = new Map(); // Define valor de serie.
      const bucket = (dia) => (periodo === "ano" ? dia.slice(0, 7) : dia); // Define valor de bucket.
      function ponto(dia) { // Define função ponto.
        // Define valor de ponto.
        const chave = bucket(dia); // Define valor de chave.
        if (!serie.has(chave)) // Verifica condição antes de executar.
          // Verifica condição de execução.
          serie.set(chave, { periodo: chave, faturamento: 0, despesas: 0 }); // Define valor de valor.
        return serie.get(chave); // Retorna resultado da operação.
      } // Encerra estrutura de código.
      for ( // Percorre elementos da coleção.
        // Percorre elementos.
        let d = new Date(inicio + "T00:00:00Z"); // Define valor de d.
        d.toISOString().slice(0, 10) <= referencia; // Continua instrução em execução.
        d.setUTCDate(d.getUTCDate() + 1) // Continua instrução em execução.
        // Encerra estrutura de código.
      ) // Encerra estrutura de código.
        ponto(d.toISOString().slice(0, 10)); // Continua instrução em execução.
      let unidades = 0, // Define valor de unidades.
        lanches = 0, // Atualiza valor da variável.
        naoClassificados = 0; // Atualiza valor da variável.
      for (const p of vendas) { // Percorre elementos da coleção.
        // Percorre elementos.
        const metodo = Object.hasOwn(METODOS, p.pagamento) // Define valor de metodo.
          ? p.pagamento // Seleciona elemento valor.
          : "desconhecido"; // Seleciona elemento valor.
        pagamentos[metodo] += receita(p); // Atualiza valor da variável.
        ponto(p.dia).faturamento += receita(p); // Continua instrução em execução.
        for (const i of p.itens) { // Percorre elementos da coleção.
          // Percorre elementos.
          const qtd = Number(i.quantidade); // Define valor de qtd.
          const tipo = classificar(i); // Define valor de tipo.
          unidades += qtd; // Atualiza valor da variável.
          if (tipo === "lanche") lanches += qtd; // Verifica condição de execução.
          if (tipo === "desconhecido") naoClassificados += qtd; // Verifica condição de execução.
          const chave = String(i.produto_id ?? i.nome ?? i.produto); // Define valor de chave.
          const linha = produtos.get(chave) || { // Inicializa variável linha.
            // Consulta valor.
            nome: i.nome || i.produto || "Produto sem nome", // Define valor de nome.
            quantidade: 0, // Define valor de quantidade.
            valor: 0, // Define valor de valor.
          }; // Encerra estrutura de código.
          linha.quantidade += qtd; // Atualiza valor da variável.
          linha.valor += centavos(i.preco_unitario) * qtd; // Atualiza valor da variável.
          produtos.set(chave, linha); // Define valor de valor.
        } // Encerra estrutura de código.
      } // Encerra estrutura de código.
      for (const gasto of gastos) // Percorre elementos.
        ponto(gasto.data).despesas += Number(gasto.valor_centavos); // Continua instrução em execução.
      return [ // Retorna resultado da operação.
        // Retorna resultado da operação.
        periodo, // Continua instrução em execução.
        { // Completa instrução do bloco.
          // Continua instrução em execução.
          inicio, // Continua instrução em execução.
          fim: referencia, // Define valor de fim.
          pedidos: vendas.length, // Define valor de pedidos.
          unidades, // Continua instrução em execução.
          lanches, // Continua instrução em execução.
          naoClassificados, // Continua instrução em execução.
          pedidosSemItens: vendas.filter((p) => !p.itens.length).length, // Filtra elementos.
          faturamento, // Continua instrução em execução.
          despesas: totalDespesas, // Define valor de despesas.
          saldo: faturamento - totalDespesas, // Define valor de saldo.
          ticketMedio: vendas.length // Define valor de ticketMedio.
            ? Math.round(faturamento / vendas.length) // Seleciona elemento valor.
            : 0, // Seleciona elemento valor.
          pendentes: pendentes.length, // Define valor de pendentes.
          valorPendente: pendentes.reduce((n, p) => n + receita(p), 0), // Acumula valores.
          pagamentos, // Continua instrução em execução.
          produtos: [...produtos.values()].sort( // Define propriedade produtos.
            // Ordena elementos.
            ( // Completa instrução do bloco.
              a, // Completa instrução do bloco.
              b, // Define função de retorno.
            ) => b.quantidade - a.quantidade || a.nome.localeCompare(b.nome), // Combina condições da expressão.
          ), // Encerra estrutura de código.
          gastos: [...gastos].sort( // Define propriedade gastos.
            // Ordena elementos.
            (a, b) => b.data.localeCompare(a.data) || b.id - a.id, // Combina condições da expressão.
          ), // Encerra estrutura de código.
          serie: [...serie.values()], // Define valor de serie.
        }, // Encerra estrutura de código.
      ]; // Encerra estrutura de código.
    }), // Encerra estrutura de código.
  ); // Encerra estrutura de código.
} // Encerra estrutura de código.
function validarDespesa(body, hoje = diaBrasil()) { // Define função validarDespesa.
  // Define valor de validarDespesa.
  const descricao = // Define valor de descricao.
    typeof body?.descricao === "string" ? body.descricao.trim() : ""; // Continua instrução em execução.
  const categoria = body?.categoria; // Define valor de categoria.
  const data = body?.data; // Define valor de data.
  const valor = String(body?.valor ?? ""); // Define valor de valor.
  if (!descricao || descricao.length > 120) // Verifica condição antes de executar.
    // Verifica condição de execução.
    throw new Error("Informe uma descrição de até 120 caracteres."); // Lança erro.
  if (!CATEGORIAS_DESPESA.includes(categoria)) // Verifica condição antes de executar.
    // Verifica condição de execução.
    throw new Error("Categoria inválida."); // Lança erro.
  if (!dataValida(data) || data > hoje) // Verifica condição antes de executar.
    // Verifica condição de execução.
    throw new Error("Informe uma data válida, sem ser futura."); // Lança erro.
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(valor) || centavos(valor) <= 0) // Verifica condição antes de executar.
    // Verifica condição de execução.
    throw new Error("Informe um valor positivo com até duas casas decimais."); // Lança erro.
  return { descricao, categoria, data, valor_centavos: centavos(valor) }; // Retorna resultado da operação.
} // Encerra estrutura de código.
module.exports = { // Exporta funcionalidades do módulo.
  // Exporta módulo.
  diaBrasil, // Continua instrução em execução.
  dataValida, // Continua instrução em execução.
  limites, // Continua instrução em execução.
  centavos, // Continua instrução em execução.
  resumir, // Continua instrução em execução.
  validarDespesa, // Continua instrução em execução.
  METODOS, // Continua instrução em execução.
  CATEGORIAS_DESPESA, // Continua instrução em execução.
}; // Encerra estrutura de código.
