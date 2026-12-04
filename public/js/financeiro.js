"use strict"; // Ativa modo estrito.
(() => { // Define função de retorno.
  // Define função de retorno.
  const $ = (id) => document.getElementById(id); // Seleciona elemento da página.
  const brl = ( // Inicializa variável brl.
    c, // Define valor de brl.
  ) => // Define função de retorno.
    (Number(c) / 100).toLocaleString("pt-BR", { // Completa instrução do bloco.
      // Continua instrução em execução.
      style: "currency", // Define valor de style.
      currency: "BRL", // Define valor de currency.
    }); // Encerra estrutura de código.
  const numero = (n) => Number(n).toLocaleString("pt-BR"); // Define valor de numero.
  const dataBR = (d) => d.split("-").reverse().join("/"); // Define valor de dataBR.
  const labels = { // Inicializa variável labels.
    // Define valor de labels.
    dia: "Diário", // Define valor de dia.
    semana: "Semanal", // Define valor de semana.
    mes: "Mensal", // Define valor de mes.
    ano: "Anual", // Define valor de ano.
  }; // Encerra estrutura de código.
  let dados, // Define valor de dados.
    periodo = "dia", // Atualiza valor da variável.
    carregando = false; // Atualiza valor da variável.
  const referencia = $("fin-date"), // Define valor de referencia.
    form = $("fin-form"); // Atualiza valor da variável.
  const partes = new Intl.DateTimeFormat("en-CA", { // Inicializa variável partes.
    // Define valor de partes.
    timeZone: "America/Sao_Paulo", // Define valor de timeZone.
    year: "numeric", // Define valor de year.
    month: "2-digit", // Define valor de month.
    day: "2-digit", // Define valor de day.
  }).formatToParts(new Date()); // Continua instrução em execução.
  const hoje = ["year", "month", "day"] // Define valor de hoje.
    .map((t) => partes.find((p) => p.type === t).value) // Transforma elementos.
    .join("-"); // Une elementos da coleção.
  referencia.value = hoje; // Atualiza valor da variável.
  referencia.max = hoje; // Atualiza valor da variável.
  form.elements.data.value = hoje; // Atualiza valor da variável.
  form.elements.data.max = hoje; // Atualiza valor da variável.
  function node(tag, text, classe) { // Define função node.
    // Define valor de node.
    const n = document.createElement(tag); // Cria elemento elemento.
    if (text != null) n.textContent = text; // Verifica condição de execução.
    if (classe) n.className = classe; // Verifica condição de execução.
    return n; // Retorna resultado da operação.
  } // Encerra estrutura de código.
  async function api(url, options) { // Define função api.
    // Define valor de api.
    const r = await pixelFetch(url, { cache: "no-store", ...options }); // Envia requisição.
    if (r.status === 204) return null; // Verifica condição de execução.
    const body = await r.json(); // Processa dados em JSON.
    if (!r.ok) throw new Error(body.erro || "Erro na API"); // Verifica condição de execução.
    return body; // Retorna resultado da operação.
  } // Encerra estrutura de código.
  function erro(msg) { // Define função erro.
    // Define valor de erro.
    $("fin-error").textContent = msg; // Atualiza texto do elemento.
    $("fin-error").hidden = !msg; // Controla visibilidade do elemento.
  } // Encerra estrutura de código.
  function tabela(id, rows, colunas) { // Define função tabela.
    // Define valor de tabela.
    const tbody = $(id); // Define valor de tbody.
    tbody.replaceChildren(); // Continua instrução em execução.
    if (!rows.length) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      const tr = node("tr"), // Define valor de tr.
        td = node("td", "Nenhum registro neste período.", "fin-empty"); // Atualiza valor da variável.
      td.colSpan = colunas; // Atualiza valor da variável.
      tr.append(td); // Insere elemento.
      tbody.append(tr); // Insere elemento.
      return; // Retorna resultado da operação.
    } // Encerra estrutura de código.
    for (const cells of rows) { // Percorre elementos da coleção.
      // Percorre elementos.
      const tr = node("tr"); // Define valor de tr.
      for (const value of cells) { // Percorre elementos da coleção.
        // Percorre elementos.
        const td = node("td"); // Define valor de td.
        if (value instanceof HTMLElement) // Verifica condição antes de executar.
          td.append(value); // Verifica condição de execução.
        else td.textContent = value; // Executa alternativa da condição.
        tr.append(td); // Insere elemento.
      } // Encerra estrutura de código.
      tbody.append(tr); // Insere elemento.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
  function render() { // Define função render.
    // Define valor de render.
    if (!dados) return; // Verifica condição de execução.
    const res = dados.periodos[periodo]; // Define valor de res.
    $("fin-periods").replaceChildren(); // Continua instrução em execução.
    for (const [key, label] of Object.entries(labels)) { // Percorre elementos da coleção.
      // Percorre elementos.
      const p = dados.periodos[key], // Define valor de p.
        b = node("button", null, "fin-period"); // Atualiza valor da variável.
      b.type = "button"; // Atualiza valor da variável.
      b.setAttribute("aria-pressed", String(key === periodo)); // Continua instrução em execução.
      b.append( // Insere elemento na página.
        // Insere elemento.
        node("span", label, "fin-title"), // Continua instrução em execução.
        node("span", "Faturamento finalizado"), // Continua instrução em execução.
        node("strong", brl(p.faturamento)), // Continua instrução em execução.
        node("span", `Despesas: ${brl(p.despesas)}`), // Continua instrução em execução.
        node( // Completa instrução do bloco.
          // Continua instrução em execução.
          "span", // Define valor de texto.
          `Saldo: ${brl(p.saldo)}`, // Define valor de texto.
          p.saldo < 0 ? "fin-negative" : "fin-positive", // Continua instrução em execução.
        ), // Encerra estrutura de código.
        node( // Completa instrução do bloco.
          // Continua instrução em execução.
          "span", // Define valor de texto.
          `${numero(p.lanches)} lanches • ${numero(p.pedidos)} pedidos`, // Define valor de texto.
        ), // Encerra estrutura de código.
      ); // Encerra estrutura de código.
      b.addEventListener("click", () => { // Registra manipulador de evento.
        // Registra evento da interface.
        periodo = key; // Atualiza valor da variável.
        render(); // Continua instrução em execução.
        $("fin-periods").children[Object.keys(labels).indexOf(key)].focus(); // Continua instrução em execução.
      }); // Encerra estrutura de código.
      $("fin-periods").append(b); // Insere elemento.
    } // Encerra estrutura de código.
    $("fin-selected").textContent = `Visão ${labels[periodo].toLowerCase()}`; // Atualiza texto do elemento.
    $("fin-range").textContent = `${dataBR(res.inicio)} a ${dataBR(res.fim)}`; // Atualiza texto do elemento.
    $("fin-kpis").replaceChildren(); // Continua instrução em execução.
    const indicadores = [ // Inicializa variável indicadores.
      // Define valor de indicadores.
      ["Faturamento", brl(res.faturamento), "fin-positive"], // Continua instrução em execução.
      ["Despesas", brl(res.despesas), ""], // Continua instrução em execução.
      [ // Completa instrução do bloco.
        // Continua instrução em execução.
        "Saldo estimado", // Define valor de texto.
        brl(res.saldo), // Continua instrução em execução.
        res.saldo < 0 ? "fin-negative" : "fin-positive", // Continua instrução em execução.
      ], // Encerra estrutura de código.
      ["Lanches vendidos", numero(res.lanches), ""], // Continua instrução em execução.
      ["Pedidos finalizados", numero(res.pedidos), ""], // Continua instrução em execução.
      ["Unidades de produtos", numero(res.unidades), ""], // Continua instrução em execução.
      ["Ticket médio", brl(res.ticketMedio), ""], // Continua instrução em execução.
      [ // Completa instrução do bloco.
        // Continua instrução em execução.
        "Pedidos em andamento", // Define valor de texto.
        `${numero(res.pendentes)} • ${brl(res.valorPendente)}`, // Define valor de texto.
        "", // Define valor de texto.
      ], // Encerra estrutura de código.
    ]; // Encerra estrutura de código.
    for (const [label, value, cls] of indicadores) { // Percorre elementos da coleção.
      // Percorre elementos.
      const k = node("div", null, "fin-kpi"); // Define valor de k.
      k.append(node("span", label), node("strong", value, cls)); // Insere elemento.
      $("fin-kpis").append(k); // Insere elemento.
    } // Encerra estrutura de código.
    const max = Math.max( // Inicializa variável max.
      // Define valor de max.
      1, // Continua instrução em execução.
      ...res.serie.flatMap((p) => [p.faturamento, p.despesas]), // Expande dados.
    ); // Encerra estrutura de código.
    $("fin-chart").replaceChildren(); // Continua instrução em execução.
    for (const p of res.serie) { // Percorre elementos da coleção.
      // Percorre elementos.
      const row = node("div", null, "fin-chart-row"); // Define valor de row.
      row.append( // Insere elemento na página.
        // Insere elemento.
        node("span", p.periodo.split("-").slice(1).reverse().join("/")), // Continua instrução em execução.
      ); // Encerra estrutura de código.
      const bars = node("div", null, "fin-bars"); // Define valor de bars.
      for (const [key, cls] of [ // Percorre elementos da coleção.
        // Percorre elementos.
        ["faturamento", ""], // Continua instrução em execução.
        ["despesas", "expense"], // Continua instrução em execução.
      ]) { // Completa instrução do bloco.
        // Continua instrução em execução.
        const line = node("div", null, "fin-bar-line"), // Define valor de line.
          track = node("div", null, "fin-track"), // Atualiza valor da variável.
          fill = node("div", null, `fin-fill ${cls}`); // Atualiza valor da variável.
        fill.style.width = `${(p[key] / max) * 100}%`; // Atualiza valor da variável.
        track.append(fill); // Insere elemento.
        line.append(track, node("small", brl(p[key]))); // Insere elemento.
        bars.append(line); // Insere elemento.
      } // Encerra estrutura de código.
      row.append(bars); // Insere elemento.
      $("fin-chart").append(row); // Insere elemento.
    } // Encerra estrutura de código.
    $("fin-methods").replaceChildren(); // Continua instrução em execução.
    for (const [key, label] of Object.entries(dados.metodos)) { // Percorre elementos da coleção.
      // Percorre elementos.
      const row = node("div", null, "fin-method"); // Define valor de row.
      row.append(node("span", label), node("strong", brl(res.pagamentos[key]))); // Insere elemento.
      $("fin-methods").append(row); // Insere elemento.
    } // Encerra estrutura de código.
    tabela( // Completa instrução do bloco.
      // Continua instrução em execução.
      "fin-products", // Define valor de texto.
      res.produtos.map((p) => [p.nome, numero(p.quantidade), brl(p.valor)]), // Transforma elementos.
      3, // Continua instrução em execução.
    ); // Encerra estrutura de código.
    $("fin-classification").textContent = [ // Atualiza texto exibido.
      // Atualiza texto do elemento.
      res.naoClassificados // Continua instrução em execução.
        ? `${res.naoClassificados} unidades sem classificação de lanche (incluídas apenas no total de produtos).` // Seleciona elemento valor.
        : "", // Seleciona elemento valor.
      res.pedidosSemItens // Continua instrução em execução.
        ? `${res.pedidosSemItens} pedidos finalizados sem itens; valores incompletos.` // Seleciona elemento valor.
        : "", // Seleciona elemento valor.
    ] // Encerra estrutura de código.
      .filter(Boolean) // Filtra elementos.
      .join(" "); // Une elementos da coleção.
    tabela( // Completa instrução do bloco.
      // Continua instrução em execução.
      "fin-expenses", // Define valor de texto.
      res.gastos.map((g) => { // Transforma itens da coleção.
        // Transforma elementos.
        const b = node("button", "Excluir", "fin-small-btn"); // Define valor de b.
        b.type = "button"; // Atualiza valor da variável.
        b.addEventListener("click", async () => { // Registra manipulador de evento.
          // Registra evento da interface.
          if (!confirm(`Excluir a despesa "${g.descricao}"?`)) return; // Verifica condição de execução.
          b.disabled = true; // Atualiza valor da variável.
          try { // Inicia operação protegida.
            // Tenta executar a operação.
            await api(`/api/financeiro/despesas/${g.id}`, { method: "DELETE" }); // Aguarda conclusão da operação.
            $("fin-form-msg").textContent = "Despesa excluída."; // Atualiza texto do elemento.
            await carregar(); // Aguarda conclusão da operação.
          } catch (e) { // Trata falha da operação.
            // Trata erro da operação.
            erro(e.message); // Continua instrução em execução.
            b.disabled = false; // Atualiza valor da variável.
          } // Encerra estrutura de código.
        }); // Encerra estrutura de código.
        return [ // Retorna resultado da operação.
          // Retorna resultado da operação.
          g.descricao, // Continua instrução em execução.
          g.categoria, // Continua instrução em execução.
          dataBR(g.data), // Continua instrução em execução.
          brl(g.valor_centavos), // Continua instrução em execução.
          b, // Continua instrução em execução.
        ]; // Encerra estrutura de código.
      }), // Encerra estrutura de código.
      5, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
  async function carregar() { // Define função carregar.
    // Define valor de carregar.
    if (carregando) return; // Verifica condição de execução.
    carregando = true; // Atualiza valor da variável.
    $("fin-refresh").disabled = true; // Continua instrução em execução.
    referencia.disabled = true; // Atualiza valor da variável.
    erro(""); // Continua instrução em execução.
    try { // Inicia operação protegida.
      // Tenta executar a operação.
      dados = await api( // Atribui valor à variável.
        // Aguarda conclusão da operação.
        `/api/financeiro/resumo?data=${encodeURIComponent(referencia.value)}`, // Define valor de texto.
      ); // Encerra estrutura de código.
      $("fin-mode").textContent = // Atualiza texto do elemento.
        "Fonte: MySQL • Dados dos pedidos e despesas armazenados no banco."; // Define valor de texto.
      render(); // Continua instrução em execução.
      $("fin-summary").hidden = false; // Controla visibilidade do elemento.
    } catch (e) { // Trata falha da operação.
      // Trata erro da operação.
      dados = null; // Atualiza valor da variável.
      $("fin-summary").hidden = true; // Controla visibilidade do elemento.
      $("fin-mode").textContent = // Atualiza texto do elemento.
        "Não foi possível consultar a fonte de dados."; // Define valor de texto.
      erro(e.message); // Continua instrução em execução.
    } finally { // Executa limpeza da operação.
      // Finaliza operação.
      carregando = false; // Atualiza valor da variável.
      $("fin-refresh").disabled = false; // Continua instrução em execução.
      referencia.disabled = false; // Atualiza valor da variável.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
  form.addEventListener("submit", async (e) => { // Registra manipulador de evento.
    // Registra evento da interface.
    e.preventDefault(); // Impede ação padrão.
    const b = form.querySelector("button[type=submit]"); // Seleciona elemento da página.
    if (b.disabled) return; // Verifica condição de execução.
    b.disabled = true; // Atualiza valor da variável.
    erro(""); // Continua instrução em execução.
    $("fin-form-msg").textContent = ""; // Atualiza texto do elemento.
    try { // Inicia operação protegida.
      // Tenta executar a operação.
      await api("/api/financeiro/despesas", { // Aguarda conclusão da operação.
        // Aguarda conclusão da operação.
        method: "POST", // Define valor de method.
        headers: { "Content-Type": "application/json" }, // Define valor de headers.
        body: JSON.stringify(Object.fromEntries(new FormData(form))), // Serializa JSON.
      }); // Encerra estrutura de código.
      form.elements.descricao.value = ""; // Atualiza valor da variável.
      form.elements.valor.value = ""; // Atualiza valor da variável.
      $("fin-form-msg").textContent = // Atualiza texto do elemento.
        "Despesa registrada. Os valores foram atualizados."; // Define valor de texto.
      await carregar(); // Aguarda conclusão da operação.
    } catch (e) { // Trata falha da operação.
      // Trata erro da operação.
      erro(e.message); // Continua instrução em execução.
    } finally { // Executa limpeza da operação.
      // Finaliza operação.
      b.disabled = false; // Atualiza valor da variável.
    } // Encerra estrutura de código.
  }); // Encerra estrutura de código.
  $("fin-refresh").addEventListener("click", carregar); // Registra evento da interface.
  referencia.addEventListener("change", () => { // Registra manipulador de evento.
    // Registra evento da interface.
    if (referencia.value) carregar(); // Verifica condição de execução.
  }); // Encerra estrutura de código.
  carregar(); // Continua instrução em execução.
})(); // Executa função.
