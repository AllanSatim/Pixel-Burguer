"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => { // Registra manipulador de evento.
  // Registra evento interativo.
  const tbody = document.querySelector("#history-table-body"); // Seleciona elemento HTML.
  if (!tbody) return; // Verifica condição de execução.
  const formatar = ( // Inicializa variável formatar.
    n, // Declara variável local.
  ) => // Define função de retorno.
    Number(n || 0).toLocaleString("pt-BR", { // Continua avaliação da expressão.
      // Combina condições da expressão.
      style: "currency", // Define valor de style.
      currency: "BRL", // Define valor de currency.
    }); // Encerra estrutura de código.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const r = await pixelFetch("/api/pedidos"); // Envia requisição HTTP.
    if (!r.ok) throw new Error("Não foi possível carregar histórico"); // Verifica condição de execução.
    const pedidos = (await r.json()).filter((p) => p.status === "Finalizado"); // Converte dados JSON.
    tbody.replaceChildren(); // Continua instrução em execução.
    for (const p of pedidos) { // Percorre elementos da coleção.
      // Percorre valores repetidos.
      const tr = document.createElement("tr"); // Cria elemento elemento.
      const textos = [ // Inicializa variável textos.
        // Declara variável local.
        `#${p.id}`, // Define valor de texto.
        new Date(p.data).toLocaleString("pt-BR"), // Continua instrução em execução.
        p.mesa || "Balcão", // Combina condições da expressão.
        p.cliente || p.nome_usuario || "Cliente", // Combina condições da expressão.
        (p.itens || []) // Transforma elementos listados.
          .map((i) => `${i.quantidade}x ${i.nome || i.produto || "Produto"}`) // Transforma elementos.
          .join(", "), // Une elementos da coleção.
        formatar( // Completa instrução do bloco.
          // Continua instrução em execução.
          p.total ?? // Continua instrução em execução.
            (p.itens || []).reduce( // Acumula valores da coleção.
              // Acumula valores.
              (n, i) => n + i.preco_unitario * i.quantidade, // Define função de retorno.
              0, // Continua instrução em execução.
            ), // Encerra estrutura de código.
        ), // Encerra estrutura de código.
        p.pagamento || "Não informado", // Combina condições da expressão.
      ]; // Encerra estrutura de código.
      for (const t of textos) { // Percorre elementos da coleção.
        // Percorre valores repetidos.
        const td = document.createElement("td"); // Cria elemento elemento.
        td.textContent = t; // Atualiza texto do elemento.
        tr.appendChild(td); // Insere elemento.
      } // Encerra estrutura de código.
      tbody.appendChild(tr); // Insere elemento.
    } // Encerra bloco atual.
    if (!pedidos.length) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      const tr = document.createElement("tr"), // Cria elemento elemento.
        td = document.createElement("td"); // Cria elemento elemento.
      td.colSpan = 7; // Atualiza valor da variável.
      td.textContent = "Nenhum pedido finalizado ainda."; // Atualiza texto do elemento.
      tr.appendChild(td); // Insere elemento.
      tbody.appendChild(tr); // Insere elemento.
    } // Encerra estrutura de código.
  } catch (e) { // Trata falha da operação.
    // Trata falha encontrada.
    console.error(e); // Registra diagnóstico no terminal.
    tbody.textContent = "Erro ao consultar histórico."; // Atualiza texto do elemento.
  } // Encerra estrutura de código.
}); // Finaliza estrutura atual.
