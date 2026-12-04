"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => { // Registra manipulador de evento.
  // Registra evento interativo.
  const campo = (id, valor) => { // Inicializa variável campo.
    // Seleciona elemento HTML.
    const el = document.getElementById(id); // Seleciona elemento da página.
    if (el) el.textContent = valor; // Verifica condição de execução.
  }; // Encerra estrutura de código.
  const formatar = ( // Inicializa variável formatar.
    n, // Declara variável local.
  ) => // Define função de retorno.
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); // Continua instrução em execução.
  let usuario = null; // Declara variável local.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const r = await pixelFetch("/api/auth/me"); // Envia requisição.
    usuario = (await r.json()).usuario; // Processa dados em JSON.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    console.warn(e); // Registra diagnóstico no terminal.
  } // Encerra estrutura de código.
  campo( // Completa instrução do bloco.
    "profile-name", // Define valor textual.
    usuario?.nome || document.getElementById("profile-name")?.textContent || "Visitante", // Localiza elemento da página.
  ); // Executa instrução definida.
  campo("profile-table", usuario?.mesa || ""); // Combina condições da expressão.
  campo( // Completa instrução do bloco.
    // Continua instrução em execução.
    "profile-id", // Define valor de texto.
    usuario?.tipo === "cliente" ? "Cliente na mesa" : "Administrador", // Continua instrução em execução.
  ); // Encerra estrutura de código.
  const lista = document.getElementById("profile-current-order"); // Seleciona elemento HTML.
  if (lista) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    lista.replaceChildren(); // Continua instrução em execução.
    let itens = []; // Define valor de itens.
    try { // Inicia operação protegida.
      // Tenta executar a operação.
      itens = JSON.parse(localStorage.getItem("pixelBurguer_pedido") || "[]"); // Lê armazenamento.
    } catch {} // Trata erro da operação.
    if (!itens.length) lista.textContent = "Seu carrinho está vazio."; // Verifica condição lógica.
    for (const p of itens) { // Percorre elementos da coleção.
      // Percorre valores repetidos.
      const item = document.createElement("p"); // Cria elemento elemento.
      item.textContent = `${p.quantidade}x ${p.nome} — ${formatar(p.preco * p.quantidade)}`; // Atualiza texto do elemento.
      lista.appendChild(item); // Insere elemento.
    } // Encerra estrutura de código.
  } // Encerra bloco atual.
  const hist = document.getElementById("profile-order-history"); // Seleciona elemento HTML.
  if (hist) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    hist.replaceChildren(); // Continua instrução em execução.
    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const r = await pixelFetch("/api/pedidos/meus"); // Envia requisição.
      if (!r.ok) throw new Error("Histórico não disponível"); // Verifica condição de execução.
      const ps = await r.json(); // Processa dados em JSON.
      if (!ps.length) hist.textContent = "Nenhum pedido enviado nesta sessão."; // Verifica condição lógica.
      for (const p of ps.slice(0, 5)) { // Percorre elementos da coleção.
        // Percorre valores repetidos.
        const bloco = document.createElement("p"); // Cria elemento elemento.
        bloco.textContent = `Pedido #${p.id} — ${p.status} — ${formatar(p.total || 0)}`; // Atualiza texto do elemento.
        hist.appendChild(bloco); // Insere elemento.
      } // Encerra estrutura de código.
    } catch (e) { // Trata falha da operação.
      // Trata falha encontrada.
      hist.textContent = "Histórico indisponível nesta configuração."; // Atualiza texto do elemento.
    } // Encerra estrutura de código.
  } // Encerra bloco atual.
  document // Seleciona elemento HTML.
    .querySelector("#profile-logout") // Seleciona elemento da página.
    ?.addEventListener("click", async () => { // Registra manipulador de evento.
      // Registra evento da interface.
      try { // Inicia operação protegida.
        // Envia requisição HTTP.
        const resposta = await pixelFetch("/auth/logout", { method: "POST" }); // Envia requisição.
        if (!resposta.ok) // Verifica condição antes de executar.
          throw new Error( // Interrompe operação com erro.
            "Falha ao sair. Atualize a página e tente novamente.", // Define valor textual.
          ); // Verifica condição de execução.
      } catch (e) { // Trata falha da operação.
        alert(e.message); // Completa instrução do bloco.
        return; // Retorna resultado da operação.
      } // Trata erro da operação.
      localStorage.removeItem("pixelBurguer_pedido"); // Remove informação salva.
      window.location.href = "/login"; // Atualiza valor da variável.
    }); // Finaliza estrutura atual.
}); // Finaliza estrutura atual.
