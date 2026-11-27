"use strict";
// Consome a API administrativa; todos os cálculos de valores são realizados no servidor.
(() => {
  const $ = (id) => document.getElementById(id);
  const brl = (c) =>
    (Number(c) / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  const numero = (n) => Number(n).toLocaleString("pt-BR");
  const dataBR = (d) => d.split("-").reverse().join("/");
  const labels = {
    dia: "Diário",
    semana: "Semanal",
    mes: "Mensal",
    ano: "Anual",
  };
  let dados,
    periodo = "dia",
    carregando = false;
  const referencia = $("fin-date"),
    form = $("fin-form");
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const hoje = ["year", "month", "day"]
    .map((t) => partes.find((p) => p.type === t).value)
    .join("-");
  referencia.value = hoje;
  referencia.max = hoje;
  form.elements.data.value = hoje;
  form.elements.data.max = hoje;
  function node(tag, text, classe) {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (classe) n.className = classe;
    return n;
  }
  async function api(url, options) {
    const r = await fetch(url, { cache: "no-store", ...options });
    if (r.status === 204) return null;
    const body = await r.json();
    if (!r.ok) throw new Error(body.erro || "Erro na API");
    return body;
  }
  function erro(msg) {
    $("fin-error").textContent = msg;
    $("fin-error").hidden = !msg;
  }
  function tabela(id, rows, colunas) {
    const tbody = $(id);
    tbody.replaceChildren();
    if (!rows.length) {
      const tr = node("tr"),
        td = node("td", "Nenhum registro neste período.", "fin-empty");
      td.colSpan = colunas;
      tr.append(td);
      tbody.append(tr);
      return;
    }
    for (const cells of rows) {
      const tr = node("tr");
      for (const value of cells) {
        const td = node("td");
        if (value instanceof HTMLElement) td.append(value);
        else td.textContent = value;
        tr.append(td);
      }
      tbody.append(tr);
    }
  }
  function render() {
    if (!dados) return;
    const res = dados.periodos[periodo];
    $("fin-periods").replaceChildren();
    for (const [key, label] of Object.entries(labels)) {
      const p = dados.periodos[key],
        b = node("button", null, "fin-period");
      b.type = "button";
      b.setAttribute("aria-pressed", String(key === periodo));
      b.append(
        node("span", label, "fin-title"),
        node("span", "Faturamento finalizado"),
        node("strong", brl(p.faturamento)),
        node("span", `Despesas: ${brl(p.despesas)}`),
        node(
          "span",
          `Saldo: ${brl(p.saldo)}`,
          p.saldo < 0 ? "fin-negative" : "fin-positive",
        ),
        node(
          "span",
          `${numero(p.lanches)} lanches • ${numero(p.pedidos)} pedidos`,
        ),
      );
      b.addEventListener("click", () => {
        periodo = key;
        render();
        $("fin-periods").children[Object.keys(labels).indexOf(key)].focus();
      });
      $("fin-periods").append(b);
    }
    $("fin-selected").textContent = `Visão ${labels[periodo].toLowerCase()}`;
    $("fin-range").textContent = `${dataBR(res.inicio)} a ${dataBR(res.fim)}`;
    $("fin-kpis").replaceChildren();
    const indicadores = [
      ["Faturamento", brl(res.faturamento), "fin-positive"],
      ["Despesas", brl(res.despesas), ""],
      [
        "Saldo estimado",
        brl(res.saldo),
        res.saldo < 0 ? "fin-negative" : "fin-positive",
      ],
      ["Lanches vendidos", numero(res.lanches), ""],
      ["Pedidos finalizados", numero(res.pedidos), ""],
      ["Unidades de produtos", numero(res.unidades), ""],
      ["Ticket médio", brl(res.ticketMedio), ""],
      [
        "Pedidos em andamento",
        `${numero(res.pendentes)} • ${brl(res.valorPendente)}`,
        "",
      ],
    ];
    for (const [label, value, cls] of indicadores) {
      const k = node("div", null, "fin-kpi");
      k.append(node("span", label), node("strong", value, cls));
      $("fin-kpis").append(k);
    }
    const max = Math.max(
      1,
      ...res.serie.flatMap((p) => [p.faturamento, p.despesas]),
    );
    $("fin-chart").replaceChildren();
    for (const p of res.serie) {
      const row = node("div", null, "fin-chart-row");
      row.append(
        node("span", p.periodo.split("-").slice(1).reverse().join("/")),
      );
      const bars = node("div", null, "fin-bars");
      for (const [key, cls] of [
        ["faturamento", ""],
        ["despesas", "expense"],
      ]) {
        const line = node("div", null, "fin-bar-line"),
          track = node("div", null, "fin-track"),
          fill = node("div", null, `fin-fill ${cls}`);
        fill.style.width = `${(p[key] / max) * 100}%`;
        track.append(fill);
        line.append(track, node("small", brl(p[key])));
        bars.append(line);
      }
      row.append(bars);
      $("fin-chart").append(row);
    }
    $("fin-methods").replaceChildren();
    for (const [key, label] of Object.entries(dados.metodos)) {
      const row = node("div", null, "fin-method");
      row.append(node("span", label), node("strong", brl(res.pagamentos[key])));
      $("fin-methods").append(row);
    }
    tabela(
      "fin-products",
      res.produtos.map((p) => [p.nome, numero(p.quantidade), brl(p.valor)]),
      3,
    );
    $("fin-classification").textContent = [
      res.naoClassificados
        ? `${res.naoClassificados} unidades sem classificação de lanche (incluídas apenas no total de produtos).`
        : "",
      res.pedidosSemItens
        ? `${res.pedidosSemItens} pedidos finalizados sem itens; valores incompletos.`
        : "",
    ]
      .filter(Boolean)
      .join(" ");
    tabela(
      "fin-expenses",
      res.gastos.map((g) => {
        const b = node("button", "Excluir", "fin-small-btn");
        b.type = "button";
        b.addEventListener("click", async () => {
          if (!confirm(`Excluir a despesa "${g.descricao}"?`)) return;
          b.disabled = true;
          try {
            await api(`/api/financeiro/despesas/${g.id}`, { method: "DELETE" });
            $("fin-form-msg").textContent = "Despesa excluída.";
            await carregar();
          } catch (e) {
            erro(e.message);
            b.disabled = false;
          }
        });
        return [
          g.descricao,
          g.categoria,
          dataBR(g.data),
          brl(g.valor_centavos),
          b,
        ];
      }),
      5,
    );
  }
  async function carregar() {
    if (carregando) return;
    carregando = true;
    $("fin-refresh").disabled = true;
    referencia.disabled = true;
    erro("");
    try {
      dados = await api(
        `/api/financeiro/resumo?data=${encodeURIComponent(referencia.value)}`,
      );
      $("fin-mode").textContent =
        "Fonte: MySQL • Dados dos pedidos e despesas armazenados no banco.";
      render();
      $("fin-summary").hidden = false;
    } catch (e) {
      dados = null;
      $("fin-summary").hidden = true;
      $("fin-mode").textContent =
        "Não foi possível consultar a fonte de dados.";
      erro(e.message);
    } finally {
      carregando = false;
      $("fin-refresh").disabled = false;
      referencia.disabled = false;
    }
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const b = form.querySelector("button[type=submit]");
    if (b.disabled) return;
    b.disabled = true;
    erro("");
    $("fin-form-msg").textContent = "";
    try {
      await api("/api/financeiro/despesas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      form.elements.descricao.value = "";
      form.elements.valor.value = "";
      $("fin-form-msg").textContent =
        "Despesa registrada. Os valores foram atualizados.";
      await carregar();
    } catch (e) {
      erro(e.message);
    } finally {
      b.disabled = false;
    }
  });
  $("fin-refresh").addEventListener("click", carregar);
  referencia.addEventListener("change", () => {
    if (referencia.value) carregar();
  });
  carregar();
})();
