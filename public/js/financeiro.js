"use strict"; // Ativa modo estrito.
(() => {
  // Define callback.
  const $ = (id) => document.getElementById(id); // Seleciona elemento.
  const brl = (
    c, // Define brl.
  ) =>
    (Number(c) / 100).toLocaleString("pt-BR", {
      // Continua instrução.
      style: "currency", // Define style.
      currency: "BRL", // Define currency.
    }); // Fecha estrutura.
  const numero = (n) => Number(n).toLocaleString("pt-BR"); // Define numero.
  const dataBR = (d) => d.split("-").reverse().join("/"); // Define dataBR.
  const labels = {
    // Define labels.
    dia: "Diário", // Define dia.
    semana: "Semanal", // Define semana.
    mes: "Mensal", // Define mes.
    ano: "Anual", // Define ano.
  }; // Fecha estrutura.
  let dados, // Define dados.
    periodo = "dia", // Atualiza valor.
    carregando = false; // Atualiza valor.
  const referencia = $("fin-date"), // Define referencia.
    form = $("fin-form"); // Atualiza valor.
  const partes = new Intl.DateTimeFormat("en-CA", {
    // Define partes.
    timeZone: "America/Sao_Paulo", // Define timeZone.
    year: "numeric", // Define year.
    month: "2-digit", // Define month.
    day: "2-digit", // Define day.
  }).formatToParts(new Date()); // Continua instrução.
  const hoje = ["year", "month", "day"] // Define hoje.
    .map((t) => partes.find((p) => p.type === t).value) // Transforma elementos.
    .join("-"); // Encadeia join.
  referencia.value = hoje; // Atualiza valor.
  referencia.max = hoje; // Atualiza valor.
  form.elements.data.value = hoje; // Atualiza valor.
  form.elements.data.max = hoje; // Atualiza valor.
  function node(tag, text, classe) {
    // Define node.
    const n = document.createElement(tag); // Cria elemento.
    if (text != null) n.textContent = text; // Verifica condição.
    if (classe) n.className = classe; // Verifica condição.
    return n; // Retorna resultado.
  } // Fecha estrutura.
  async function api(url, options) {
    // Define api.
    const r = await pixelFetch(url, { cache: "no-store", ...options }); // Envia requisição.
    if (r.status === 204) return null; // Verifica condição.
    const body = await r.json(); // Processa JSON.
    if (!r.ok) throw new Error(body.erro || "Erro na API"); // Verifica condição.
    return body; // Retorna resultado.
  } // Fecha estrutura.
  function erro(msg) {
    // Define erro.
    $("fin-error").textContent = msg; // Atualiza texto.
    $("fin-error").hidden = !msg; // Controla visibilidade.
  } // Fecha estrutura.
  function tabela(id, rows, colunas) {
    // Define tabela.
    const tbody = $(id); // Define tbody.
    tbody.replaceChildren(); // Continua instrução.
    if (!rows.length) {
      // Verifica condição.
      const tr = node("tr"), // Define tr.
        td = node("td", "Nenhum registro neste período.", "fin-empty"); // Atualiza valor.
      td.colSpan = colunas; // Atualiza valor.
      tr.append(td); // Insere elemento.
      tbody.append(tr); // Insere elemento.
      return; // Retorna resultado.
    } // Fecha estrutura.
    for (const cells of rows) {
      // Percorre elementos.
      const tr = node("tr"); // Define tr.
      for (const value of cells) {
        // Percorre elementos.
        const td = node("td"); // Define td.
        if (value instanceof HTMLElement)
          td.append(value); // Verifica condição.
        else td.textContent = value; // Executa alternativa.
        tr.append(td); // Insere elemento.
      } // Fecha estrutura.
      tbody.append(tr); // Insere elemento.
    } // Fecha estrutura.
  } // Fecha estrutura.
  function render() {
    // Define render.
    if (!dados) return; // Verifica condição.
    const res = dados.periodos[periodo]; // Define res.
    $("fin-periods").replaceChildren(); // Continua instrução.
    for (const [key, label] of Object.entries(labels)) {
      // Percorre elementos.
      const p = dados.periodos[key], // Define p.
        b = node("button", null, "fin-period"); // Atualiza valor.
      b.type = "button"; // Atualiza valor.
      b.setAttribute("aria-pressed", String(key === periodo)); // Continua instrução.
      b.append(
        // Insere elemento.
        node("span", label, "fin-title"), // Continua instrução.
        node("span", "Faturamento finalizado"), // Continua instrução.
        node("strong", brl(p.faturamento)), // Continua instrução.
        node("span", `Despesas: ${brl(p.despesas)}`), // Continua instrução.
        node(
          // Continua instrução.
          "span", // Define texto.
          `Saldo: ${brl(p.saldo)}`, // Define texto.
          p.saldo < 0 ? "fin-negative" : "fin-positive", // Continua instrução.
        ), // Fecha estrutura.
        node(
          // Continua instrução.
          "span", // Define texto.
          `${numero(p.lanches)} lanches • ${numero(p.pedidos)} pedidos`, // Define texto.
        ), // Fecha estrutura.
      ); // Fecha estrutura.
      b.addEventListener("click", () => {
        // Registra evento.
        periodo = key; // Atualiza valor.
        render(); // Continua instrução.
        $("fin-periods").children[Object.keys(labels).indexOf(key)].focus(); // Continua instrução.
      }); // Fecha estrutura.
      $("fin-periods").append(b); // Insere elemento.
    } // Fecha estrutura.
    $("fin-selected").textContent = `Visão ${labels[periodo].toLowerCase()}`; // Atualiza texto.
    $("fin-range").textContent = `${dataBR(res.inicio)} a ${dataBR(res.fim)}`; // Atualiza texto.
    $("fin-kpis").replaceChildren(); // Continua instrução.
    const indicadores = [
      // Define indicadores.
      ["Faturamento", brl(res.faturamento), "fin-positive"], // Continua instrução.
      ["Despesas", brl(res.despesas), ""], // Continua instrução.
      [
        // Continua instrução.
        "Saldo estimado", // Define texto.
        brl(res.saldo), // Continua instrução.
        res.saldo < 0 ? "fin-negative" : "fin-positive", // Continua instrução.
      ], // Fecha estrutura.
      ["Lanches vendidos", numero(res.lanches), ""], // Continua instrução.
      ["Pedidos finalizados", numero(res.pedidos), ""], // Continua instrução.
      ["Unidades de produtos", numero(res.unidades), ""], // Continua instrução.
      ["Ticket médio", brl(res.ticketMedio), ""], // Continua instrução.
      [
        // Continua instrução.
        "Pedidos em andamento", // Define texto.
        `${numero(res.pendentes)} • ${brl(res.valorPendente)}`, // Define texto.
        "", // Define texto.
      ], // Fecha estrutura.
    ]; // Fecha estrutura.
    for (const [label, value, cls] of indicadores) {
      // Percorre elementos.
      const k = node("div", null, "fin-kpi"); // Define k.
      k.append(node("span", label), node("strong", value, cls)); // Insere elemento.
      $("fin-kpis").append(k); // Insere elemento.
    } // Fecha estrutura.
    const max = Math.max(
      // Define max.
      1, // Continua instrução.
      ...res.serie.flatMap((p) => [p.faturamento, p.despesas]), // Expande dados.
    ); // Fecha estrutura.
    $("fin-chart").replaceChildren(); // Continua instrução.
    for (const p of res.serie) {
      // Percorre elementos.
      const row = node("div", null, "fin-chart-row"); // Define row.
      row.append(
        // Insere elemento.
        node("span", p.periodo.split("-").slice(1).reverse().join("/")), // Continua instrução.
      ); // Fecha estrutura.
      const bars = node("div", null, "fin-bars"); // Define bars.
      for (const [key, cls] of [
        // Percorre elementos.
        ["faturamento", ""], // Continua instrução.
        ["despesas", "expense"], // Continua instrução.
      ]) {
        // Continua instrução.
        const line = node("div", null, "fin-bar-line"), // Define line.
          track = node("div", null, "fin-track"), // Atualiza valor.
          fill = node("div", null, `fin-fill ${cls}`); // Atualiza valor.
        fill.style.width = `${(p[key] / max) * 100}%`; // Atualiza valor.
        track.append(fill); // Insere elemento.
        line.append(track, node("small", brl(p[key]))); // Insere elemento.
        bars.append(line); // Insere elemento.
      } // Fecha estrutura.
      row.append(bars); // Insere elemento.
      $("fin-chart").append(row); // Insere elemento.
    } // Fecha estrutura.
    $("fin-methods").replaceChildren(); // Continua instrução.
    for (const [key, label] of Object.entries(dados.metodos)) {
      // Percorre elementos.
      const row = node("div", null, "fin-method"); // Define row.
      row.append(node("span", label), node("strong", brl(res.pagamentos[key]))); // Insere elemento.
      $("fin-methods").append(row); // Insere elemento.
    } // Fecha estrutura.
    tabela(
      // Continua instrução.
      "fin-products", // Define texto.
      res.produtos.map((p) => [p.nome, numero(p.quantidade), brl(p.valor)]), // Transforma elementos.
      3, // Continua instrução.
    ); // Fecha estrutura.
    $("fin-classification").textContent = [
      // Atualiza texto.
      res.naoClassificados // Continua instrução.
        ? `${res.naoClassificados} unidades sem classificação de lanche (incluídas apenas no total de produtos).` // Seleciona valor.
        : "", // Seleciona valor.
      res.pedidosSemItens // Continua instrução.
        ? `${res.pedidosSemItens} pedidos finalizados sem itens; valores incompletos.` // Seleciona valor.
        : "", // Seleciona valor.
    ] // Fecha estrutura.
      .filter(Boolean) // Filtra elementos.
      .join(" "); // Encadeia join.
    tabela(
      // Continua instrução.
      "fin-expenses", // Define texto.
      res.gastos.map((g) => {
        // Transforma elementos.
        const b = node("button", "Excluir", "fin-small-btn"); // Define b.
        b.type = "button"; // Atualiza valor.
        b.addEventListener("click", async () => {
          // Registra evento.
          if (!confirm(`Excluir a despesa "${g.descricao}"?`)) return; // Verifica condição.
          b.disabled = true; // Atualiza valor.
          try {
            // Tenta operação.
            await api(`/api/financeiro/despesas/${g.id}`, { method: "DELETE" }); // Aguarda operação.
            $("fin-form-msg").textContent = "Despesa excluída."; // Atualiza texto.
            await carregar(); // Aguarda operação.
          } catch (e) {
            // Trata erro.
            erro(e.message); // Continua instrução.
            b.disabled = false; // Atualiza valor.
          } // Fecha estrutura.
        }); // Fecha estrutura.
        return [
          // Retorna resultado.
          g.descricao, // Continua instrução.
          g.categoria, // Continua instrução.
          dataBR(g.data), // Continua instrução.
          brl(g.valor_centavos), // Continua instrução.
          b, // Continua instrução.
        ]; // Fecha estrutura.
      }), // Fecha estrutura.
      5, // Continua instrução.
    ); // Fecha estrutura.
  } // Fecha estrutura.
  async function carregar() {
    // Define carregar.
    if (carregando) return; // Verifica condição.
    carregando = true; // Atualiza valor.
    $("fin-refresh").disabled = true; // Continua instrução.
    referencia.disabled = true; // Atualiza valor.
    erro(""); // Continua instrução.
    try {
      // Tenta operação.
      dados = await api(
        // Aguarda operação.
        `/api/financeiro/resumo?data=${encodeURIComponent(referencia.value)}`, // Define texto.
      ); // Fecha estrutura.
      $("fin-mode").textContent = // Atualiza texto.
        "Fonte: MySQL • Dados dos pedidos e despesas armazenados no banco."; // Define texto.
      render(); // Continua instrução.
      $("fin-summary").hidden = false; // Controla visibilidade.
    } catch (e) {
      // Trata erro.
      dados = null; // Atualiza valor.
      $("fin-summary").hidden = true; // Controla visibilidade.
      $("fin-mode").textContent = // Atualiza texto.
        "Não foi possível consultar a fonte de dados."; // Define texto.
      erro(e.message); // Continua instrução.
    } finally {
      // Finaliza operação.
      carregando = false; // Atualiza valor.
      $("fin-refresh").disabled = false; // Continua instrução.
      referencia.disabled = false; // Atualiza valor.
    } // Fecha estrutura.
  } // Fecha estrutura.
  form.addEventListener("submit", async (e) => {
    // Registra evento.
    e.preventDefault(); // Impede ação padrão.
    const b = form.querySelector("button[type=submit]"); // Seleciona elemento.
    if (b.disabled) return; // Verifica condição.
    b.disabled = true; // Atualiza valor.
    erro(""); // Continua instrução.
    $("fin-form-msg").textContent = ""; // Atualiza texto.
    try {
      // Tenta operação.
      await api("/api/financeiro/despesas", {
        // Aguarda operação.
        method: "POST", // Define method.
        headers: { "Content-Type": "application/json" }, // Define headers.
        body: JSON.stringify(Object.fromEntries(new FormData(form))), // Serializa JSON.
      }); // Fecha estrutura.
      form.elements.descricao.value = ""; // Atualiza valor.
      form.elements.valor.value = ""; // Atualiza valor.
      $("fin-form-msg").textContent = // Atualiza texto.
        "Despesa registrada. Os valores foram atualizados."; // Define texto.
      await carregar(); // Aguarda operação.
    } catch (e) {
      // Trata erro.
      erro(e.message); // Continua instrução.
    } finally {
      // Finaliza operação.
      b.disabled = false; // Atualiza valor.
    } // Fecha estrutura.
  }); // Fecha estrutura.
  $("fin-refresh").addEventListener("click", carregar); // Registra evento.
  referencia.addEventListener("change", () => {
    // Registra evento.
    if (referencia.value) carregar(); // Verifica condição.
  }); // Fecha estrutura.
  carregar(); // Continua instrução.
})(); // Executa função.
