// Ativa modo estrito.
"use strict";
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", async () => {
  // Seleciona elemento HTML.
  const painel = document.querySelector(".cardapio-grid");
  // Verifica condição lógica.
  if (!painel) return;
  // Seleciona elementos HTML.
  const cartoes = [...document.querySelectorAll(".product-card")];
  // Declara variável local.
  const formatar = (n) =>
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  // Declara variável local.
  let catalogo = [];
  // Inicia execução protegida.
  try {
    // Envia requisição HTTP.
    const r = await fetch("/api/cardapio");
    if (!r.ok) throw new Error("Erro na API");
    catalogo = await r.json();
    // Percorre valores repetidos.
    for (const card of cartoes) {
      // Localiza elemento desejado.
      const p = catalogo.find((x) => x.id === Number(card.dataset.productId));
      // Controla visibilidade visual.
      card.hidden = !p || !p.disponivel;
      // Verifica condição lógica.
      if (!p || !p.disponivel) continue;
      // Seleciona elemento HTML.
      const titulo = card.querySelector(".product-title"),
        preco = card.querySelector(".product-price");
      // Verifica condição lógica.
      if (titulo) titulo.textContent = p.nome;
      if (preco) preco.textContent = formatar(p.preco);
      // Encerra bloco atual.
    }
    // Percorre valores repetidos.
    for (const p of catalogo.filter(
      (p) =>
        p.disponivel &&
        !cartoes.some((c) => Number(c.dataset.productId) === p.id) &&
        p.categoria !== "kids",
    )) {
      // Seleciona elemento HTML.
      const sec = document.querySelector(`#${CSS.escape(p.categoria || "")}`);
      // Seleciona elemento HTML.
      const grid = sec?.querySelector(".cardapio-grid") || painel;
      // Declara variável local.
      const article = document.createElement("article");
      article.className = "product-card";
      article.dataset.productId = p.id;
      article.dataset.category = p.categoria || "outros";
      // Atualiza conteúdo HTML.
      article.innerHTML = `<div class="product-img-wrapper"><img class="product-img" loading="lazy" alt=""></div><div class="product-content"><h3 class="product-title"></h3><p class="product-desc">Produto disponível no cardápio.</p><div class="product-price"></div><div class="product-actions"><div class="qty-selector"><button class="qty-btn" type="button" aria-label="Diminuir">−</button><span class="qty-number">0</span><button class="qty-btn" type="button" aria-label="Aumentar">+</button></div><button class="btn-add-product" type="button">Adicionar</button></div></div>`;
      // Seleciona elemento HTML.
      article.querySelector(".product-title").textContent = p.nome;
      // Seleciona elemento HTML.
      article.querySelector(".product-price").textContent = formatar(p.preco);
      // Seleciona elemento HTML.
      const img = article.querySelector("img");
      // Verifica condição lógica.
      if (p.imagem?.startsWith("/images/")) img.src = p.imagem;
      else img.hidden = true;
      // Executa instrução definida.
      grid.appendChild(article);
      // Encerra bloco atual.
    }
    // Trata falha encontrada.
  } catch (err) {
    console.error("Falha ao consultar catálogo:", err);
  }
  // Interpreta dados JSON.
  function carrinhoAtual() {
    try {
      const c = JSON.parse(localStorage.getItem("pixelBurguer_pedido") || "[]");
      return Array.isArray(c) ? c : [];
    } catch {
      return [];
    }
  }
  // Seleciona elemento HTML.
  function atualizarBadge() {
    const b = document.querySelector(".badge-count");
    if (b)
      b.textContent = carrinhoAtual().reduce(
        (s, p) => s + Number(p.quantidade || 0),
        0,
      );
  }
  // Registra evento interativo.
  document.addEventListener("click", (e) => {
    // Declara variável local.
    const btn = e.target.closest(".qty-btn,.btn-add-product");
    if (!btn) return;
    // Controla visibilidade visual.
    const card = btn.closest(".product-card");
    if (!card || card.hidden) return;
    // Seleciona elemento HTML.
    const qty = card.querySelector(".qty-number");
    if (!qty) return;
    // Verifica condição lógica.
    if (btn.classList.contains("qty-btn")) {
      // Seleciona elementos HTML.
      const botoes = [...card.querySelectorAll(".qty-btn")];
      // Atualiza texto exibido.
      qty.textContent = String(
        Math.max(0, Number(qty.textContent) + (btn === botoes[0] ? -1 : 1)),
      );
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }
    // Localiza elemento desejado.
    const p = catalogo.find((x) => x.id === Number(card.dataset.productId));
    // Atualiza texto exibido.
    const qtd = Number(qty.textContent);
    // Verifica condição lógica.
    if (!p || !p.disponivel || qtd < 1) {
      alert("Escolha a quantidade de um produto disponível.");
      return;
    }
    // Localiza elemento desejado.
    const itens = carrinhoAtual();
    const existente = itens.find((i) => Number(i.produto_id) === p.id);
    // Verifica condição lógica.
    if (existente) existente.quantidade += qtd;
    else
      itens.push({
        produto_id: p.id,
        nome: p.nome,
        preco: Number(p.preco),
        quantidade: qtd,
      });
    // Converte dados JSON.
    localStorage.setItem("pixelBurguer_pedido", JSON.stringify(itens));
    qty.textContent = "0";
    atualizarBadge();
    // Executa instrução definida.
    alert(`${qtd}x ${p.nome} adicionado(s) ao carrinho!`);
    // Finaliza estrutura atual.
  });
  // Seleciona elemento HTML.
  const campo = document.querySelector(
    ".top-header .search-bar input[type=search]",
  );
  // Verifica condição lógica.
  if (campo)
    campo.addEventListener("input", () => {
      // Consulta valor informado.
      const busca = campo.value.toLocaleLowerCase("pt-BR");
      // Seleciona elementos HTML.
      document.querySelectorAll(".product-card").forEach((card) => {
        // Localiza elemento desejado.
        const p = catalogo.find((x) => x.id === Number(card.dataset.productId));
        // Controla visibilidade visual.
        card.hidden =
          !p ||
          !p.disponivel ||
          !p.nome.toLocaleLowerCase("pt-BR").includes(busca);
        // Finaliza estrutura atual.
      });
      // Finaliza estrutura atual.
    });
  // Executa instrução definida.
  atualizarBadge();
  // Finaliza estrutura atual.
});
