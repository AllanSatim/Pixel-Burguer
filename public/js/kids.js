const CHAVE_CARRINHO = "pixelBurguer_pedido"; // Inicializa variável CHAVE_CARRINHO.
let catalogoKids = []; // Inicializa variável catalogoKids.
let kidsCarregado = false; // Inicializa variável kidsCarregado.
async function atualizarKids() { // Define função atualizarKids.
  const cards = [...document.querySelectorAll('.kids-product')]; // Seleciona elementos da página.
  try { // Inicia operação protegida.
    const r = await pixelFetch('/api/cardapio'); if (!r.ok) throw new Error('Falha na API'); // Envia requisição HTTP.
    catalogoKids = (await r.json()).filter(p => Number(p.categoria_id) === 5); // Processa dados em JSON.
    const grade = document.querySelector('.kids-grid'); // Localiza elemento da página.
    const modelo = cards[0]?.cloneNode(true); // Inicializa variável modelo.
    for (const p of catalogoKids) { // Percorre elementos da coleção.
      if (!cards.some(c => Number(c.dataset.productId) === Number(p.id)) && modelo && grade) { // Verifica condição antes de executar.
        const novo = modelo.cloneNode(true); novo.dataset.productId = p.id; novo.dataset.novo = "1"; grade.append(novo); cards.push(novo); // Insere elemento na página.
        ligarQuantidade(novo.querySelector('.qty-selector')); ligarProduto(novo.querySelector('.btn-add-product')); // Localiza elemento da página.
      } // Encerra estrutura de código.
    } // Encerra estrutura de código.
    for (const card of cards) { // Percorre elementos da coleção.
      const p = catalogoKids.find(x => Number(x.id) === Number(card.dataset.productId)); // Inicializa variável p.
      card.hidden = !p; if (!p) continue; // Controla visibilidade do elemento.
      card.querySelector('h3').textContent = p.nome; // Localiza elemento da página.
      const descricao = card.querySelector('.kids-product-body p'); if (descricao && (p.descricao != null || card.dataset.novo)) descricao.textContent = p.descricao || 'Produto do menu Kids.'; // Localiza elemento da página.
      if (card.dataset.novo) card.querySelector('.kids-product-category').textContent = 'Kids'; // Localiza elemento da página.
      card.querySelector('.product-price').textContent = Number(p.preco).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); // Localiza elemento da página.
      const img=card.querySelector('img'); if(img) {img.alt=p.nome;if(p.imagem?.startsWith('/images/')) img.src=p.imagem; else if(card.dataset.novo) img.hidden = true;} // Localiza elemento da página.
      const botao=card.querySelector('.btn-add-product'); botao.disabled=!p.disponivel; botao.setAttribute('aria-label',`Adicionar ${p.nome} ao pedido`); // Localiza elemento da página.
      if(!p.disponivel) botao.textContent='Esgotado'; // Atualiza texto exibido.
    } // Encerra estrutura de código.
    kidsCarregado = true; // Atribui valor à variável.
  } catch(e) { console.error(e); alert('Não foi possível carregar o menu Kids. Tente novamente.'); } // Registra mensagem no terminal.
} // Declara variável local.

function ligarQuantidade(selector) { // Define função ligarQuantidade.
  if (!selector) return; // Verifica condição antes de executar.
  // Seleciona elementos HTML.
  const quantidade = selector.querySelector(".qty-number"); // Seleciona elemento HTML.
  const botoes = selector.querySelectorAll(".qty-btn"); // Seleciona elementos HTML.

  if (!quantidade || botoes.length < 2) return; // Verifica condição lógica.

  botoes[0].addEventListener("click", () => { // Registra manipulador de evento.
    // Registra evento interativo.
    const atual = Number(quantidade.textContent) || 0; // Atualiza texto exibido.
    quantidade.textContent = String(Math.max(0, atual - 1)); // Atualiza texto exibido.
  }); // Finaliza estrutura atual.

  botoes[1].addEventListener("click", () => { // Registra manipulador de evento.
    // Registra evento interativo.
    const atual = Number(quantidade.textContent) || 0; // Atualiza texto exibido.
    quantidade.textContent = String(atual + 1); // Atualiza texto exibido.
  }); // Finaliza estrutura atual.
} // Encerra estrutura de código.
document.querySelectorAll(".kids-product .qty-selector").forEach(ligarQuantidade); // Seleciona elementos da página.

