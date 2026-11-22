// Declara variável local.
const CHAVE_CARRINHO = "pixelBurguer_pedido";

// Registra evento interativo.
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona elementos HTML.
  const produtos = document.querySelectorAll(".product-card");
  // Seleciona elemento HTML.
  const campoPesquisa = document.querySelector(
    // Define conteúdo textual.
    '.top-header .search-bar input[type="search"]',
    // Finaliza estrutura atual.
  );
  // Seleciona elemento HTML.
  const contadorCarrinho = document.querySelector(".badge-count");

  // Recupera dados solicitados.
  function obterCarrinho() {
    // Inicia execução protegida.
    try {
      // Interpreta dados JSON.
      const dados = JSON.parse(
        // Recupera informação local.
        localStorage.getItem(CHAVE_CARRINHO) || "[]",
        // Finaliza estrutura atual.
      );

      // Verifica condição lógica.
      if (!Array.isArray(dados)) return [];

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

  // Atualiza informações existentes.
  function atualizarContadorCarrinho() {
    // Verifica condição lógica.
    if (!contadorCarrinho) return;

    // Declara variável local.
    const carrinho = obterCarrinho();

    // Acumula valores processados.
    const total = carrinho.reduce((soma, item) => {
      // Retorna resultado calculado.
      return soma + Number(item.quantidade);
      // Encerra bloco atual.
    }, 0);

    // Atualiza texto exibido.
    contadorCarrinho.textContent = total;

    // Declara variável local.
    const botaoCarrinho = contadorCarrinho.closest("a");

    // Verifica condição lógica.
    if (botaoCarrinho) {
      // Executa instrução definida.
      botaoCarrinho.setAttribute(
        // Define conteúdo textual.
        "aria-label",
        // Define conteúdo textual.
        `Carrinho com ${total} ${total === 1 ? "item" : "itens"}`,
        // Finaliza estrutura atual.
      );
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }

  // Percorre coleção existente.
  produtos.forEach((produto) => {
    // Seleciona elemento HTML.
    const quantidade = produto.querySelector(".qty-number");
    // Seleciona elementos HTML.
    const botoes = produto.querySelectorAll(".qty-btn");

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

  // Percorre coleção existente.
  produtos.forEach((produto) => {
    // Seleciona elemento HTML.
    const botao = produto.querySelector(".btn-add-product");

    // Verifica condição lógica.
    if (!botao) return;

    // Registra evento interativo.
    botao.addEventListener("click", () => {
      // Seleciona elemento HTML.
      const nomeElemento = produto.querySelector(".product-title");
      // Seleciona elemento HTML.
      const precoElemento = produto.querySelector(".product-price");
      // Seleciona elemento HTML.
      const quantidadeElemento = produto.querySelector(".qty-number");

      // Verifica condição lógica.
      if (!nomeElemento || !precoElemento || !quantidadeElemento) {
        // Executa instrução definida.
        alert("Não foi possível identificar os dados do produto.");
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
      const quantidade = Number(quantidadeElemento.textContent);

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
      const carrinho = obterCarrinho();

      // Localiza elemento desejado.
      const existente = carrinho.find((item) => {
        // Retorna resultado calculado.
        return item.nome === nome;
        // Finaliza estrutura atual.
      });

      // Verifica condição lógica.
      if (existente) {
        // Atualiza valor existente.
        existente.quantidade = Number(existente.quantidade) + quantidade;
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
        // Armazena informação local.
        localStorage.setItem(
          // Executa instrução definida.
          CHAVE_CARRINHO,
          // Converte dados JSON.
          JSON.stringify(carrinho),
          // Finaliza estrutura atual.
        );

        // Executa instrução definida.
        alert(`${quantidade}x ${nome} adicionado(s) ao carrinho!`);

        // Atualiza texto exibido.
        quantidadeElemento.textContent = "0";

        // Executa instrução definida.
        atualizarContadorCarrinho();

        // Trata falha encontrada.
      } catch (erro) {
        // Registra falha técnica.
        console.error("Erro ao salvar o carrinho:", erro);
        // Executa instrução definida.
        alert("Não foi possível adicionar o produto ao carrinho.");
        // Encerra bloco atual.
      }
      // Finaliza estrutura atual.
    });
    // Finaliza estrutura atual.
  });

  // Verifica condição lógica.
  if (campoPesquisa) {
    // Registra evento interativo.
    campoPesquisa.addEventListener("input", () => {
      // Consulta valor informado.
      const pesquisa = campoPesquisa.value
        // Continua chamada encadeada.
        .trim()
        // Continua chamada encadeada.
        .toLocaleLowerCase("pt-BR");

      // Percorre coleção existente.
      produtos.forEach((produto) => {
        // Seleciona elemento HTML.
        const nome = produto.querySelector(".product-title")?.textContent || "";
        // Declara variável local.
        const descricao =
          // Seleciona elemento HTML.
          produto.querySelector(".product-desc")?.textContent || "";

        // Declara variável local.
        const texto = `${nome} ${descricao}`
          // Continua chamada encadeada.
          .toLocaleLowerCase("pt-BR");

        // Altera estilo visual.
        produto.style.display = texto.includes(pesquisa)
          ? // Continua condição lógica.
            ""
          : // Executa instrução definida.
            "none";
        // Finaliza estrutura atual.
      });
      // Finaliza estrutura atual.
    });
    // Encerra bloco atual.
  }

  // Executa instrução definida.
  atualizarContadorCarrinho();
  // Finaliza estrutura atual.
});
