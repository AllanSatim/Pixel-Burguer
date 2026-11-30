const CHAVE_CARRINHO = "pixelBurguer_pedido"; // Declara variável local.

document.addEventListener("DOMContentLoaded", () => {
  // Registra evento interativo.
  const produtos = document.querySelectorAll(".product-card"); // Seleciona elementos HTML.
  const campoPesquisa = document.querySelector(
    // Seleciona elemento HTML.
    '.top-header .search-bar input[type="search"]', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  const contadorCarrinho = document.querySelector(".badge-count"); // Seleciona elemento HTML.

  function obterCarrinho() {
    // Recupera dados solicitados.
    try {
      // Inicia execução protegida.
      const dados = JSON.parse(
        // Interpreta dados JSON.
        localStorage.getItem(CHAVE_CARRINHO) || "[]", // Recupera informação local.
      ); // Finaliza estrutura atual.

      if (!Array.isArray(dados)) return []; // Verifica condição lógica.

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

  function atualizarContadorCarrinho() {
    // Atualiza informações existentes.
    if (!contadorCarrinho) return; // Verifica condição lógica.

    const carrinho = obterCarrinho(); // Declara variável local.

    const total = carrinho.reduce((soma, item) => {
      // Acumula valores processados.
      return soma + Number(item.quantidade); // Retorna resultado calculado.
    }, 0); // Encerra bloco atual.

    contadorCarrinho.textContent = total; // Atualiza texto exibido.

    const botaoCarrinho = contadorCarrinho.closest("a"); // Declara variável local.

    if (botaoCarrinho) {
      // Verifica condição lógica.
      botaoCarrinho.setAttribute(
        // Executa instrução definida.
        "aria-label", // Define conteúdo textual.
        `Carrinho com ${total} ${total === 1 ? "item" : "itens"}`, // Define conteúdo textual.
      ); // Finaliza estrutura atual.
    } // Encerra bloco atual.
  } // Encerra bloco atual.

  produtos.forEach((produto) => {
    // Percorre coleção existente.
    const quantidade = produto.querySelector(".qty-number"); // Seleciona elemento HTML.
    const botoes = produto.querySelectorAll(".qty-btn"); // Seleciona elementos HTML.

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

  produtos.forEach((produto) => {
    // Percorre coleção existente.
    const botao = produto.querySelector(".btn-add-product"); // Seleciona elemento HTML.

    if (!botao) return; // Verifica condição lógica.

    botao.addEventListener("click", () => {
      // Registra evento interativo.
      const nomeElemento = produto.querySelector(".product-title"); // Seleciona elemento HTML.
      const precoElemento = produto.querySelector(".product-price"); // Seleciona elemento HTML.
      const quantidadeElemento = produto.querySelector(".qty-number"); // Seleciona elemento HTML.

      if (!nomeElemento || !precoElemento || !quantidadeElemento) {
        // Verifica condição lógica.
        alert("Não foi possível identificar os dados do produto."); // Executa instrução definida.
        return; // Retorna resultado calculado.
      } // Encerra bloco atual.

      const nome = nomeElemento.textContent.trim(); // Atualiza texto exibido.

      const textoPreco = precoElemento.textContent // Atualiza texto exibido.
        .replace(/[^\d,.-]/g, "") // Continua chamada encadeada.
        .replace(/\./g, "") // Continua chamada encadeada.
        .replace(",", "."); // Continua chamada encadeada.

      const preco = Number(textoPreco); // Declara variável local.
      const quantidade = Number(quantidadeElemento.textContent); // Atualiza texto exibido.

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

      const carrinho = obterCarrinho(); // Declara variável local.

      const existente = carrinho.find((item) => {
        // Localiza elemento desejado.
        return item.nome === nome; // Retorna resultado calculado.
      }); // Finaliza estrutura atual.

      if (existente) {
        // Verifica condição lógica.
        existente.quantidade = Number(existente.quantidade) + quantidade; // Atualiza valor existente.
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
        localStorage.setItem(
          // Armazena informação local.
          CHAVE_CARRINHO, // Executa instrução definida.
          JSON.stringify(carrinho), // Converte dados JSON.
        ); // Finaliza estrutura atual.

        alert(`${quantidade}x ${nome} adicionado(s) ao carrinho!`); // Executa instrução definida.

        quantidadeElemento.textContent = "0"; // Atualiza texto exibido.

        atualizarContadorCarrinho(); // Executa instrução definida.
      } catch (erro) {
        // Trata falha encontrada.
        console.error("Erro ao salvar o carrinho:", erro); // Registra falha técnica.
        alert("Não foi possível adicionar o produto ao carrinho."); // Executa instrução definida.
      } // Encerra bloco atual.
    }); // Finaliza estrutura atual.
  }); // Finaliza estrutura atual.

  if (campoPesquisa) {
    // Verifica condição lógica.
    campoPesquisa.addEventListener("input", () => {
      // Registra evento interativo.
      const pesquisa = campoPesquisa.value // Consulta valor informado.
        .trim() // Continua chamada encadeada.
        .toLocaleLowerCase("pt-BR"); // Continua chamada encadeada.

      produtos.forEach((produto) => {
        // Percorre coleção existente.
        const nome = produto.querySelector(".product-title")?.textContent || ""; // Seleciona elemento HTML.
        const descricao = // Declara variável local.
          produto.querySelector(".product-desc")?.textContent || ""; // Seleciona elemento HTML.

        const texto = `${nome} ${descricao}` // Declara variável local.
          .toLocaleLowerCase("pt-BR"); // Continua chamada encadeada.

        produto.style.display = texto.includes(pesquisa) // Altera estilo visual.
          ? // Continua condição lógica.
            "" // Define texto.
          : // Executa instrução definida.
            "none"; // Define texto.
      }); // Finaliza estrutura atual.
    }); // Finaliza estrutura atual.
  } // Encerra bloco atual.

  atualizarContadorCarrinho(); // Executa instrução definida.
}); // Finaliza estrutura atual.
