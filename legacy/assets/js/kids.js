const CHAVE_CARRINHO = "pixelBurguer_pedido"; // Define CHAVE_CARRINHO.

document.querySelectorAll(".kids-product .qty-selector").forEach((selector) => {
  // Seleciona elemento.
  const quantidade = selector.querySelector(".qty-number"); // Seleciona elemento.
  const botoes = selector.querySelectorAll(".qty-btn"); // Seleciona elemento.

  if (!quantidade || botoes.length < 2) return; // Verifica condição.

  botoes[0].addEventListener("click", () => {
    // Registra evento.
    if (botao.disabled) return; // Verifica condição.

    botao.disabled = true; // Atualiza valor.
    const atual = Number(quantidade.textContent) || 1; // Define atual.
    quantidade.textContent = String(Math.max(1, atual - 1)); // Atualiza texto.
  }); // Fecha estrutura.

  botoes[1].addEventListener("click", () => {
    // Registra evento.
    const atual = Number(quantidade.textContent) || 1; // Define atual.
    quantidade.textContent = String(atual + 1); // Atualiza texto.
  }); // Fecha estrutura.
}); // Fecha estrutura.

function obterCarrinhoKids() {
  // Define obterCarrinhoKids.
  try {
    // Tenta operação.
    const dados = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]"); // Lê armazenamento.

    if (!Array.isArray(dados)) {
      // Verifica condição.
      return []; // Retorna resultado.
    } // Fecha estrutura.

    return dados.filter((item) => {
      // Retorna resultado.
      return (
        // Retorna resultado.
        item && // Combina condições.
        typeof item.nome === "string" && // Combina condições.
        item.nome.trim() !== "" && // Combina condições.
        Number.isFinite(Number(item.preco)) && // Combina condições.
        Number(item.preco) >= 0 && // Combina condições.
        Number.isInteger(Number(item.quantidade)) && // Combina condições.
        Number(item.quantidade) >= 1 // Continua instrução.
      ); // Fecha estrutura.
    }); // Fecha estrutura.
  } catch (erro) {
    // Trata erro.
    console.error("Erro ao ler o carrinho:", erro); // Registra diagnóstico.
    return []; // Retorna resultado.
  } // Fecha estrutura.
} // Fecha estrutura.

document.querySelectorAll(".kids-product .btn-add-product").forEach((botao) => {
  // Seleciona elemento.
  botao.addEventListener("click", () => {
    // Registra evento.
    const produto = botao.closest(".kids-product"); // Define produto.

    if (!produto) return; // Verifica condição.

    const nomeElemento = produto.querySelector("h3"); // Seleciona elemento.
    const precoElemento = produto.querySelector(".product-price"); // Seleciona elemento.
    const quantidadeElemento = produto.querySelector(".qty-number"); // Seleciona elemento.

    if (!nomeElemento || !precoElemento || !quantidadeElemento) {
      // Verifica condição.
      alert("Não foi possível identificar os dados deste produto."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const nome = nomeElemento.textContent.trim(); // Define nome.

    const textoPreco = precoElemento.textContent // Define textoPreco.
      .replace(/[^\d,.-]/g, "") // Encadeia replace.
      .replace(/\./g, "") // Encadeia replace.
      .replace(",", "."); // Encadeia replace.

    const preco = Number(textoPreco); // Define preco.
    const quantidade = Math.floor(Number(quantidadeElemento.textContent)); // Define quantidade.

    if (
      // Verifica condição.
      !nome || // Combina condições.
      !Number.isFinite(preco) || // Combina condições.
      preco < 0 || // Combina condições.
      !Number.isInteger(quantidade) || // Combina condições.
      quantidade < 1 // Continua instrução.
    ) {
      // Continua instrução.
      alert("Confira o preço e a quantidade do produto."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const carrinho = obterCarrinhoKids(); // Define carrinho.

    const existente = carrinho.find((item) => item.nome === nome); // Localiza elemento.

    if (existente) {
      // Verifica condição.
      existente.quantidade = (Number(existente.quantidade) || 0) + quantidade; // Atualiza valor.
    } else {
      // Executa alternativa.
      carrinho.push({
        // Acrescenta item.
        nome: nome, // Define nome.
        preco: preco, // Define preco.
        quantidade: quantidade, // Define quantidade.
      }); // Fecha estrutura.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho)); // Salva localmente.

      alert(`${quantidade}x ${nome} adicionado(s) ao carrinho!`); // Continua instrução.

      alert(`${quantidade}x ${nome} adicionado(s) ao carrinho!`); // Continua instrução.
      botao.disabled = false; // Atualiza valor.
      quantidadeElemento.textContent = "1"; // Atualiza texto.

      botao.disabled = false; // Atualiza valor.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao salvar o carrinho:", erro); // Registra diagnóstico.
      alert("Não foi possível salvar o produto. Tente novamente."); // Continua instrução.
    } // Fecha estrutura.
  }); // Fecha estrutura.
}); // Fecha estrutura.

const campoPesquisaKids = document.querySelector(
  // Seleciona elemento.
  '.top-header .search-bar input[type="search"]', // Define texto.
); // Fecha estrutura.

if (campoPesquisaKids) {
  // Verifica condição.
  campoPesquisaKids.addEventListener("input", () => {
    // Registra evento.
    const pesquisa = campoPesquisaKids.value.trim().toLocaleLowerCase("pt-BR"); // Define pesquisa.

    const produtosKids = document.querySelectorAll(".kids-product"); // Seleciona elemento.

    produtosKids.forEach((produto) => {
      // Define callback.
      const nome = produto.querySelector("h3")?.textContent || ""; // Seleciona elemento.
      const descricao = produto.querySelector("p")?.textContent || ""; // Seleciona elemento.
      const categoria = // Define categoria.
        produto.querySelector(".kids-product-category")?.textContent || ""; // Seleciona elemento.

      const textoProduto = // Define textoProduto.
        `${nome} ${descricao} ${categoria}`.toLocaleLowerCase("pt-BR"); // Define texto.

      produto.style.display = textoProduto.includes(pesquisa) ? "" : "none"; // Atualiza valor.
    }); // Fecha estrutura.

    document.querySelectorAll(".kids-catalog").forEach((secao) => {
      // Seleciona elemento.
      const produtosVisiveis = secao.querySelectorAll(
        // Seleciona elemento.
        ".kids-product:not([style*='display: none'])", // Define texto.
      ); // Fecha estrutura.

      const contador = secao.querySelector(".kids-heading > p"); // Seleciona elemento.

      if (contador) {
        // Verifica condição.
        const total = produtosVisiveis.length; // Define total.
        contador.textContent = pesquisa // Atualiza texto.
          ? `${total} ${total === 1 ? "produto encontrado" : "produtos encontrados"}` // Seleciona valor.
          : secao.id === "kids-produtos" // Seleciona valor.
            ? "8 lanches" // Seleciona valor.
            : "8 sobremesas"; // Seleciona valor.
      } // Fecha estrutura.
    }); // Fecha estrutura.
  }); // Fecha estrutura.
} // Fecha estrutura.
