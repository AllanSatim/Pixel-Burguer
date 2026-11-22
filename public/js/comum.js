// Ativa modo estrito.
"use strict";
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", async () => {
  // Inicia execução protegida.
  try {
    // Envia requisição HTTP.
    const resposta = await fetch("/api/auth/me");
    // Converte dados JSON.
    const { usuario } = await resposta.json();
    // Seleciona elemento HTML.
    const nome = document.querySelector("#client-name");
    // Seleciona elemento HTML.
    const mesa = document.querySelector("#table-number");
    // Verifica condição lógica.
    if (usuario?.tipo === "cliente") {
      // Verifica condição lógica.
      if (nome) {
        nome.value = usuario.nome;
        nome.readOnly = true;
      }
      // Verifica condição lógica.
      if (mesa) {
        mesa.value = usuario.mesa;
        mesa.readOnly = true;
      }
      // Encerra bloco atual.
    }
    // Trata falha encontrada.
  } catch (e) {
    console.warn("Sessão indisponível:", e);
  }
  // Seleciona elementos HTML.
  const cartoes = [
    ...document.querySelectorAll(
      ".product-card[data-product-id], .kids-product[data-product-id]",
    ),
  ];
  // Verifica condição lógica.
  if (!cartoes.length) return;
  // Inicia execução protegida.
  try {
    // Envia requisição HTTP.
    const resposta = await fetch("/api/cardapio");
    // Verifica condição lógica.
    if (!resposta.ok) return;
    // Converte dados JSON.
    const catalogo = await resposta.json();
    // Percorre valores repetidos.
    for (const card of cartoes) {
      // Localiza elemento desejado.
      const produto = catalogo.find(
        (p) => p.id === Number(card.dataset.productId),
      );
      // Verifica condição lógica.
      if (!produto || !produto.disponivel) {
        // Controla visibilidade visual.
        card.hidden = true;
        continue;
        // Encerra bloco atual.
      }
      // Seleciona elemento HTML.
      const preco = card.querySelector(".product-price");
      // Verifica condição lógica.
      if (preco)
        preco.textContent = Number(produto.preco).toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        });
      // Encerra bloco atual.
    }
    // Trata falha encontrada.
  } catch (e) {
    console.warn("Não foi possível sincronizar o cardápio:", e);
  }
  // Finaliza estrutura atual.
});
