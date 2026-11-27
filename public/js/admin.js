// Ativa modo estrito.
"use strict";
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona elemento HTML.
  const colunas = {
    Recebido: document.querySelector("#kanban-col-recebidos-cards"),
    "Em Preparo": document.querySelector("#kanban-col-preparo-cards"),
    Pronto: document.querySelector("#kanban-col-prontos-cards"),
    Finalizado: document.querySelector("#kanban-col-finalizados-cards"),
  };
  // Declara variável local.
  const kpis = {
    Recebido: "kpi-val-recebidos",
    "Em Preparo": "kpi-val-preparo",
    Pronto: "kpi-val-prontos",
    Finalizado: "kpi-val-finalizados",
  };
  // Declara variável local.
  const badge = {
    Recebido: "badge-col-recebidos",
    "Em Preparo": "badge-col-preparo",
    Pronto: "badge-col-prontos",
    Finalizado: "badge-col-finalizados",
  };
  // Declara variável local.
  const proximo = {
    Recebido: "Em Preparo",
    "Em Preparo": "Pronto",
    Pronto: "Finalizado",
  };
  // Declara variável local.
  const formatar = (n) =>
    Number(n || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  // Declara variável local.
  const escapar = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  // Declara variável local.
  let pedidos = [];
  // Envia requisição HTTP.
  async function api(url, op) {
    const r = await fetch(url, op);
    const json = r.status === 204 ? {} : await r.json();
    if (!r.ok) throw new Error(json.erro || "Erro na API");
    return json;
  }
  // Exibe interface atualizada.
  function renderizar() {
    // Seleciona elemento HTML.
    const filtro =
      document.querySelector('input[name="order-status-filter"]:checked')?.id ||
      "filter-all";
    // Seleciona elemento HTML.
    const campo =
      document.querySelector("#admin-search-field")?.value?.toLowerCase() || "";
    // Declara variável local.
    const filtros = {
      "filter-recebidos": "Recebido",
      "filter-preparo": "Em Preparo",
      "filter-prontos": "Pronto",
      "filter-finalizados": "Finalizado",
    };
    // Percorre valores repetidos.
    for (const [status, container] of Object.entries(colunas)) {
      // Verifica condição lógica.
      if (!container) continue;
      container.replaceChildren();
      // Filtra elementos existentes.
      const subset = pedidos.filter((p) => p.status === status);
      // Seleciona elemento HTML.
      const kpi = document.getElementById(kpis[status]);
      if (kpi) kpi.textContent = subset.length;
      // Seleciona elemento HTML.
      const b = document.getElementById(badge[status]);
      if (b) b.textContent = `${subset.length} pedido(s)`;
      // Percorre valores repetidos.
      for (const p of subset) {
        // Verifica condição lógica.
        if (filtros[filtro] && status !== filtros[filtro]) continue;
        // Verifica condição lógica.
        if (
          campo &&
          !`${p.id} ${p.cliente || p.nome_usuario || ""} ${p.mesa || ""}`
            .toLowerCase()
            .includes(campo)
        )
          continue;
        // Transforma elementos listados.
        const itens = (p.itens || [])
          .map(
            (i) =>
              `<div class="order-item-line"><span>${escapar(i.quantidade)}x ${escapar(i.nome || i.produto || "Produto")}</span><span>${formatar(i.preco_unitario * i.quantidade)}</span></div>`,
          )
          .join("");
        // Declara variável local.
        const card = document.createElement("article");
        card.className = "order-card";
        card.dataset.id = p.id;
        // Atualiza conteúdo HTML.
        card.innerHTML = `<div class="order-header-row"><span class="order-id">#${escapar(p.id)}</span><span class="order-time">${escapar(new Date(p.data).toLocaleString("pt-BR"))}</span></div>
      <div class="order-customer-row"><div class="order-customer"><i class="fa-regular fa-user"></i> ${escapar(p.cliente || p.nome_usuario || "Cliente")}</div></div>
      <div class="order-modality-block"><span class="status-tag tag-table">${escapar(p.mesa || "Balcão")}</span></div>
      <div class="order-items-list">${itens || "Sem itens detalhados"}</div>
      <div class="order-notes-box">${escapar(p.observacoes || "Sem observações")}</div>
      <div class="order-footer-info"><span class="order-total-price">${formatar(p.total ?? (p.itens || []).reduce((s, i) => s + i.preco_unitario * i.quantidade, 0))}</span><span class="order-payment-method">${escapar({ pix: "Pix (demo)", cash: "Dinheiro", credit: "Crédito", debit: "Débito" }[p.pagamento] || "Pagamento não informado")}</span></div>
      <div class="order-card-actions">${proximo[status] ? `<button type="button" data-next="${proximo[status]}" class="btn-card-action btn-action-primary">${escapar(proximo[status])}</button>` : ""}<button type="button" data-remove class="btn-card-action btn-action-danger" aria-label="Excluir pedido">Excluir</button></div>`;
        // Executa instrução definida.
        container.appendChild(card);
        // Encerra bloco atual.
      }
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }
  // Recupera dados solicitados.
  async function carregar() {
    try {
      pedidos = await api("/api/pedidos");
      renderizar();
    } catch (e) {
      console.error(e);
      alert("Não foi possível carregar pedidos: " + e.message);
    }
  }
  // Registra evento interativo.
  document.addEventListener("click", async (e) => {
    // Declara variável local.
    const btn = e.target.closest("[data-next],[data-remove]");
    if (!btn) return;
    // Declara variável local.
    const id = btn.closest(".order-card")?.dataset.id;
    if (!id) return;
    // Inicia execução protegida.
    try {
      // Verifica condição lógica.
      if (btn.dataset.remove !== undefined) {
        if (!confirm(`Excluir pedido #${id}?`)) return;
        await api(`/api/pedidos/${id}`, { method: "DELETE" });
      }
      // Trata alternativa lógica.
      else
        await api(`/api/pedidos/${id}/status`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: btn.dataset.next }),
        });
      // Executa operação assíncrona.
      await carregar();
      // Trata falha encontrada.
    } catch (err) {
      alert(err.message);
    }
    // Finaliza estrutura atual.
  });
  // Seleciona elemento HTML.
  document
    .querySelector("#admin-search-field")
    ?.addEventListener("input", renderizar);
  // Seleciona elementos HTML.
  document
    .querySelectorAll('input[name="order-status-filter"]')
    .forEach((e) => e.addEventListener("change", renderizar));
  // Executa instrução definida.
  carregar();
  setInterval(carregar, 15000);
  // Finaliza estrutura atual.
});
