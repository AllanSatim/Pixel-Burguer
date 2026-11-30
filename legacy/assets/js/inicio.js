const CHAVE_CARRINHO = "pixelBurguer_pedido"; // Define CHAVE_CARRINHO.

document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.
  const produtos = document.querySelectorAll(".product-card"); // ELEMENTOS DA PÁGINA.
  const campoPesquisa = document.querySelector(
    // Seleciona elemento.
    '.top-header .search-bar input[type="search"]', // Define texto.
  ); // Fecha estrutura.
  const contadorCarrinho = document.querySelector(".badge-count"); // Seleciona elemento.

  function obterCarrinho() {
    // LÊ O CARRINHO.
    try {
      // Tenta operação.
      const dados = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]"); // Lê armazenamento.

      if (!Array.isArray(dados)) return []; // Verifica condição.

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

  function atualizarContadorCarrinho() {
    // Define atualizarContadorCarrinho.
    if (!contadorCarrinho) return; // Verifica condição.

    const carrinho = obterCarrinho(); // Define carrinho.

    const total = carrinho.reduce((soma, item) => {
      // Acumula valores.
      return soma + Number(item.quantidade); // Retorna resultado.
    }, 0); // Continua instrução.

    contadorCarrinho.textContent = total; // Atualiza texto.

    const botaoCarrinho = contadorCarrinho.closest("a"); // Define botaoCarrinho.

    if (botaoCarrinho) {
      // Verifica condição.
      botaoCarrinho.setAttribute(
        // Continua instrução.
        "aria-label", // Define texto.
        `Carrinho com ${total} ${total === 1 ? "item" : "itens"}`, // Define texto.
      ); // Fecha estrutura.
    } // Fecha estrutura.
  } // Fecha estrutura.

  produtos.forEach((produto) => {
    // CONTROLE DE QUANTIDADE.
    const quantidade = produto.querySelector(".qty-number"); // Seleciona elemento.
    const botoes = produto.querySelectorAll(".qty-btn"); // Seleciona elemento.

    if (!quantidade || botoes.length < 2) return; // Verifica condição.

    botoes[0].addEventListener("click", () => {
      // Registra evento.
      const atual = Number(quantidade.textContent) || 1; // Define atual.

      quantidade.textContent = String(Math.max(1, atual - 1)); // Atualiza texto.
    }); // Fecha estrutura.

    botoes[1].addEventListener("click", () => {
      // Registra evento.
      const atual = Number(quantidade.textContent) || 1; // Define atual.

      quantidade.textContent = String(atual + 1); // Atualiza texto.
    }); // Fecha estrutura.
  }); // Fecha estrutura.

  produtos.forEach((produto) => {
    // Define callback.
    const botao = produto.querySelector(".btn-add-product"); // Seleciona elemento.

    if (!botao) return; // Verifica condição.

    botao.addEventListener("click", () => {
      // Registra evento.
      const nomeElemento = produto.querySelector(".product-title"); // Seleciona elemento.
      const precoElemento = produto.querySelector(".product-price"); // Seleciona elemento.
      const quantidadeElemento = produto.querySelector(".qty-number"); // Seleciona elemento.

      if (!nomeElemento || !precoElemento || !quantidadeElemento) {
        // Verifica condição.
        alert("Não foi possível identificar os dados do produto."); // Continua instrução.
        return; // Retorna resultado.
      } // Fecha estrutura.

      const nome = nomeElemento.textContent.trim(); // Define nome.

      const textoPreco = precoElemento.textContent // Define textoPreco.
        .replace(/[^\d,.-]/g, "") // Encadeia replace.
        .replace(/\./g, "") // Encadeia replace.
        .replace(",", "."); // Encadeia replace.

      const preco = Number(textoPreco); // Define preco.
      const quantidade = Number(quantidadeElemento.textContent); // Define quantidade.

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

      const carrinho = obterCarrinho(); // Define carrinho.

      const existente = carrinho.find((item) => {
        // Localiza elemento.
        return item.nome === nome; // Retorna resultado.
      }); // Fecha estrutura.

      if (existente) {
        // Verifica condição.
        existente.quantidade = Number(existente.quantidade) + quantidade; // Atualiza valor.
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

        quantidadeElemento.textContent = "1"; // Atualiza texto.

        atualizarContadorCarrinho(); // Continua instrução.
      } catch (erro) {
        // Trata erro.
        console.error("Erro ao salvar o carrinho:", erro); // Registra diagnóstico.
        alert("Não foi possível adicionar o produto ao carrinho."); // Continua instrução.
      } // Fecha estrutura.
    }); // Fecha estrutura.
  }); // Fecha estrutura.

  if (campoPesquisa) {
    // PESQUISA DOS PRODUTOS.
    campoPesquisa.addEventListener("input", () => {
      // Registra evento.
      const pesquisa = campoPesquisa.value.trim().toLocaleLowerCase("pt-BR"); // Define pesquisa.

      produtos.forEach((produto) => {
        // Define callback.
        const nome = produto.querySelector(".product-title")?.textContent || ""; // Seleciona elemento.
        const descricao = // Define descricao.
          produto.querySelector(".product-desc")?.textContent || ""; // Seleciona elemento.

        const texto = `${nome} ${descricao}`.toLocaleLowerCase("pt-BR"); // Define texto.

        produto.style.display = texto.includes(pesquisa) ? "" : "none"; // Atualiza valor.
      }); // Fecha estrutura.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  atualizarContadorCarrinho(); // Continua instrução.
}); // Fecha estrutura.
