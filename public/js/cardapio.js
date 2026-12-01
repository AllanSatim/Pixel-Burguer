"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => {
  // Registra evento interativo.
  const painel = document.querySelector(".cardapio-grid"); // Seleciona elemento HTML.
  if (!painel) return; // Verifica condição lógica.
  const cartoes = [...document.querySelectorAll(".product-card")]; // Seleciona elementos HTML.
  const formatar = (
    n, // Declara variável local.
  ) =>
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); // Continua instrução.
  let catalogo = []; // Declara variável local.
  try {
    // Inicia execução protegida.
    const r = await pixelFetch("/api/cardapio"); // Envia requisição HTTP.
    if (!r.ok) throw new Error("Erro na API"); // Verifica condição.
    catalogo = await r.json(); // Processa JSON.
    for (const card of cartoes) {
      // Percorre valores repetidos.
      const p = catalogo.find((x) => x.id === Number(card.dataset.productId)); // Localiza elemento desejado.
      card.hidden = !p; // Controla visibilidade visual.
      if (!p) continue; // Verifica condição lógica.
      const titulo = card.querySelector(".product-title"), // Seleciona elemento HTML.
        preco = card.querySelector(".product-price"); // Seleciona elemento.
      if (titulo) titulo.textContent = p.nome; // Verifica condição lógica.
      if (preco) preco.textContent = formatar(p.preco); // Verifica condição.
      const wrapper = card.querySelector(".product-img-wrapper");
      if (wrapper) {
        let selo = wrapper.querySelector(".badge-soldout");
        if (!p.disponivel) {
          if (!selo) {
            selo = document.createElement("span");
            selo.className = "product-badge badge-soldout";
            selo.textContent = "ESGOTADO";
            wrapper.appendChild(selo);
          }
        } else if (selo) {
          selo.remove();
        }
      }
      card.classList.toggle("is-sold-out", !p.disponivel);
    } // Encerra bloco atual.
    for (const p of catalogo.filter(
      // Percorre valores repetidos.
      (
        p, // Define callback.
      ) =>
        // Produto pode estar disponivel ou esgotado.
        !cartoes.some((c) => Number(c.dataset.productId) === p.id) && // Combina condições.
        p.categoria !== "kids", // Continua instrução.
    )) {
      // Continua instrução.
      const sec = document.querySelector(`#${CSS.escape(p.categoria || "")}`); // Seleciona elemento HTML.
      const grid = sec?.querySelector(".cardapio-grid") || painel; // Seleciona elemento HTML.
      const article = document.createElement("article"); // Declara variável local.
      article.className = "product-card"; // Atualiza valor.
      article.dataset.productId = p.id; // Atualiza valor.
      article.dataset.category = p.categoria || "outros"; // Atualiza valor.
      article.innerHTML = `<div class="product-img-wrapper"><img class="product-img" loading="lazy" alt=""></div><div class="product-content"><h3 class="product-title"></h3><p class="product-desc">Produto disponível no cardápio.</p><div class="product-price"></div><div class="product-actions"><div class="qty-selector"><button class="qty-btn" type="button" aria-label="Diminuir">−</button><span class="qty-number">0</span><button class="qty-btn" type="button" aria-label="Aumentar">+</button></div><button class="btn-add-product" type="button">Adicionar</button></div></div>`; // Atualiza conteúdo HTML.
      if (!p.disponivel) {
        article.classList.add("is-sold-out");
        const selo = document.createElement("span");
        selo.className = "product-badge badge-soldout";
        selo.textContent = "ESGOTADO";
        article.querySelector(".product-img-wrapper").appendChild(selo);
      }
      article.querySelector(".product-title").textContent = p.nome; // Seleciona elemento HTML.
      article.querySelector(".product-price").textContent = formatar(p.preco); // Seleciona elemento HTML.
      const img = article.querySelector("img"); // Seleciona elemento HTML.
      if (p.imagem?.startsWith("/images/"))
        img.src = p.imagem; // Verifica condição lógica.
      else img.hidden = true; // Executa alternativa.
      grid.appendChild(article); // Executa instrução definida.
    } // Encerra bloco atual.
  } catch (err) {
    // Trata falha encontrada.
    console.error("Falha ao consultar catálogo:", err); // Registra diagnóstico.
  } // Fecha estrutura.
  function carrinhoAtual() {
    // Interpreta dados JSON.
    try {
      // Tenta operação.
      const c = JSON.parse(localStorage.getItem("pixelBurguer_pedido") || "[]"); // Lê armazenamento.
      return Array.isArray(c) ? c : []; // Retorna resultado.
    } catch {
      // Trata erro.
      return []; // Retorna resultado.
    } // Fecha estrutura.
  } // Fecha estrutura.
  function atualizarBadge() {
    // Seleciona elemento HTML.
    const b = document.querySelector(".badge-count"); // Seleciona elemento.
    if (b)
      // Verifica condição.
      b.textContent = carrinhoAtual().reduce(
        // Atualiza texto.
        (s, p) => s + Number(p.quantidade || 0), // Combina condições.
        0, // Continua instrução.
      ); // Fecha estrutura.
  } // Fecha estrutura.
  document.addEventListener("click", (e) => {
    // Registra evento interativo.
    const btn = e.target.closest(".qty-btn,.btn-add-product"); // Declara variável local.
    if (!btn) return; // Verifica condição.
    const card = btn.closest(".product-card"); // Controla visibilidade visual.
    if (!card || card.hidden) return;
    const produtoClicado = catalogo.find(
      (x) => x.id === Number(card.dataset.productId)
    );
    if (!produtoClicado || !produtoClicado.disponivel) return; // Verifica condição.
    const qty = card.querySelector(".qty-number"); // Seleciona elemento HTML.
    if (!qty) return; // Verifica condição.
    if (btn.classList.contains("qty-btn")) {
      // Verifica condição lógica.
      const botoes = [...card.querySelectorAll(".qty-btn")]; // Seleciona elementos HTML.
      qty.textContent = String(
        // Atualiza texto exibido.
        Math.max(0, Number(qty.textContent) + (btn === botoes[0] ? -1 : 1)), // Continua instrução.
      ); // Fecha estrutura.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.
    const p = catalogo.find((x) => x.id === Number(card.dataset.productId)); // Localiza elemento desejado.
    const qtd = Number(qty.textContent); // Atualiza texto exibido.
    if (!p || !p.disponivel || qtd < 1) {
      // Verifica condição lógica.
      alert("Escolha a quantidade de um produto disponível."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.
    const itens = carrinhoAtual(); // Localiza elemento desejado.
    const existente = itens.find((i) => Number(i.produto_id) === p.id); // Localiza elemento.
    if (existente)
      existente.quantidade += qtd; // Verifica condição lógica.
      // Executa alternativa.
    else
      itens.push({
        // Acrescenta item.
        produto_id: p.id, // Define produto_id.
        nome: p.nome, // Define nome.
        preco: Number(p.preco), // Define preco.
        quantidade: qtd, // Define quantidade.
      }); // Fecha estrutura.
    localStorage.setItem("pixelBurguer_pedido", JSON.stringify(itens)); // Converte dados JSON.
    qty.textContent = "0"; // Atualiza texto.
    atualizarBadge(); // Continua instrução.
    alert(`${qtd}x ${p.nome} adicionado(s) ao carrinho!`); // Executa instrução definida.
  }); // Finaliza estrutura atual.
  const campo = document.querySelector(
    // Seleciona elemento HTML.
    ".top-header .search-bar input[type=search]", // Define texto.
  ); // Fecha estrutura.
  if (campo)
    // Verifica condição lógica.
    campo.addEventListener("input", () => {
      // Registra evento.
      const busca = campo.value.toLocaleLowerCase("pt-BR"); // Consulta valor informado.
      document.querySelectorAll(".product-card").forEach((card) => {
        // Seleciona elementos HTML.
        const p = catalogo.find((x) => x.id === Number(card.dataset.productId)); // Localiza elemento desejado.
        card.hidden = // Controla visibilidade visual.
          !p || // Combina condições.

          !p.nome.toLocaleLowerCase("pt-BR").includes(busca); // Continua instrução.
      }); // Finaliza estrutura atual.
    }); // Finaliza estrutura atual.
  atualizarBadge(); // Executa instrução definida.
}); // Finaliza estrutura atual.
