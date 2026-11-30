const CHAVE_ESTOQUE = "pixelBurguer_estoque"; // Define CHAVE_ESTOQUE.

document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.
  const produtos = document.querySelectorAll(".stock-product-row"); // Seleciona elemento.
  const resumos = document.querySelectorAll(".stock-summary-card strong"); // Seleciona elemento.

  function carregarEstoque() {
    // Define carregarEstoque.
    try {
      // Tenta operação.
      const dados = JSON.parse(localStorage.getItem(CHAVE_ESTOQUE) || "{}"); // Lê armazenamento.

      if (dados && typeof dados === "object" && !Array.isArray(dados)) {
        // Verifica condição.
        return dados; // Retorna resultado.
      } // Fecha estrutura.

      return {}; // Retorna resultado.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao carregar estoque:", erro); // Registra diagnóstico.
      return {}; // Retorna resultado.
    } // Fecha estrutura.
  } // Fecha estrutura.

  let estoque = carregarEstoque(); // Define estoque.

  function salvarEstoque() {
    // Define salvarEstoque.
    try {
      // Tenta operação.
      localStorage.setItem(CHAVE_ESTOQUE, JSON.stringify(estoque)); // Salva localmente.

      return true; // Retorna resultado.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao salvar estoque:", erro); // Registra diagnóstico.
      alert("Não foi possível salvar as alterações do estoque."); // Continua instrução.
      return false; // Retorna resultado.
    } // Fecha estrutura.
  } // Fecha estrutura.

  function atualizarProduto(linha, disponivel) {
    // Define atualizarProduto.
    const status = linha.querySelector(".stock-current-status"); // Seleciona elemento.
    const botoes = linha.querySelectorAll(".stock-action"); // Seleciona elemento.

    if (!status || botoes.length < 2) {
      // Verifica condição.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (disponivel) {
      // Verifica condição.
      status.innerHTML = '<i class="fa-solid fa-circle-check"></i> Disponível'; // Atualiza marcação.
    } else {
      // Executa alternativa.
      status.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Esgotado'; // Atualiza marcação.
    } // Fecha estrutura.

    botoes.forEach((botao, indice) => {
      // Define callback.
      const selecionado = // Define selecionado.
        (indice === 0 && disponivel) || (indice === 1 && !disponivel); // Combina condições.

      botao.classList.toggle("is-selected", selecionado); // Altera classes.
      botao.setAttribute("aria-pressed", String(selecionado)); // Continua instrução.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  function atualizarResumo() {
    // Define atualizarResumo.
    let disponiveis = 0; // Define disponiveis.
    let esgotados = 0; // Define esgotados.

    produtos.forEach((linha) => {
      // Define callback.
      const nome = linha.querySelector(".stock-product-name"); // Seleciona elemento.

      if (!nome) {
        // Verifica condição.
        return; // Retorna resultado.
      } // Fecha estrutura.

      const nomeProduto = nome.textContent.trim(); // Define nomeProduto.

      if (estoque[nomeProduto] === false) {
        // Verifica condição.
        esgotados++; // Atualiza valor.
      } else {
        // Executa alternativa.
        disponiveis++; // Atualiza valor.
      } // Fecha estrutura.
    }); // Fecha estrutura.

    if (resumos[0]) {
      // Verifica condição.
      resumos[0].textContent = produtos.length; // Atualiza texto.
    } // Fecha estrutura.

    if (resumos[1]) {
      // Verifica condição.
      resumos[1].textContent = disponiveis; // Atualiza texto.
    } // Fecha estrutura.

    if (resumos[2]) {
      // Verifica condição.
      resumos[2].textContent = esgotados; // Atualiza texto.
    } // Fecha estrutura.
  } // Fecha estrutura.

  produtos.forEach((linha) => {
    // Define callback.
    const nome = linha.querySelector(".stock-product-name"); // Seleciona elemento.

    if (!nome) {
      // Verifica condição.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const nomeProduto = nome.textContent.trim(); // Define nomeProduto.

    if (typeof estoque[nomeProduto] !== "boolean") {
      // Verifica condição.
      const botaoDisponivel = linha.querySelector(
        // Seleciona elemento.
        '.stock-action[aria-pressed="true"]', // Define texto.
      ); // Fecha estrutura.

      estoque[nomeProduto] = Boolean(botaoDisponivel); // Atualiza valor.
    } // Fecha estrutura.

    atualizarProduto(linha, estoque[nomeProduto]); // Continua instrução.
  }); // Fecha estrutura.

  atualizarResumo(); // Continua instrução.
  salvarEstoque(); // Continua instrução.

  produtos.forEach((linha) => {
    // Define callback.
    const botoes = linha.querySelectorAll(".stock-action"); // Seleciona elemento.

    botoes.forEach((botao, indice) => {
      // Define callback.
      botao.addEventListener("click", () => {
        // Registra evento.
        const nome = linha.querySelector(".stock-product-name"); // Seleciona elemento.

        if (!nome) {
          // Verifica condição.
          return; // Retorna resultado.
        } // Fecha estrutura.

        const nomeProduto = nome.textContent.trim(); // Define nomeProduto.
        const disponivel = indice === 0; // Define disponivel.

        estoque[nomeProduto] = disponivel; // Atualiza valor.

        atualizarProduto(linha, disponivel); // Continua instrução.
        atualizarResumo(); // Continua instrução.
        salvarEstoque(); // Continua instrução.
      }); // Fecha estrutura.
    }); // Fecha estrutura.
  }); // Fecha estrutura.
}); // Fecha estrutura.
