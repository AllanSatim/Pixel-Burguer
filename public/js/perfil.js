"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => {
  // Registra evento interativo.
  const campo = (id, valor) => {
    // Seleciona elemento HTML.
    const el = document.getElementById(id); // Seleciona elemento.
    if (el) el.textContent = valor; // Verifica condição.
  }; // Fecha estrutura.
  const formatar = (
    n, // Declara variável local.
  ) =>
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); // Continua instrução.
  let usuario = null; // Declara variável local.
  try {
    // Inicia execução protegida.
    const r = await pixelFetch("/api/auth/me"); // Envia requisição.
    usuario = (await r.json()).usuario; // Processa JSON.
  } catch (e) {
    // Trata erro.
    console.warn(e); // Registra diagnóstico.
  } // Fecha estrutura.
  campo("profile-name", usuario?.nome || "Visitante"); // Executa instrução definida.
  campo("profile-table", usuario?.mesa || ""); // Combina condições.
  campo(
    // Continua instrução.
    "profile-id", // Define texto.
    usuario?.tipo === "cliente" ? "Cliente na mesa" : "Administrador", // Continua instrução.
  ); // Fecha estrutura.
  const lista = document.getElementById("profile-current-order"); // Seleciona elemento HTML.
  if (lista) {
    // Verifica condição lógica.
    lista.replaceChildren(); // Continua instrução.
    let itens = []; // Define itens.
    try {
      // Tenta operação.
      itens = JSON.parse(localStorage.getItem("pixelBurguer_pedido") || "[]"); // Lê armazenamento.
    } catch {} // Trata erro.
    if (!itens.length) lista.textContent = "Seu carrinho está vazio."; // Verifica condição lógica.
    for (const p of itens) {
      // Percorre valores repetidos.
      const item = document.createElement("p"); // Cria elemento.
      item.textContent = `${p.quantidade}x ${p.nome} — ${formatar(p.preco * p.quantidade)}`; // Atualiza texto.
      lista.appendChild(item); // Insere elemento.
    } // Fecha estrutura.
  } // Encerra bloco atual.
  const hist = document.getElementById("profile-order-history"); // Seleciona elemento HTML.
  if (hist) {
    // Verifica condição lógica.
    hist.replaceChildren(); // Continua instrução.
    try {
      // Tenta operação.
      const r = await pixelFetch("/api/pedidos/meus"); // Envia requisição.
      if (!r.ok) throw new Error("Histórico não disponível"); // Verifica condição.
      const ps = await r.json(); // Processa JSON.
      if (!ps.length) hist.textContent = "Nenhum pedido enviado nesta sessão."; // Verifica condição lógica.
      for (const p of ps.slice(0, 5)) {
        // Percorre valores repetidos.
        const bloco = document.createElement("p"); // Cria elemento.
        bloco.textContent = `Pedido #${p.id} — ${p.status} — ${formatar(p.total || 0)}`; // Atualiza texto.
        hist.appendChild(bloco); // Insere elemento.
      } // Fecha estrutura.
    } catch (e) {
      // Trata falha encontrada.
      hist.textContent = "Histórico indisponível nesta configuração."; // Atualiza texto.
    } // Fecha estrutura.
  } // Encerra bloco atual.
  document // Seleciona elemento HTML.
    .querySelector("#profile-logout") // Seleciona elemento.
    ?.addEventListener("click", async () => {
      // Registra evento.
      try {
        // Envia requisição HTTP.
        const resposta = await pixelFetch("/auth/logout", { method: "POST" }); // Envia requisição.
        if (!resposta.ok)
          throw new Error(
            "Falha ao sair. Atualize a página e tente novamente.",
          ); // Verifica condição.
      } catch (e) {
        alert(e.message);
        return;
      } // Trata erro.
      localStorage.removeItem("pixelBurguer_pedido"); // Remove informação salva.
      window.location.href = "/login"; // Atualiza valor.
    }); // Finaliza estrutura atual.
}); // Finaliza estrutura atual.
