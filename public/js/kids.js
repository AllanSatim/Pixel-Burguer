const CHAVE_CARRINHO = "pixelBurguer_pedido"; // Declara variável local.

document.querySelectorAll(".kids-product .qty-selector").forEach((selector) => {
  // Seleciona elementos HTML.
  const quantidade = selector.querySelector(".qty-number"); // Seleciona elemento HTML.
  const botoes = selector.querySelectorAll(".qty-btn"); // Seleciona elementos HTML.

  if (!quantidade || botoes.length < 2) return; // Verifica condição lógica.

  botoes[0].addEventListener("click", () => {
    // Registra evento interativo.
    const atual = Number(quantidade.textContent) || 0; // Atualiza texto exibido.
    quantidade.textContent = String(Math.max(0, atual - 1)); // Atualiza texto exibido.
  }); // Finaliza estrutura atual.

  botoes[1].addEventListener("click", () => {
    // Registra evento interativo.
    const atual = Number(quantidade.textContent) || 0; // Atualiza texto exibido.
    quantidade.textContent = String(atual + 1); // Atualiza texto exibido.
  }); // Finaliza estrutura atual.
}); // Finaliza estrutura atual.

function obterCarrinhoKids() {
  // Recupera dados solicitados.
  try {
    // Inicia execução protegida.
    const dados = JSON.parse(
      // Interpreta dados JSON.
      localStorage.getItem(CHAVE_CARRINHO) || "[]", // Recupera informação local.
    ); // Finaliza estrutura atual.

    if (!Array.isArray(dados)) {
      // Verifica condição lógica.
      return []; // Retorna resultado calculado.
    } // Encerra bloco atual.

    return dados.filter((item) => {
      // Retorna resultado calculado.
      return (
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
  } catch (erro) {
    // Trata falha encontrada.
    console.error("Erro ao ler o carrinho:", erro); // Registra falha técnica.
    return []; // Retorna resultado calculado.
  } // Encerra bloco atual.
} // Encerra bloco atual.

document.querySelectorAll(".kids-product .btn-add-product").forEach((botao) => {
  // Seleciona elementos HTML.
  botao.addEventListener("click", () => {
    // Registra evento interativo.
    const produto = botao.closest(".kids-product"); // Declara variável local.

    if (!produto) return; // Verifica condição lógica.

    const nomeElemento = produto.querySelector("h3"); // Seleciona elemento HTML.
    const precoElemento = produto.querySelector(".product-price"); // Seleciona elemento HTML.
    const quantidadeElemento = produto.querySelector(".qty-number"); // Seleciona elemento HTML.

    if (!nomeElemento || !precoElemento || !quantidadeElemento) {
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

    if (
      // Verifica condição lógica.
      !nome || // Executa instrução definida.
      !Number.isFinite(preco) || // Executa instrução definida.
      preco < 0 || // Executa instrução definida.
      !Number.isInteger(quantidade) || // Executa instrução definida.
      quantidade < 1 // Executa instrução definida.
    ) {
      // Encerra bloco atual.
      alert("Confira o preço e a quantidade do produto."); // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.

    const carrinho = obterCarrinhoKids(); // Declara variável local.

    const existente = carrinho.find((item) => item.nome === nome); // Localiza elemento desejado.

    if (existente) {
      // Verifica condição lógica.
      existente.quantidade = (Number(existente.quantidade) || 0) + quantidade; // Atualiza valor existente.
    } else {
      // Trata alternativa lógica.
      carrinho.push({
        // Adiciona elemento listado.
        nome: nome, // Define propriedade interna.
        produto_id: Number(produto.dataset.productId), // Define propriedade interna.
        preco: preco, // Define propriedade interna.
        quantidade: quantidade, // Define propriedade interna.
      }); // Finaliza estrutura atual.
    } // Encerra bloco atual.

    try {
      // Inicia execução protegida.
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho)); // Converte dados JSON.

      alert(`${quantidade}x ${nome} adicionado(s) ao carrinho!`); // Executa instrução definida.

      quantidadeElemento.textContent = "0"; // Atualiza texto exibido.
    } catch (erro) {
      // Trata falha encontrada.
      console.error("Erro ao salvar o carrinho:", erro); // Registra falha técnica.
      alert("Não foi possível salvar o produto. Tente novamente."); // Executa instrução definida.
    } // Encerra bloco atual.
  }); // Finaliza estrutura atual.
}); // Finaliza estrutura atual.

const campoPesquisaKids = document.querySelector(
  // Seleciona elemento HTML.
  "#kids-search", // Define conteúdo textual.
); // Finaliza estrutura atual.

if (campoPesquisaKids) {
  // Verifica condição lógica.
  campoPesquisaKids.addEventListener("input", () => {
    // Registra evento interativo.
    const pesquisa = campoPesquisaKids.value // Consulta valor informado.
      .trim() // Continua chamada encadeada.
      .toLocaleLowerCase("pt-BR"); // Continua chamada encadeada.

    const produtosKids = document.querySelectorAll(".kids-product"); // Seleciona elementos HTML.

    produtosKids.forEach((produto) => {
      // Percorre coleção existente.
      const nome = produto.querySelector("h3")?.textContent || ""; // Seleciona elemento HTML.
      produto.style.display = nome.toLocaleLowerCase("pt-BR").includes(pesquisa) // Altera estilo visual.
        ? // Continua condição lógica.
          "" // Define texto.
        : // Executa instrução definida.
          "none"; // Define texto.
    }); // Finaliza estrutura atual.

    document.querySelectorAll(".kids-catalog").forEach((secao) => {
      // Seleciona elementos HTML.
      const produtosVisiveis = secao.querySelectorAll(
        // Seleciona elementos HTML.
        '.kids-product:not([style*="display: none"])', // Define conteúdo textual.
      ); // Finaliza estrutura atual.

      const contador = secao.querySelector(".kids-heading p"); // Seleciona elemento HTML.

      if (contador) {
        // Verifica condição lógica.
        const total = produtosVisiveis.length; // Declara variável local.
        contador.textContent = pesquisa // Atualiza texto exibido.
          ? // Continua condição lógica.
            `${total} ${total === 1 ? "produto encontrado" : "produtos encontrados"}` // Define conteúdo textual.
          : // Executa instrução definida.
            secao.id === "kids-produtos" // Atualiza valor existente.
            ? // Continua condição lógica.
              "8 lanches" // Define texto.
            : // Executa instrução definida.
              "8 sobremesas"; // Define texto.
      } // Encerra bloco atual.
    }); // Finaliza estrutura atual.
  }); // Finaliza estrutura atual.
} // Encerra bloco atual.
