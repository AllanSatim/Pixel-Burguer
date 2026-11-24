// Ativa modo estrito.
"use strict";
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", async () => {
  // Seleciona elemento HTML.
  const tbody = document.querySelector("#history-table-body");
  if (!tbody) return;
  // Declara variável local.
  const formatar = (n) =>
    Number(n || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  // Inicia execução protegida.
  try {
    // Envia requisição HTTP.
    const r = await fetch("/api/pedidos");
    if (!r.ok) throw new Error("Não foi possível carregar histórico");
    // Converte dados JSON.
    const pedidos = (await r.json()).filter((p) => p.status === "Finalizado");
    tbody.replaceChildren();
    // Percorre valores repetidos.
    for (const p of pedidos) {
      const tr = document.createElement("tr");
      // Declara variável local.
      const textos = [
        `#${p.id}`,
        new Date(p.data).toLocaleString("pt-BR"),
        p.mesa || "Balcão",
        p.cliente || p.nome_usuario || "Cliente",
        // Transforma elementos listados.
        (p.itens || [])
          .map((i) => `${i.quantidade}x ${i.nome || i.produto || "Produto"}`)
          .join(", "),
        formatar(
          p.total ??
            (p.itens || []).reduce(
              (n, i) => n + i.preco_unitario * i.quantidade,
              0,
            ),
        ),
        p.pagamento || "Não informado",
      ];
      // Percorre valores repetidos.
      for (const t of textos) {
        const td = document.createElement("td");
        td.textContent = t;
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
      // Encerra bloco atual.
    }
    // Verifica condição lógica.
    if (!pedidos.length) {
      const tr = document.createElement("tr"),
        td = document.createElement("td");
      td.colSpan = 7;
      td.textContent = "Nenhum pedido finalizado ainda.";
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
    // Trata falha encontrada.
  } catch (e) {
    console.error(e);
    tbody.textContent = "Erro ao consultar histórico.";
  }
  // Finaliza estrutura atual.
});
