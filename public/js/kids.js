// Declara variável local.
const CHAVE_CARRINHO = "pixelBurguer_pedido";

// Seleciona elementos HTML.
document.querySelectorAll(".kids-product .qty-selector").forEach((selector) => {
  // Seleciona elemento HTML.
  const quantidade = selector.querySelector(".qty-number");
  // Seleciona elementos HTML.
  const botoes = selector.querySelectorAll(".qty-btn");

  // Verifica condição lógica.
  if (!quantidade || botoes.length < 2) return;

  // Registra evento interativo.
  botoes[0].addEventListener("click", () => {
    // Atualiza texto exibido.
    const atual = Number(quantidade.textContent) || 0;
    // Atualiza texto exibido.
    quantidade.textContent = String(Math.max(0, atual - 1));
    // Finaliza estrutura atual.
  });

  // Registra evento interativo.
  botoes[1].addEventListener("click", () => {
    // Atualiza texto exibido.
    const atual = Number(quantidade.textContent) || 0;
    // Atualiza texto exibido.
    quantidade.textContent = String(atual + 1);
    // Finaliza estrutura atual.
  });
  // Finaliza estrutura atual.
});

// Recupera dados solicitados.
function obterCarrinhoKids() {
  // Inicia execução protegida.
  try {
    // Interpreta dados JSON.
    const dados = JSON.parse(
      // Recupera informação local.
      localStorage.getItem(CHAVE_CARRINHO) || "[]",
      // Finaliza estrutura atual.
    );

    // Verifica condição lógica.
    if (!Array.isArray(dados)) {
      // Retorna resultado calculado.
      return [];
      // Encerra bloco atual.
    }

    // Retorna resultado calculado.
    return dados.filter((item) => {
      // Retorna resultado calculado.
      return (
        // Executa instrução definida.
        item &&
        // Executa instrução definida.
        typeof item.nome === "string" &&
        // Executa instrução definida.
        item.nome.trim() !== "" &&
        // Executa instrução definida.
        Number.isFinite(Number(item.preco)) &&
        // Executa instrução definida.
        Number(item.preco) >= 0 &&
        // Executa instrução definida.
        Number.isInteger(Number(item.quantidade)) &&
        // Executa instrução definida.
        Number(item.quantidade) >= 1
        // Finaliza estrutura atual.
      );
      // Finaliza estrutura atual.
    });
    // Trata falha encontrada.
  } catch (erro) {
    // Registra falha técnica.
    console.error("Erro ao ler o carrinho:", erro);
    // Retorna resultado calculado.
    return [];
    // Encerra bloco atual.
  }
  // Encerra bloco atual.
}

// Seleciona elementos HTML.
document.querySelectorAll(".kids-product .btn-add-product").forEach((botao) => {
  // Registra evento interativo.
  botao.addEventListener("click", () => {
    // Declara variável local.
    const produto = botao.closest(".kids-product");

    // Verifica condição lógica.
    if (!produto) return;

    // Seleciona elemento HTML.
    const nomeElemento = produto.querySelector("h3");
    // Seleciona elemento HTML.
    const precoElemento = produto.querySelector(".product-price");
    // Seleciona elemento HTML.
    const quantidadeElemento = produto.querySelector(".qty-number");

    // Verifica condição lógica.
    if (!nomeElemento || !precoElemento || !quantidadeElemento) {
      // Executa instrução definida.
      alert("Não foi possível identificar os dados deste produto.");
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }

    // Atualiza texto exibido.
    const nome = nomeElemento.textContent.trim();

    // Atualiza texto exibido.
    const textoPreco = precoElemento.textContent
      // Continua chamada encadeada.
      .replace(/[^\d,.-]/g, "")
      // Continua chamada encadeada.
      .replace(/\./g, "")
      // Continua chamada encadeada.
      .replace(",", ".");

    // Declara variável local.
    const preco = Number(textoPreco);
    // Atualiza texto exibido.
    const quantidade = Math.floor(Number(quantidadeElemento.textContent));

    // Verifica condição lógica.
    if (
      // Executa instrução definida.
      !nome ||
      // Executa instrução definida.
      !Number.isFinite(preco) ||
      // Executa instrução definida.
      preco < 0 ||
      // Executa instrução definida.
      !Number.isInteger(quantidade) ||
      // Executa instrução definida.
      quantidade < 1
      // Encerra bloco atual.
    ) {
      // Executa instrução definida.
      alert("Confira o preço e a quantidade do produto.");
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }

    // Declara variável local.
    const carrinho = obterCarrinhoKids();

    // Localiza elemento desejado.
    const existente = carrinho.find((item) => item.nome === nome);

    // Verifica condição lógica.
    if (existente) {
      // Atualiza valor existente.
      existente.quantidade = (Number(existente.quantidade) || 0) + quantidade;
      // Trata alternativa lógica.
    } else {
      // Adiciona elemento listado.
      carrinho.push({
        // Define propriedade interna.
        nome: nome,
        // Define propriedade interna.
        produto_id: Number(produto.dataset.productId),
        // Define propriedade interna.
        preco: preco,
        // Define propriedade interna.
        quantidade: quantidade,
        // Finaliza estrutura atual.
      });
      // Encerra bloco atual.
    }

    // Inicia execução protegida.
    try {
      // Converte dados JSON.
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));

      // Executa instrução definida.
      alert(`${quantidade}x ${nome} adicionado(s) ao carrinho!`);

      // Atualiza texto exibido.
      quantidadeElemento.textContent = "0";
      // Trata falha encontrada.
    } catch (erro) {
      // Registra falha técnica.
      console.error("Erro ao salvar o carrinho:", erro);
      // Executa instrução definida.
      alert("Não foi possível salvar o produto. Tente novamente.");
      // Encerra bloco atual.
    }
    // Finaliza estrutura atual.
  });
  // Finaliza estrutura atual.
});

