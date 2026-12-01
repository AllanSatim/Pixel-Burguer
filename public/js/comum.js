"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => {
  // Registra evento interativo.
  try {
    // Inicia execução protegida.
    const resposta = await pixelFetch("/api/auth/me"); // Envia requisição HTTP.
    const { usuario } = await resposta.json(); // Converte dados JSON.
    const nome = document.querySelector("#client-name"); // Seleciona elemento HTML.
    const mesa = document.querySelector("#table-number"); // Seleciona elemento HTML.
    if (usuario?.tipo === "cliente") {
      // Verifica condição lógica.
      if (nome) {
        // Verifica condição lógica.
        nome.value = usuario.nome; // Atualiza valor.
        nome.readOnly = true; // Atualiza valor.
      } // Fecha estrutura.
      if (mesa) {
        // Verifica condição lógica.
        mesa.value = usuario.mesa; // Atualiza valor.
        mesa.readOnly = true; // Atualiza valor.
      } // Fecha estrutura.
    } // Encerra bloco atual.
  } catch (e) {
    // Trata falha encontrada.
    console.warn("Sessão indisponível:", e); // Registra diagnóstico.
  } // Fecha estrutura.
  const cartoes = [
    // Seleciona elementos HTML.
    ...document.querySelectorAll(
      // Seleciona elemento.
      ".product-card[data-product-id], .kids-product[data-product-id]", // Define texto.
    ), // Fecha estrutura.
  ]; // Fecha estrutura.
  if (!cartoes.length) return; // Verifica condição lógica.
  try {
    // Inicia execução protegida.
    const resposta = await pixelFetch("/api/cardapio"); // Envia requisição HTTP.
    if (!resposta.ok) return; // Verifica condição lógica.
    const catalogo = await resposta.json(); // Converte dados JSON.
    for (const card of cartoes) {
      // Percorre valores repetidos.
      const produto = catalogo.find(
        // Localiza elemento desejado.
        (p) => p.id === Number(card.dataset.productId), // Define callback.
      ); // Fecha estrutura.
      if (
        !produto ||
        (!produto.disponivel &&
          location.pathname !== "/cardapio" &&
          location.pathname !== "/cardapio.html")
      ) {
        // Verifica condição lógica.
        card.hidden = true; // Controla visibilidade visual.
        continue; // Pula iteração.
      } // Encerra bloco atual.
      card.hidden = false; // Mantém o produto visível.
      const preco = card.querySelector(".product-price"); // Seleciona elemento HTML.
      if (preco)
        // Verifica condição lógica.
        preco.textContent = Number(produto.preco).toLocaleString("pt-BR", {
          // Atualiza texto.
          style: "currency", // Define style.
          currency: "BRL", // Define currency.
        }); // Fecha estrutura.
    } // Encerra bloco atual.
  } catch (e) {
    // Trata falha encontrada.
    console.warn("Não foi possível sincronizar o cardápio:", e); // Registra diagnóstico.
  } // Fecha estrutura.
}); // Finaliza estrutura atual.
