"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => { // Registra manipulador de evento.
  // Registra evento interativo.
  const painel = document.querySelector(".cardapio-grid"); // Seleciona elemento HTML.
  if (!painel) return; // Verifica condição lógica.
  const cartoes = [...document.querySelectorAll(".product-card")]; // Seleciona elementos HTML.
  const formatar = ( // Inicializa variável formatar.
    n, // Declara variável local.
  ) => // Define função de retorno.
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); // Continua instrução em execução.
  const idsCategoria = {1:'hamburgueres',2:'acompanhamentos',3:'bebidas',4:'sobremesas',6:'combos'}; // Inicializa variável idsCategoria.
  function gridCategoria(p) { // Define função gridCategoria.
    const id = idsCategoria[p.categoria_id] || `categoria-${p.categoria_id}`; // Inicializa variável id.
    let sec = document.querySelector(`#${CSS.escape(id)}`); // Localiza elemento da página.
    if (!sec && painel.closest && p.categoria_id) { // Verifica condição antes de executar.
      sec = document.createElement('section'); sec.id = id; sec.className = 'menu-category-section'; // Cria elemento na página.
      sec.innerHTML = '<div class="category-section-header"><h2 class="category-section-title"></h2><span class="category-item-count"></span></div><div class="cardapio-grid"></div>'; // Define marcação do componente.
      sec.querySelector('h2').textContent = p.categoria; // Localiza elemento da página.
      painel.closest('main')?.append(sec); // Insere elemento na página.
    } // Encerra estrutura de código.
    return sec?.querySelector('.cardapio-grid') || painel; // Localiza elemento da página.
  } // Encerra estrutura de código.
  let catalogo = []; // Declara variável local.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const r = await pixelFetch("/api/cardapio"); // Envia requisição HTTP.
    if (!r.ok) throw new Error("Erro na API"); // Verifica condição de execução.
    catalogo = await r.json(); // Processa dados em JSON.
    for (const card of cartoes) { // Percorre elementos da coleção.
      // Percorre valores repetidos.
      const p = catalogo.find((x) => x.id === Number(card.dataset.productId)); // Localiza elemento desejado.
      card.hidden = !p || Number(p.categoria_id) === 5; // Controla visibilidade visual.
      if (!p || card.hidden) continue; // Verifica condição lógica.
      const titulo = card.querySelector(".product-title"), // Seleciona elemento HTML.
        preco = card.querySelector(".product-price"); // Seleciona elemento da página.
      if (titulo) titulo.textContent = p.nome; // Verifica condição lógica.
      if (preco) preco.textContent = formatar(p.preco); // Atualiza texto exibido.
      const descricao = card.querySelector('.product-desc'); if (descricao && p.descricao != null) descricao.textContent = p.descricao; // Localiza elemento da página.
      const img = card.querySelector('img'); if (img) { img.alt = p.nome; if (p.imagem?.startsWith('/images/')) img.src = p.imagem; } // Localiza elemento da página.
      if (p.categoria_id && card.parentElement) { const grid = gridCategoria(p); if (card.parentElement !== grid) grid.appendChild(card); } // Verifica condição de execução.
      const wrapper = card.querySelector(".product-img-wrapper"); // Localiza elemento da página.
      if (wrapper) { // Verifica condição antes de executar.
        let selo = wrapper.querySelector(".badge-soldout"); // Localiza elemento da página.
        if (!p.disponivel) { // Verifica condição antes de executar.
          if (!selo) { // Verifica condição antes de executar.
            selo = document.createElement("span"); // Cria elemento na página.
            selo.className = "product-badge badge-soldout"; // Atribui valor à variável.
            selo.textContent = "ESGOTADO"; // Atualiza texto exibido.
            wrapper.appendChild(selo); // Insere elemento na página.
          } // Encerra estrutura de código.
        } else if (selo) { // Executa condição alternativa.
          selo.remove(); // Completa instrução do bloco.
        } // Encerra estrutura de código.
      } // Encerra estrutura de código.
      card.classList.toggle("is-sold-out", !p.disponivel); // Atualiza classes do elemento.
    } // Encerra bloco atual.
    for (const p of catalogo.filter( // Percorre elementos da coleção.
      // Percorre valores repetidos.
      ( // Completa instrução do bloco.
        p, // Define função de retorno.
      ) => // Define função de retorno.
        // Produto pode estar disponivel ou esgotado.
        !cartoes.some((c) => Number(c.dataset.productId) === p.id) && // Combina condições da expressão.
        Number(p.categoria_id) !== 5 && !String(p.categoria || "").toLocaleLowerCase("pt-BR").includes("kids"), // Continua instrução em execução.
    )) { // Completa instrução do bloco.
      // Continua instrução em execução.
      const grid = gridCategoria(p); // Inicializa variável grid.
      const article = document.createElement("article"); // Declara variável local.
      article.className = "product-card"; // Atualiza valor da variável.
      article.dataset.productId = p.id; // Atualiza valor da variável.
      article.dataset.category = p.categoria || "outros"; // Atualiza valor da variável.
      article.innerHTML = `<div class="product-img-wrapper"><img class="product-img" loading="lazy" alt=""></div><div class="product-content"><h3 class="product-title"></h3><p class="product-desc">Produto disponível no cardápio.</p><div class="product-price"></div><div class="product-actions"><div class="qty-selector"><button class="qty-btn" type="button" aria-label="Diminuir">−</button><span class="qty-number">0</span><button class="qty-btn" type="button" aria-label="Aumentar">+</button></div><button class="btn-add-product" type="button">Adicionar</button></div></div>`; // Atualiza conteúdo HTML.
      if (!p.disponivel) { // Verifica condição antes de executar.
        article.classList.add("is-sold-out"); // Atualiza classes do elemento.
        const selo = document.createElement("span"); // Cria elemento na página.
        selo.className = "product-badge badge-soldout"; // Atribui valor à variável.
        selo.textContent = "ESGOTADO"; // Atualiza texto exibido.
        article.querySelector(".product-img-wrapper").appendChild(selo); // Localiza elemento da página.
      } // Encerra estrutura de código.
      article.querySelector(".product-desc").textContent = p.descricao || "Produto do cardápio."; // Localiza elemento da página.
      article.querySelector(".product-title").textContent = p.nome; // Seleciona elemento HTML.
      article.querySelector(".product-price").textContent = formatar(p.preco); // Seleciona elemento HTML.
      const img = article.querySelector("img"); // Seleciona elemento HTML.
      if (p.imagem?.startsWith("/images/")) // Verifica condição antes de executar.
        img.src = p.imagem; // Verifica condição lógica.
      else img.hidden = true; // Executa alternativa da condição.
      img.alt = p.nome; // Atribui valor à variável.
      grid.appendChild(article); // Executa instrução definida.
    } // Encerra bloco atual.
    for (const sec of document.querySelectorAll('.menu-category-section')) { // Seleciona elementos da página.
      const contador = sec.querySelector('.category-item-count'); if (contador) contador.textContent = `${sec.querySelectorAll('.product-card:not([hidden])').length} itens`; // Seleciona elementos da página.
    } // Encerra estrutura de código.
  } catch (err) { // Trata falha da operação.
    // Trata falha encontrada.
    console.error("Falha ao consultar catálogo:", err); // Registra mensagem no terminal.
    const aviso = document.createElement("p"); aviso.setAttribute("role", "alert"); aviso.textContent = "Não foi possível carregar o cardápio. Tente novamente."; painel.prepend(aviso); // Registra diagnóstico no terminal.
  } // Encerra estrutura de código.
  async function atualizarDisponibilidade() { // Define função atualizarDisponibilidade.
    if (document.visibilityState === "hidden") return; // Verifica condição antes de executar.
    try { // Inicia operação protegida.
      const resposta = await pixelFetch("/api/cardapio"); // Envia requisição HTTP.
      if (!resposta.ok) throw new Error("Falha ao atualizar disponibilidade dos produtos."); // Interrompe operação com erro.
      catalogo = await resposta.json(); // Processa dados em JSON.
      for (const card of document.querySelectorAll(".product-card[data-product-id]")) { // Seleciona elementos da página.
        const produto = catalogo.find((item) => item.id === Number(card.dataset.productId)); // Inicializa variável produto.
        if (!produto) continue; // Verifica condição antes de executar.
        card.classList.toggle("is-sold-out", !produto.disponivel); // Atualiza classes do elemento.
        const wrapper = card.querySelector(".product-img-wrapper"); // Localiza elemento da página.
        if (!wrapper) continue; // Verifica condição antes de executar.
        let selo = wrapper.querySelector(".badge-soldout"); // Localiza elemento da página.
        if (!produto.disponivel && !selo) { // Verifica condição antes de executar.
          selo = document.createElement("span"); // Cria elemento na página.
          selo.className = "product-badge badge-soldout"; // Atribui valor à variável.
          selo.textContent = "ESGOTADO"; // Atualiza texto exibido.
          wrapper.appendChild(selo); // Insere elemento na página.
        } else if (produto.disponivel && selo) { // Executa condição alternativa.
          selo.remove(); // Completa instrução do bloco.
        } // Encerra estrutura de código.
      } // Encerra estrutura de código.
    } catch (erro) { // Trata falha da operação.
      console.error("Falha ao atualizar disponibilidade do cardápio:", erro); // Registra mensagem no terminal.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
  setInterval(atualizarDisponibilidade, 10000); // Completa instrução do bloco.
  function carrinhoAtual() { // Define função carrinhoAtual.
    // Interpreta dados JSON.
    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const c = JSON.parse(localStorage.getItem("pixelBurguer_pedido") || "[]"); // Lê armazenamento.
      return Array.isArray(c) ? c : []; // Retorna resultado da operação.
    } catch { // Trata falha da operação.
      // Trata erro da operação.
      return []; // Retorna resultado da operação.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
  function atualizarBadge() { // Define função atualizarBadge.
    // Seleciona elemento HTML.
    const b = document.querySelector(".badge-count"); // Seleciona elemento da página.
    if (b) // Verifica condição antes de executar.
      // Verifica condição de execução.
      b.textContent = carrinhoAtual().reduce( // Atualiza texto exibido.
        // Atualiza texto do elemento.
        (s, p) => s + Number(p.quantidade || 0), // Combina condições da expressão.
        0, // Continua instrução em execução.
      ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
  function atualizarResumoPedido() { // Define função atualizarResumoPedido.
    const titulo = document.querySelector(".cart-bar-text h4"); // Localiza elemento da página.
    const totalEl = document.querySelector(".cart-bar-text p strong"); // Localiza elemento da página.
    const itens = carrinhoAtual(); // Inicializa variável itens.
    const quantidade = itens.reduce( // Inicializa variável quantidade.
      (soma, item) => soma + (Number(item.quantidade) || 0), // Define função de retorno.
      0, // Completa instrução do bloco.
    ); // Encerra estrutura de código.
    const total = itens.reduce( // Inicializa variável total.
      (soma, item) => // Define função de retorno.
        soma + (Number(item.preco) || 0) * (Number(item.quantidade) || 0), // Continua avaliação da expressão.
      0, // Completa instrução do bloco.
    ); // Encerra estrutura de código.
    if (titulo) { // Verifica condição antes de executar.
      titulo.textContent = `Pedido da Mesa (${quantidade} ${quantidade === 1 ? "item" : "itens"})`; // Atualiza texto exibido.
    } // Encerra estrutura de código.
    if (totalEl) totalEl.textContent = formatar(total); // Atualiza texto exibido.
  } // Encerra estrutura de código.
  document.addEventListener("click", (e) => { // Registra manipulador de evento.
    // Registra evento interativo.
    const btn = e.target.closest(".qty-btn,.btn-add-product"); // Declara variável local.
    if (!btn) return; // Verifica condição de execução.
    const card = btn.closest(".product-card"); // Controla visibilidade visual.
    if (!card || card.hidden) return; // Verifica condição antes de executar.
    const produtoClicado = catalogo.find( // Inicializa variável produtoClicado.
      (x) => x.id === Number(card.dataset.productId) // Define função de retorno.
    ); // Encerra estrutura de código.
    if (!produtoClicado || !produtoClicado.disponivel) return; // Verifica condição de execução.
    const qty = card.querySelector(".qty-number"); // Seleciona elemento HTML.
    if (!qty) return; // Verifica condição de execução.
    if (btn.classList.contains("qty-btn")) { // Atualiza classes do elemento.
      // Verifica condição lógica.
      const botoes = [...card.querySelectorAll(".qty-btn")]; // Seleciona elementos HTML.
      qty.textContent = String( // Atualiza texto exibido.
        // Atualiza texto exibido.
        Math.max(0, Number(qty.textContent) + (btn === botoes[0] ? -1 : 1)), // Continua instrução em execução.
      ); // Encerra estrutura de código.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.
    const p = catalogo.find((x) => x.id === Number(card.dataset.productId)); // Localiza elemento desejado.
    const qtd = Number(qty.textContent); // Atualiza texto exibido.
    if (!p || !p.disponivel || qtd < 1) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      alert("Escolha a quantidade de um produto disponível."); // Continua instrução em execução.
      return; // Retorna resultado da operação.
    } // Encerra estrutura de código.
    const itens = carrinhoAtual(); // Localiza elemento desejado.
    const existente = itens.find((i) => Number(i.produto_id) === p.id); // Localiza elemento.
    if (existente) // Verifica condição antes de executar.
      existente.quantidade += qtd; // Verifica condição lógica.
      // Executa alternativa da condição.
    else // Executa condição alternativa.
      itens.push({ // Completa instrução do bloco.
        // Acrescenta item à coleção.
        produto_id: p.id, // Define valor de produto_id.
        nome: p.nome, // Define valor de nome.
        preco: Number(p.preco), // Define valor de preco.
        quantidade: qtd, // Define valor de quantidade.
      }); // Encerra estrutura de código.
    localStorage.setItem("pixelBurguer_pedido", JSON.stringify(itens)); // Converte dados JSON.
    qty.textContent = "0"; // Atualiza texto do elemento.
    atualizarBadge(); // Continua instrução em execução.
    atualizarResumoPedido(); // Completa instrução do bloco.
    window.mostrarAvisoCarrinho(`${qtd}x ${p.nome} adicionado(s) ao carrinho!`); // Completa instrução do bloco.
  }); // Finaliza estrutura atual.
  const campo = document.querySelector( // Localiza elemento da página.
    // Seleciona elemento HTML.
    ".top-header .search-bar input[type=search]", // Define valor de texto.
  ); // Encerra estrutura de código.
  if (campo) // Verifica condição antes de executar.
    // Verifica condição lógica.
    campo.addEventListener("input", () => { // Registra manipulador de evento.
      // Registra evento da interface.
      const busca = campo.value.toLocaleLowerCase("pt-BR"); // Consulta valor informado.
      document.querySelectorAll(".product-card").forEach((card) => { // Seleciona elementos da página.
        // Seleciona elementos HTML.
        const p = catalogo.find((x) => x.id === Number(card.dataset.productId)); // Localiza elemento desejado.
        card.hidden = // Controla visibilidade visual.
          !p || Number(p.categoria_id) === 5 || // Combina condições da expressão.

          !p.nome.toLocaleLowerCase("pt-BR").includes(busca); // Continua instrução em execução.
      }); // Finaliza estrutura atual.
    }); // Finaliza estrutura atual.
  const filtrosCategoria = [ // Inicializa variável filtrosCategoria.
    ...document.querySelectorAll(".category-filter-nav .category-pill"), // Seleciona elementos da página.
  ]; // Encerra estrutura de código.
  function ativarFiltroCategoria(hash) { // Define função ativarFiltroCategoria.
    const selecionado = filtrosCategoria.find( // Inicializa variável selecionado.
      (filtro) => filtro.getAttribute("href") === hash, // Define função de retorno.
    ); // Encerra estrutura de código.
    if (!selecionado) return; // Verifica condição antes de executar.
    for (const filtro of filtrosCategoria) { // Percorre elementos da coleção.
      const ativo = filtro === selecionado; // Inicializa variável ativo.
      filtro.classList.toggle("active", ativo); // Atualiza classes do elemento.
      if (ativo) filtro.setAttribute("aria-current", "location"); // Define atributo do elemento.
      else filtro.removeAttribute("aria-current"); // Executa condição alternativa.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
  for (const filtro of filtrosCategoria) { // Percorre elementos da coleção.
    filtro.addEventListener("click", () => // Registra manipulador de evento.
      ativarFiltroCategoria(filtro.getAttribute("href")), // Completa instrução do bloco.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
  ativarFiltroCategoria(window.location?.hash || "#todos"); // Continua avaliação da expressão.
  window.addEventListener?.("hashchange", () => // Define função de retorno.
    ativarFiltroCategoria(window.location.hash), // Completa instrução do bloco.
  ); // Encerra estrutura de código.
  atualizarBadge(); // Executa instrução definida.
  atualizarResumoPedido(); // Completa instrução do bloco.
}); // Finaliza estrutura atual.