// Seleciona elemento HTML.
const campoPesquisaKids = document.querySelector(
  // Define conteúdo textual.
  '.top-header .search-bar input[type="search"]',
  // Finaliza estrutura atual.
);

// Verifica condição lógica.
if (campoPesquisaKids) {
  // Registra evento interativo.
  campoPesquisaKids.addEventListener("input", () => {
    // Consulta valor informado.
    const pesquisa = campoPesquisaKids.value
      // Continua chamada encadeada.
      .trim()
      // Continua chamada encadeada.
      .toLocaleLowerCase("pt-BR");

    // Seleciona elementos HTML.
    const produtosKids = document.querySelectorAll(".kids-product");

    // Percorre coleção existente.
    produtosKids.forEach((produto) => {
      // Seleciona elemento HTML.
      const nome = produto.querySelector("h3")?.textContent || "";
      // Seleciona elemento HTML.
      const descricao = produto.querySelector("p")?.textContent || "";
      // Declara variável local.
      const categoria =
        // Seleciona elemento HTML.
        produto.querySelector(".kids-product-category")?.textContent || "";

      // Declara variável local.
      const textoProduto =
        // Define conteúdo textual.
        `${nome} ${descricao} ${categoria}`.toLocaleLowerCase("pt-BR");

      // Altera estilo visual.
      produto.style.display = textoProduto.includes(pesquisa)
        ? // Continua condição lógica.
          ""
        : // Executa instrução definida.
          "none";
      // Finaliza estrutura atual.
    });

    // Seleciona elementos HTML.
    document.querySelectorAll(".kids-catalog").forEach((secao) => {
      // Seleciona elementos HTML.
      const produtosVisiveis = secao.querySelectorAll(
        // Define conteúdo textual.
        '.kids-product:not([style*="display: none"])',
        // Finaliza estrutura atual.
      );

      // Seleciona elemento HTML.
      const contador = secao.querySelector(".kids-heading > p");

      // Verifica condição lógica.
      if (contador) {
        // Declara variável local.
        const total = produtosVisiveis.length;
        // Atualiza texto exibido.
        contador.textContent = pesquisa
          ? // Continua condição lógica.
            // Define conteúdo textual.
            `${total} ${total === 1 ? "produto encontrado" : "produtos encontrados"}`
          : // Executa instrução definida.
            // Atualiza valor existente.
            secao.id === "kids-produtos"
            ? // Continua condição lógica.
              "8 lanches"
            : // Executa instrução definida.
              "8 sobremesas";
        // Encerra bloco atual.
      }
      // Finaliza estrutura atual.
    });
    // Finaliza estrutura atual.
  });
  // Encerra bloco atual.
}
