"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", () => { // Registra manipulador de evento.
  // Registra evento interativo.
  const colunas = { // Inicializa variável colunas.
    // Seleciona elemento HTML.
    Recebido: document.querySelector("#kanban-col-recebidos-cards"), // Seleciona elemento da página.
    "Em Preparo": document.querySelector("#kanban-col-preparo-cards"), // Seleciona elemento da página.
    Pronto: document.querySelector("#kanban-col-prontos-cards"), // Seleciona elemento da página.
    Finalizado: document.querySelector("#kanban-col-finalizados-cards"), // Seleciona elemento da página.
  }; // Encerra estrutura de código.
  const kpis = { // Inicializa variável kpis.
    // Declara variável local.
    Recebido: "kpi-val-recebidos", // Define valor de Recebido.
    "Em Preparo": "kpi-val-preparo", // Define valor de texto.
    Pronto: "kpi-val-prontos", // Define valor de Pronto.
    Finalizado: "kpi-val-finalizados", // Define valor de Finalizado.
  }; // Encerra estrutura de código.
  const badge = { // Inicializa variável badge.
    // Declara variável local.
    Recebido: "badge-col-recebidos", // Define valor de Recebido.
    "Em Preparo": "badge-col-preparo", // Define valor de texto.
    Pronto: "badge-col-prontos", // Define valor de Pronto.
    Finalizado: "badge-col-finalizados", // Define valor de Finalizado.
  }; // Encerra estrutura de código.
  const proximo = { // Inicializa variável proximo.
    // Declara variável local.
    Recebido: "Em Preparo", // Define valor de Recebido.
    "Em Preparo": "Pronto", // Define valor de texto.
    Pronto: "Finalizado", // Define valor de Pronto.
  }; // Encerra estrutura de código.
  const formatar = ( // Inicializa variável formatar.
    n, // Declara variável local.
  ) => // Define função de retorno.
    Number(n || 0).toLocaleString("pt-BR", { // Continua avaliação da expressão.
      // Combina condições da expressão.
      style: "currency", // Define valor de style.
      currency: "BRL", // Define valor de currency.
    }); // Encerra estrutura de código.
  const escapar = ( // Inicializa variável escapar.
    s, // Declara variável local.
  ) => // Define função de retorno.
    String(s ?? "").replace( // Completa instrução do bloco.
      // Continua instrução em execução.
      /[&<>"']/g, // Continua instrução em execução.
      ( // Completa instrução do bloco.
        c, // Define função de retorno.
      ) => // Define função de retorno.
        ({ // Completa instrução do bloco.
          // Continua instrução em execução.
          "&": "&amp;", // Define valor de texto.
          "<": "&lt;", // Define valor de texto.
          ">": "&gt;", // Define valor de texto.
          '"': "&quot;", // Define valor de texto.
          "'": "&#39;", // Define valor de texto.
        })[c], // Continua instrução em execução.
    ); // Encerra estrutura de código.
  const horarioFinalizacao = (pedido) => { // Inicializa variável horarioFinalizacao.
    const horario = new Date(pedido.finalizado_em || pedido.data || 0).getTime(); // Inicializa variável horario.
    return Number.isFinite(horario) ? horario : 0; // Retorna resultado da operação.
  }; // Encerra estrutura de código.
  const calcularTroco = (observacoes, total) => { // Inicializa variável calcularTroco.
    const valorInformado = String(observacoes || "").match( // Inicializa variável valorInformado.
      /Troco para:\s*R\$\s*([\d.]+(?:,\d{1,2})?)/i, // Completa instrução do bloco.
    ); // Encerra estrutura de código.
    if (!valorInformado || total === null || total === undefined) return null; // Verifica condição antes de executar.
    const pago = Number(valorInformado[1].replace(/\./g, "").replace(",", ".")); // Inicializa variável pago.
    const valorPedido = Number(total); // Inicializa variável valorPedido.
    if (!Number.isFinite(pago) || !Number.isFinite(valorPedido)) return null; // Verifica condição antes de executar.
    return Math.max(0, pago - valorPedido); // Retorna resultado da operação.
  }; // Encerra estrutura de código.
  let pedidos = []; // Declara variável local.
  async function api(url, op) { // Define função api.
    // Envia requisição HTTP.
    const r = await pixelFetch(url, op); // Envia requisição.
    const json = r.status === 204 ? {} : await r.json(); // Processa dados em JSON.
    if (!r.ok) throw new Error(json.erro || "Erro na API"); // Verifica condição de execução.
    return json; // Retorna resultado da operação.
  } // Encerra estrutura de código.
  function renderizar() { // Define função renderizar.
    // Exibe interface atualizada.
    const filtro = // Seleciona elemento HTML.
      document.querySelector('input[name="order-status-filter"]:checked')?.id || // Seleciona elemento da página.
      "filter-all"; // Define valor de texto.
    const campo = // Seleciona elemento HTML.
      document.querySelector("#admin-search-field")?.value?.toLowerCase() || ""; // Seleciona elemento da página.
    const filtros = { // Inicializa variável filtros.
      // Declara variável local.
      "filter-recebidos": "Recebido", // Define valor de texto.
      "filter-preparo": "Em Preparo", // Define valor de texto.
      "filter-prontos": "Pronto", // Define valor de texto.
      "filter-finalizados": "Finalizado", // Define valor de texto.
    }; // Encerra estrutura de código.
    for (const [status, container] of Object.entries(colunas)) { // Percorre elementos da coleção.
      // Percorre valores repetidos.
      if (!container) continue; // Verifica condição lógica.
      container.replaceChildren(); // Continua instrução em execução.
      const subset = pedidos.filter((p) => p.status === status); // Filtra elementos existentes.
      const kpi = document.getElementById(kpis[status]); // Seleciona elemento HTML.
      if (kpi) kpi.textContent = subset.length; // Verifica condição de execução.
      const b = document.getElementById(badge[status]); // Seleciona elemento HTML.
      if (b) b.textContent = `${subset.length} pedido(s)`; // Verifica condição de execução.
      const pedidosVisiveis = // Inicializa variável pedidosVisiveis.
        status === "Finalizado" // Atribui valor à variável.
          ? subset // Continua avaliação da expressão.
              .slice() // Encadeia método da expressão.
              .sort( // Ordena elementos da coleção.
                (a, b) => // Define função de retorno.
                  horarioFinalizacao(b) - horarioFinalizacao(a) || // Continua avaliação da expressão.
                  Number(b.id) - Number(a.id), // Completa instrução do bloco.
              ) // Encerra estrutura de código.
              .slice(0, 1) // Encadeia método da expressão.
          : subset; // Continua avaliação da expressão.
      for (const p of pedidosVisiveis) { // Percorre elementos da coleção.
        // Percorre valores repetidos.
        if (filtros[filtro] && status !== filtros[filtro]) continue; // Verifica condição lógica.
        if ( // Verifica condição antes de executar.
          // Verifica condição lógica.
          campo && // Combina condições da expressão.
          !`${p.id} ${p.cliente || p.nome_usuario || ""} ${p.mesa || ""}` // Combina condições da expressão.
            .toLowerCase() // Converte texto em minúsculas.
            .includes(campo) // Encadeia método includes.
        ) // Encerra estrutura de código.
          // Encerra estrutura de código.
          continue; // Pula para próxima iteração.
        const itens = (p.itens || []) // Transforma elementos listados.
          .map( // Transforma itens da coleção.
            // Transforma elementos.
            ( // Completa instrução do bloco.
              i, // Define função de retorno.
            ) => // Define função de retorno.
              `<div class="order-item-line"><span>${escapar(i.quantidade)}x ${escapar(i.nome || i.produto || "Produto")}</span><span>${formatar(i.preco_unitario * i.quantidade)}</span></div>`, // Define valor de texto.
          ) // Encerra estrutura de código.
          .join(""); // Une elementos da coleção.
        const troco = calcularTroco(p.observacoes, p.total); // Inicializa variável troco.
        const avisoTroco = // Inicializa variável avisoTroco.
          troco === null // Atribui valor à variável.
            ? "" // Continua avaliação da expressão.
            : `<div class="order-change-due">Troco a devolver: <strong>${formatar(troco)}</strong></div>`; // Continua avaliação da expressão.
        const card = document.createElement("article"); // Declara variável local.
        card.className = "order-card"; // Atualiza valor da variável.
        card.dataset.id = p.id; // Atualiza valor da variável.
        // Monta cabeçalho, cliente, mesa, itens, observações, total e ações no HTML do pedido.
        card.innerHTML = [ // Agrupa trechos do cartão.
          `<div class="order-header-row"><span class="order-id">#${escapar(p.id)}</span><span class="order-time">${escapar(new Date(p.data).toLocaleString("pt-BR"))}</span></div>`, // Monta cabeçalho com identificação e horário.
          `      <div class="order-customer-row"><div class="order-customer"><i class="fa-regular fa-user"></i> ${escapar(p.cliente || p.nome_usuario || "Cliente")}</div></div>`, // Exibe nome do cliente.
          `      <div class="order-modality-block"><span class="status-tag tag-table">${escapar(p.mesa || "Balcão")}</span></div>`, // Mostra mesa ou balcão.
          `      <div class="order-items-list">${itens || "Sem itens detalhados"}</div>`, // Exibe itens do pedido.
          `      <div class="order-notes-box">${escapar(p.observacoes || "Sem observações")}</div>${avisoTroco}`, // Mostra observações e troco.
          `      <div class="order-footer-info"><span class="order-total-price">${formatar(p.total ?? (p.itens || []).reduce((s, i) => s + i.preco_unitario * i.quantidade, 0))}</span><span class="order-payment-method">${escapar({ pix: "Pix (demo)", cash: "Dinheiro", credit: "Crédito", debit: "Débito" }[p.pagamento] || "Pagamento não informado")}</span></div>`, // Exibe total e pagamento.
          `      <div class="order-card-actions">${proximo[status] ? `<button type="button" data-next="${proximo[status]}" class="btn-card-action btn-action-primary">${escapar(proximo[status])}</button>` : ""}<button type="button" data-remove class="btn-card-action btn-action-danger" aria-label="Excluir pedido">Excluir</button></div>`, // Gera ações de status e exclusão.
        ].join("\n"); // Atualiza conteúdo HTML.
        container.appendChild(card); // Executa instrução definida.
      } // Encerra bloco atual.
    } // Encerra bloco atual.
  } // Encerra bloco atual.
  async function carregar() { // Define função carregar.
    // Recupera dados solicitados.
    try { // Inicia operação protegida.
      // Tenta executar a operação.
      pedidos = await api("/api/pedidos"); // Aguarda conclusão da operação.
      renderizar(); // Continua instrução em execução.
    } catch (e) { // Trata falha da operação.
      // Trata erro da operação.
      console.error(e); // Registra diagnóstico no terminal.
      alert("Não foi possível carregar pedidos: " + e.message); // Continua instrução em execução.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
  document.addEventListener("click", async (e) => { // Registra manipulador de evento.
    // Registra evento interativo.
    const btn = e.target.closest("[data-next],[data-remove]"); // Declara variável local.
    if (!btn) return; // Verifica condição de execução.
    const id = btn.closest(".order-card")?.dataset.id; // Declara variável local.
    if (!id) return; // Verifica condição de execução.
    try { // Inicia operação protegida.
      // Inicia execução protegida.
      if (btn.dataset.remove !== undefined) { // Verifica condição antes de executar.
        // Verifica condição lógica.
        if (!confirm(`Excluir pedido #${id}?`)) return; // Verifica condição de execução.
        await api(`/api/pedidos/${id}`, { method: "DELETE" }); // Aguarda conclusão da operação.
      } // Encerra estrutura de código.
      // Trata alternativa lógica.
      else // Executa condição alternativa.
        await api(`/api/pedidos/${id}/status`, { // Aguarda conclusão da operação.
          // Aguarda conclusão da operação.
          method: "PATCH", // Define valor de method.
          headers: { "Content-Type": "application/json" }, // Define valor de headers.
          body: JSON.stringify({ status: btn.dataset.next }), // Serializa JSON.
        }); // Encerra estrutura de código.
      await carregar(); // Executa operação assíncrona.
    } catch (err) { // Trata falha da operação.
      // Trata falha encontrada.
      alert(err.message); // Continua instrução em execução.
    } // Encerra estrutura de código.
  }); // Finaliza estrutura atual.
  document // Seleciona elemento HTML.
    .querySelector("#admin-search-field") // Seleciona elemento da página.
    ?.addEventListener("input", renderizar); // Registra evento da interface.
  document // Seleciona elementos HTML.
    .querySelectorAll('input[name="order-status-filter"]') // Seleciona elemento da página.
    .forEach((e) => e.addEventListener("change", renderizar)); // Registra evento da interface.
  carregar(); // Executa instrução definida.
  setInterval(carregar, 15000); // Continua instrução em execução.
}); // Finaliza estrutura atual.
