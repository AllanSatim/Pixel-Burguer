"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", () => {
  // Registra evento interativo.
  const colunas = {
    // Seleciona elemento HTML.
    Recebido: document.querySelector("#kanban-col-recebidos-cards"), // Seleciona elemento.
    "Em Preparo": document.querySelector("#kanban-col-preparo-cards"), // Seleciona elemento.
    Pronto: document.querySelector("#kanban-col-prontos-cards"), // Seleciona elemento.
    Finalizado: document.querySelector("#kanban-col-finalizados-cards"), // Seleciona elemento.
  }; // Fecha estrutura.
  const kpis = {
    // Declara variável local.
    Recebido: "kpi-val-recebidos", // Define Recebido.
    "Em Preparo": "kpi-val-preparo", // Define texto.
    Pronto: "kpi-val-prontos", // Define Pronto.
    Finalizado: "kpi-val-finalizados", // Define Finalizado.
  }; // Fecha estrutura.
  const badge = {
    // Declara variável local.
    Recebido: "badge-col-recebidos", // Define Recebido.
    "Em Preparo": "badge-col-preparo", // Define texto.
    Pronto: "badge-col-prontos", // Define Pronto.
    Finalizado: "badge-col-finalizados", // Define Finalizado.
  }; // Fecha estrutura.
  const proximo = {
    // Declara variável local.
    Recebido: "Em Preparo", // Define Recebido.
    "Em Preparo": "Pronto", // Define texto.
    Pronto: "Finalizado", // Define Pronto.
  }; // Fecha estrutura.
  const formatar = (
    n, // Declara variável local.
  ) =>
    Number(n || 0).toLocaleString("pt-BR", {
      // Combina condições.
      style: "currency", // Define style.
      currency: "BRL", // Define currency.
    }); // Fecha estrutura.
  const escapar = (
    s, // Declara variável local.
  ) =>
    String(s ?? "").replace(
      // Continua instrução.
      /[&<>"']/g, // Continua instrução.
      (
        c, // Define callback.
      ) =>
        ({
          // Continua instrução.
          "&": "&amp;", // Define texto.
          "<": "&lt;", // Define texto.
          ">": "&gt;", // Define texto.
          '"': "&quot;", // Define texto.
          "'": "&#39;", // Define texto.
        })[c], // Continua instrução.
    ); // Fecha estrutura.
  let pedidos = []; // Declara variável local.
  async function api(url, op) {
    // Envia requisição HTTP.
    const r = await pixelFetch(url, op); // Envia requisição.
    const json = r.status === 204 ? {} : await r.json(); // Processa JSON.
    if (!r.ok) throw new Error(json.erro || "Erro na API"); // Verifica condição.
    return json; // Retorna resultado.
  } // Fecha estrutura.
  function renderizar() {
    // Exibe interface atualizada.
    const filtro = // Seleciona elemento HTML.
      document.querySelector('input[name="order-status-filter"]:checked')?.id || // Seleciona elemento.
      "filter-all"; // Define texto.
    const campo = // Seleciona elemento HTML.
      document.querySelector("#admin-search-field")?.value?.toLowerCase() || ""; // Seleciona elemento.
    const filtros = {
      // Declara variável local.
      "filter-recebidos": "Recebido", // Define texto.
      "filter-preparo": "Em Preparo", // Define texto.
      "filter-prontos": "Pronto", // Define texto.
      "filter-finalizados": "Finalizado", // Define texto.
    }; // Fecha estrutura.
    for (const [status, container] of Object.entries(colunas)) {
      // Percorre valores repetidos.
      if (!container) continue; // Verifica condição lógica.
      container.replaceChildren(); // Continua instrução.
      const subset = pedidos.filter((p) => p.status === status); // Filtra elementos existentes.
      const kpi = document.getElementById(kpis[status]); // Seleciona elemento HTML.
      if (kpi) kpi.textContent = subset.length; // Verifica condição.
      const b = document.getElementById(badge[status]); // Seleciona elemento HTML.
      if (b) b.textContent = `${subset.length} pedido(s)`; // Verifica condição.
      for (const p of subset) {
        // Percorre valores repetidos.
        if (filtros[filtro] && status !== filtros[filtro]) continue; // Verifica condição lógica.
        if (
          // Verifica condição lógica.
          campo && // Combina condições.
          !`${p.id} ${p.cliente || p.nome_usuario || ""} ${p.mesa || ""}` // Combina condições.
            .toLowerCase() // Encadeia toLowerCase.
            .includes(campo) // Encadeia includes.
        )
          // Fecha estrutura.
          continue; // Pula iteração.
        const itens = (p.itens || []) // Transforma elementos listados.
          .map(
            // Transforma elementos.
            (
              i, // Define callback.
            ) =>
              `<div class="order-item-line"><span>${escapar(i.quantidade)}x ${escapar(i.nome || i.produto || "Produto")}</span><span>${formatar(i.preco_unitario * i.quantidade)}</span></div>`, // Define texto.
          ) // Fecha estrutura.
          .join(""); // Encadeia join.
        const card = document.createElement("article"); // Declara variável local.
        card.className = "order-card"; // Atualiza valor.
        card.dataset.id = p.id; // Atualiza valor.
        card.innerHTML = `<div class="order-header-row"><span class="order-id">#${escapar(p.id)}</span><span class="order-time">${escapar(new Date(p.data).toLocaleString("pt-BR"))}</span></div>
      <div class="order-customer-row"><div class="order-customer"><i class="fa-regular fa-user"></i> ${escapar(p.cliente || p.nome_usuario || "Cliente")}</div></div>
      <div class="order-modality-block"><span class="status-tag tag-table">${escapar(p.mesa || "Balcão")}</span></div>
      <div class="order-items-list">${itens || "Sem itens detalhados"}</div>
      <div class="order-notes-box">${escapar(p.observacoes || "Sem observações")}</div>
      <div class="order-footer-info"><span class="order-total-price">${formatar(p.total ?? (p.itens || []).reduce((s, i) => s + i.preco_unitario * i.quantidade, 0))}</span><span class="order-payment-method">${escapar({ pix: "Pix (demo)", cash: "Dinheiro", credit: "Crédito", debit: "Débito" }[p.pagamento] || "Pagamento não informado")}</span></div>
      <div class="order-card-actions">${proximo[status] ? `<button type="button" data-next="${proximo[status]}" class="btn-card-action btn-action-primary">${escapar(proximo[status])}</button>` : ""}<button type="button" data-remove class="btn-card-action btn-action-danger" aria-label="Excluir pedido">Excluir</button></div>`; // Atualiza conteúdo HTML.
        container.appendChild(card); // Executa instrução definida.
      } // Encerra bloco atual.
    } // Encerra bloco atual.
  } // Encerra bloco atual.
  async function carregar() {
    // Recupera dados solicitados.
    try {
      // Tenta operação.
      pedidos = await api("/api/pedidos"); // Aguarda operação.
      renderizar(); // Continua instrução.
    } catch (e) {
      // Trata erro.
      console.error(e); // Registra diagnóstico.
      alert("Não foi possível carregar pedidos: " + e.message); // Continua instrução.
    } // Fecha estrutura.
  } // Fecha estrutura.
  document.addEventListener("click", async (e) => {
    // Registra evento interativo.
    const btn = e.target.closest("[data-next],[data-remove]"); // Declara variável local.
    if (!btn) return; // Verifica condição.
    const id = btn.closest(".order-card")?.dataset.id; // Declara variável local.
    if (!id) return; // Verifica condição.
    try {
      // Inicia execução protegida.
      if (btn.dataset.remove !== undefined) {
        // Verifica condição lógica.
        if (!confirm(`Excluir pedido #${id}?`)) return; // Verifica condição.
        await api(`/api/pedidos/${id}`, { method: "DELETE" }); // Aguarda operação.
      } // Fecha estrutura.
      // Trata alternativa lógica.
      else
        await api(`/api/pedidos/${id}/status`, {
          // Aguarda operação.
          method: "PATCH", // Define method.
          headers: { "Content-Type": "application/json" }, // Define headers.
          body: JSON.stringify({ status: btn.dataset.next }), // Serializa JSON.
        }); // Fecha estrutura.
      await carregar(); // Executa operação assíncrona.
    } catch (err) {
      // Trata falha encontrada.
      alert(err.message); // Continua instrução.
    } // Fecha estrutura.
  }); // Finaliza estrutura atual.
  document // Seleciona elemento HTML.
    .querySelector("#admin-search-field") // Seleciona elemento.
    ?.addEventListener("input", renderizar); // Registra evento.
  document // Seleciona elementos HTML.
    .querySelectorAll('input[name="order-status-filter"]') // Seleciona elemento.
    .forEach((e) => e.addEventListener("change", renderizar)); // Registra evento.
  carregar(); // Executa instrução definida.
  setInterval(carregar, 15000); // Continua instrução.
}); // Finaliza estrutura atual.
