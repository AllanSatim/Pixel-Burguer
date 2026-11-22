// Ativa modo estrito.
"use strict";
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", async () => {
  // Seleciona elemento HTML.
  const campo = (id, valor) => {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
  };
  // Declara variável local.
  const formatar = (n) =>
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  // Declara variável local.
  let usuario = null;
  // Inicia execução protegida.
  try {
    const r = await fetch("/api/auth/me");
    usuario = (await r.json()).usuario;
  } catch (e) {
    console.warn(e);
  }
  // Executa instrução definida.
  campo("profile-name", usuario?.nome || "Visitante");
  campo("profile-table", usuario?.mesa || "");
  campo(
    "profile-id",
    usuario?.tipo === "cliente" ? "Cliente na mesa" : "Administrador",
  );
  // Seleciona elemento HTML.
  const lista = document.getElementById("profile-current-order");
  // Verifica condição lógica.
  if (lista) {
    lista.replaceChildren();
    let itens = [];
    try {
      itens = JSON.parse(localStorage.getItem("pixelBurguer_pedido") || "[]");
    } catch {}
    // Verifica condição lógica.
    if (!itens.length) lista.textContent = "Seu carrinho está vazio.";
    // Percorre valores repetidos.
    for (const p of itens) {
      const item = document.createElement("p");
      item.textContent = `${p.quantidade}x ${p.nome} — ${formatar(p.preco * p.quantidade)}`;
      lista.appendChild(item);
    }
    // Encerra bloco atual.
  }
  // Seleciona elemento HTML.
  const hist = document.getElementById("profile-order-history");
  // Verifica condição lógica.
  if (hist) {
    hist.replaceChildren();
    try {
      const r = await fetch("/api/pedidos/meus");
      if (!r.ok) throw new Error("Histórico não disponível");
      const ps = await r.json();
      // Verifica condição lógica.
      if (!ps.length) hist.textContent = "Nenhum pedido enviado nesta sessão.";
      // Percorre valores repetidos.
      for (const p of ps.slice(0, 5)) {
        const bloco = document.createElement("p");
        bloco.textContent = `Pedido #${p.id} — ${p.status} — ${formatar(p.total || 0)}`;
        hist.appendChild(bloco);
      }
      // Trata falha encontrada.
    } catch (e) {
      hist.textContent = "Histórico indisponível nesta configuração.";
    }
    // Encerra bloco atual.
  }
  // Seleciona elemento HTML.
  document
    .querySelector("#profile-logout")
    ?.addEventListener("click", async () => {
      // Envia requisição HTTP.
      await fetch("/auth/logout", { method: "POST" });
      // Remove informação salva.
      localStorage.removeItem("pixelBurguer_pedido");
      window.location.href = "/login";
      // Finaliza estrutura atual.
    });
  // Finaliza estrutura atual.
});