function obterCarrinhoKids() { // Define função obterCarrinhoKids.
  // Recupera dados solicitados.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const dados = JSON.parse( // Interpreta conteúdo em JSON.
      // Interpreta dados JSON.
      localStorage.getItem(CHAVE_CARRINHO) || "[]", // Recupera informação local.
    ); // Finaliza estrutura atual.

    if (!Array.isArray(dados)) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      return []; // Retorna resultado calculado.
    } // Encerra bloco atual.

    return dados.filter((item) => { // Retorna resultado da operação.
      // Retorna resultado calculado.
      return ( // Retorna resultado da operação.
        // Retorna resultado calculado.
        item && // Executa instrução definida.
        typeof item.nome === "string" && // Executa instrução definida.
        item.nome.trim() !== "" && // Executa instrução definida.
        Number.isFinite(Number(item.preco)) && // Executa instrução definida.
        Number(item.preco) >= 0 && // Executa instrução definida.
        Number.isInteger(Number(item.quantidade)) && // Executa instrução definida.
        Number(item.quantidade) >= 1 // Executa instrução definida.
      ); // Finaliza estrutura atual.
    }); // Finaliza estrutura atual.
  } catch (erro) { // Trata falha da operação.
    // Trata falha encontrada.
    console.error("Erro ao ler o carrinho:", erro); // Registra falha técnica.
    return []; // Retorna resultado calculado.
  } // Encerra bloco atual.
} // Encerra bloco atual.

function atualizarResumoPedidoKids() { // Define função atualizarResumoPedidoKids.
  const itens = obterCarrinhoKids(); // Inicializa variável itens.
  const quantidade = itens.reduce( // Inicializa variável quantidade.
    (soma, item) => soma + Number(item.quantidade || 0), // Define função de retorno.
    0, // Completa instrução do bloco.
  ); // Encerra estrutura de código.
  const total = itens.reduce( // Inicializa variável total.
    (soma, item) => soma + Number(item.preco || 0) * Number(item.quantidade || 0), // Define função de retorno.
    0, // Completa instrução do bloco.
  ); // Encerra estrutura de código.
  const badge = document.querySelector(".badge-count"); // Localiza elemento da página.
  const titulo = document.querySelector(".cart-bar-text h4"); // Localiza elemento da página.
  const totalEl = document.querySelector(".cart-bar-text p strong"); // Localiza elemento da página.
  if (badge) badge.textContent = String(quantidade); // Atualiza texto exibido.
  if (titulo) // Verifica condição antes de executar.
    titulo.textContent = `Pedido da Mesa (${quantidade} ${quantidade === 1 ? "item" : "itens"})`; // Atualiza texto exibido.
  if (totalEl) // Verifica condição antes de executar.
    totalEl.textContent = total.toLocaleString("pt-BR", { // Atualiza texto exibido.
      style: "currency", // Define propriedade style.
      currency: "BRL", // Define propriedade currency.
    }); // Encerra estrutura de código.
} // Encerra estrutura de código.

