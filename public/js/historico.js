"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => {
  // Registra evento interativo.
  const tbody = document.querySelector("#history-table-body"); // Seleciona elemento HTML.
  if (!tbody) return; // Verifica condição.
  const formatar = (
    n, // Declara variável local.
  ) =>
    Number(n || 0).toLocaleString("pt-BR", {
      // Combina condições.
      style: "currency", // Define style.
      currency: "BRL", // Define currency.
    }); // Fecha estrutura.
  try {
    // Inicia execução protegida.
    const r = await pixelFetch("/api/pedidos"); // Envia requisição HTTP.
    if (!r.ok) throw new Error("Não foi possível carregar histórico"); // Verifica condição.
    const pedidos = (await r.json()).filter((p) => p.status === "Finalizado"); // Converte dados JSON.
    tbody.replaceChildren(); // Continua instrução.
    for (const p of pedidos) {
      // Percorre valores repetidos.
      const tr = document.createElement("tr"); // Cria elemento.
      const textos = [
        // Declara variável local.
        `#${p.id}`, // Define texto.
        new Date(p.data).toLocaleString("pt-BR"), // Continua instrução.
        p.mesa || "Balcão", // Combina condições.
        p.cliente || p.nome_usuario || "Cliente", // Combina condições.
        (p.itens || []) // Transforma elementos listados.
          .map((i) => `${i.quantidade}x ${i.nome || i.produto || "Produto"}`) // Transforma elementos.
          .join(", "), // Encadeia join.
        formatar(
          // Continua instrução.
          p.total ?? // Continua instrução.
            (p.itens || []).reduce(
              // Acumula valores.
              (n, i) => n + i.preco_unitario * i.quantidade, // Define callback.
              0, // Continua instrução.
            ), // Fecha estrutura.
        ), // Fecha estrutura.
        p.pagamento || "Não informado", // Combina condições.
      ]; // Fecha estrutura.
      for (const t of textos) {
        // Percorre valores repetidos.
        const td = document.createElement("td"); // Cria elemento.
        td.textContent = t; // Atualiza texto.
        tr.appendChild(td); // Insere elemento.
      } // Fecha estrutura.
      tbody.appendChild(tr); // Insere elemento.
    } // Encerra bloco atual.
    if (!pedidos.length) {
      // Verifica condição lógica.
      const tr = document.createElement("tr"), // Cria elemento.
        td = document.createElement("td"); // Cria elemento.
      td.colSpan = 7; // Atualiza valor.
      td.textContent = "Nenhum pedido finalizado ainda."; // Atualiza texto.
      tr.appendChild(td); // Insere elemento.
      tbody.appendChild(tr); // Insere elemento.
    } // Fecha estrutura.
  } catch (e) {
    // Trata falha encontrada.
    console.error(e); // Registra diagnóstico.
    tbody.textContent = "Erro ao consultar histórico."; // Atualiza texto.
  } // Fecha estrutura.
}); // Finaliza estrutura atual.