function ligarProduto(botao) { // Define função ligarProduto.
  if (!botao) return; // Verifica condição antes de executar.
  // Seleciona elementos HTML.
  botao.addEventListener("click", () => { // Registra manipulador de evento.
    // Registra evento interativo.
    const produto = botao.closest(".kids-product"); // Declara variável local.

    if (!produto) return; // Verifica condição antes de executar.
    const registro = catalogoKids.find(p => Number(p.id) === Number(produto.dataset.productId)); // Inicializa variável registro.
    if (!kidsCarregado || !registro?.disponivel) return alert("Produto indisponível ou catálogo ainda não carregado."); // Verifica condição lógica.

    const nomeElemento = produto.querySelector("h3"); // Seleciona elemento HTML.
    const precoElemento = produto.querySelector(".product-price"); // Seleciona elemento HTML.
    const quantidadeElemento = produto.querySelector(".qty-number"); // Seleciona elemento HTML.

    if (!nomeElemento || !precoElemento || !quantidadeElemento) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      alert("Não foi possível identificar os dados deste produto."); // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.

    const nome = nomeElemento.textContent.trim(); // Atualiza texto exibido.

    const textoPreco = precoElemento.textContent // Atualiza texto exibido.
      .replace(/[^\d,.-]/g, "") // Continua chamada encadeada.
      .replace(/\./g, "") // Continua chamada encadeada.
      .replace(",", "."); // Continua chamada encadeada.

    const preco = Number(textoPreco); // Declara variável local.
    const quantidade = Math.floor(Number(quantidadeElemento.textContent)); // Atualiza texto exibido.

    if ( // Verifica condição antes de executar.
      // Verifica condição lógica.
      !nome || // Executa instrução definida.
      !Number.isFinite(preco) || // Executa instrução definida.
      preco < 0 || // Executa instrução definida.
      !Number.isInteger(quantidade) || // Executa instrução definida.
      quantidade < 1 // Executa instrução definida.
    ) { // Completa instrução do bloco.
      // Encerra bloco atual.
      alert("Confira o preço e a quantidade do produto."); // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.

    const carrinho = obterCarrinhoKids(); // Declara variável local.

    const existente = carrinho.find((item) => Number(item.produto_id) === Number(registro.id)); // Localiza elemento desejado.

    if (existente) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      existente.quantidade = (Number(existente.quantidade) || 0) + quantidade; // Atualiza valor existente.
    } else { // Executa condição alternativa.
      // Trata alternativa lógica.
      carrinho.push({ // Completa instrução do bloco.
        // Adiciona elemento listado.
        nome: nome, // Define propriedade interna.
        produto_id: Number(produto.dataset.productId), // Define propriedade interna.
        preco: preco, // Define propriedade interna.
        quantidade: quantidade, // Define propriedade interna.
      }); // Finaliza estrutura atual.
    } // Encerra bloco atual.

    try { // Inicia operação protegida.
      // Inicia execução protegida.
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho)); // Converte dados JSON.
      atualizarResumoPedidoKids(); // Completa instrução do bloco.

      window.mostrarAvisoCarrinho(`${quantidade}x ${nome} adicionado(s) ao carrinho!`); // Completa instrução do bloco.

      quantidadeElemento.textContent = "0"; // Atualiza texto exibido.
    } catch (erro) { // Trata falha da operação.
      // Trata falha encontrada.
      console.error("Erro ao salvar o carrinho:", erro); // Registra falha técnica.
      alert("Não foi possível salvar o produto. Tente novamente."); // Executa instrução definida.
    } // Encerra bloco atual.
  }); // Finaliza estrutura atual.
} // Encerra estrutura de código.
document.querySelectorAll(".kids-product .btn-add-product").forEach(ligarProduto); // Seleciona elementos da página.
atualizarKids(); // Completa instrução do bloco.
atualizarResumoPedidoKids(); // Completa instrução do bloco.

const campoPesquisaKids = document.querySelector( // Localiza elemento da página.
  // Seleciona elemento HTML.
  "#kids-search", // Define conteúdo textual.
); // Finaliza estrutura atual.

if (campoPesquisaKids) { // Verifica condição antes de executar.
  // Verifica condição lógica.
  campoPesquisaKids.addEventListener("input", () => { // Registra manipulador de evento.
    // Registra evento interativo.
    const pesquisa = campoPesquisaKids.value // Consulta valor informado.
      .trim() // Continua chamada encadeada.
      .toLocaleLowerCase("pt-BR"); // Continua chamada encadeada.

    const produtosKids = document.querySelectorAll(".kids-product"); // Seleciona elementos HTML.

    produtosKids.forEach((produto) => { // Executa ação por elemento.
      // Percorre coleção existente.
      const nome = produto.querySelector("h3")?.textContent || ""; // Seleciona elemento HTML.
      produto.style.display = nome.toLocaleLowerCase("pt-BR").includes(pesquisa) // Altera estilo visual.
        ? // Continua condição lógica.
          "" // Define valor de texto.
        : // Executa instrução definida.
          "none"; // Define valor de texto.
    }); // Finaliza estrutura atual.

    document.querySelectorAll(".kids-catalog").forEach((secao) => { // Seleciona elementos da página.
      // Seleciona elementos HTML.
      const produtosVisiveis = secao.querySelectorAll( // Seleciona elementos da página.
        // Seleciona elementos HTML.
        '.kids-product:not([hidden]):not([style*="display: none"])', // Define conteúdo textual.
      ); // Finaliza estrutura atual.

      const contador = secao.querySelector(".kids-heading p"); // Seleciona elemento HTML.

      if (contador) { // Verifica condição antes de executar.
        // Verifica condição lógica.
        const total = produtosVisiveis.length; // Declara variável local.
        contador.textContent = pesquisa // Atualiza texto exibido.
          ? // Continua condição lógica.
            `${total} ${total === 1 ? "produto encontrado" : "produtos encontrados"}` // Define conteúdo textual.
          : // Executa instrução definida.
            secao.id === "kids-produtos" // Atualiza valor existente.
            ? // Continua condição lógica.
              `${total} lanches` // Define valor de texto.
            : // Executa instrução definida.
              `${total} sobremesas`; // Define valor de texto.
      } // Encerra bloco atual.
    }); // Finaliza estrutura atual.
  }); // Finaliza estrutura atual.
} // Encerra bloco atual.
