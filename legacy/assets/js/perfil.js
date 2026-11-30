const CHAVE_CLIENTE_PERFIL = "pixelBurguer_cliente"; // Define CHAVE_CLIENTE_PERFIL.
const CHAVE_CARRINHO_PERFIL = "pixelBurguer_pedido"; // Define CHAVE_CARRINHO_PERFIL.
const CHAVE_HISTORICO_PERFIL = "pixelBurguer_atendimentos"; // Define CHAVE_HISTORICO_PERFIL.

document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.
  const nomePerfil = document.querySelector("#profile-name"); // Seleciona elemento.
  const mesaPerfil = document.querySelector("#profile-table"); // Seleciona elemento.
  const identificadorPerfil = document.querySelector("#profile-id"); // Seleciona elemento.
  const conteudoPerfil = document.querySelector("#profile-content"); // Seleciona elemento.
  const avisoConvidado = document.querySelector("#profile-guest"); // Seleciona elemento.
  const botaoSair = document.querySelector("#profile-logout"); // Seleciona elemento.
  const itensAtuais = document.querySelector("#profile-current-order"); // Seleciona elemento.
  const historicoPedidos = document.querySelector("#profile-order-history"); // Seleciona elemento.

  function formatarMoeda(valor) {
    // Define formatarMoeda.
    return Number(valor || 0).toLocaleString("pt-BR", {
      // Retorna resultado.
      style: "currency", // Define style.
      currency: "BRL", // Define currency.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  function criarTexto(tag, classe, texto) {
    // Define criarTexto.
    const elemento = document.createElement(tag); // Cria elemento.
    elemento.className = classe; // Atualiza valor.
    elemento.textContent = texto; // Atualiza texto.
    return elemento; // Retorna resultado.
  } // Fecha estrutura.

  function carregarLista(chave) {
    // Define carregarLista.
    try {
      // Tenta operação.
      const dados = JSON.parse(localStorage.getItem(chave) || "[]"); // Lê armazenamento.
      if (!Array.isArray(dados)) {
        // Verifica condição.
        throw new Error(`Os dados de ${chave} não são uma lista.`); // Lança erro.
      } // Fecha estrutura.
      return dados; // Retorna resultado.
    } catch (erro) {
      // Trata erro.
      console.error(`Erro ao carregar ${chave}:`, erro); // Registra diagnóstico.
      return []; // Retorna resultado.
    } // Fecha estrutura.
  } // Fecha estrutura.

  function carregarCliente() {
    // Define carregarCliente.
    try {
      // Tenta operação.
      const dados = sessionStorage.getItem(CHAVE_CLIENTE_PERFIL); // Define dados.
      if (!dados) return null; // Verifica condição.

      const cliente = JSON.parse(dados); // Interpreta JSON.
      if (
        // Verifica condição.
        !cliente || // Combina condições.
        typeof cliente.nome !== "string" || // Combina condições.
        !cliente.nome.trim() || // Combina condições.
        typeof cliente.mesa !== "string" || // Combina condições.
        !cliente.mesa.trim() // Continua instrução.
      ) {
        // Continua instrução.
        throw new Error("Os dados da conta temporária são inválidos."); // Lança erro.
      } // Fecha estrutura.
      return cliente; // Retorna resultado.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao carregar a conta temporária:", erro); // Registra diagnóstico.
      return null; // Retorna resultado.
    } // Fecha estrutura.
  } // Fecha estrutura.

  function renderizarPedidoAtual() {
    // Define renderizarPedidoAtual.
    const carrinho = carregarLista(CHAVE_CARRINHO_PERFIL); // Define carrinho.
    itensAtuais.replaceChildren(); // Continua instrução.

    if (carrinho.length === 0) {
      // Verifica condição.
      itensAtuais.appendChild(
        // Insere elemento.
        criarTexto("p", "profile-empty", "Seu carrinho está vazio."), // Continua instrução.
      ); // Fecha estrutura.
      return; // Retorna resultado.
    } // Fecha estrutura.

    carrinho.forEach((produto) => {
      // Define callback.
      if (!produto || typeof produto.nome !== "string") return; // Verifica condição.
      const quantidade = Number(produto.quantidade) || 0; // Define quantidade.
      const linha = document.createElement("article"); // Cria elemento.
      linha.className = "profile-order-item"; // Atualiza valor.
      linha.append(
        // Insere elemento.
        criarTexto(
          // Continua instrução.
          "span", // Define texto.
          "profile-order-item-name", // Define texto.
          `${quantidade}× ${produto.nome}`, // Define texto.
        ), // Fecha estrutura.
        criarTexto(
          // Continua instrução.
          "strong", // Define texto.
          "profile-order-item-price", // Define texto.
          formatarMoeda((Number(produto.preco) || 0) * quantidade), // Combina condições.
        ), // Fecha estrutura.
      ); // Fecha estrutura.
      itensAtuais.appendChild(linha); // Insere elemento.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  function obterHistorico(cliente) {
    // Define obterHistorico.
    return carregarLista(CHAVE_HISTORICO_PERFIL) // Retorna resultado.
      .filter((pedido) => {
        // Filtra elementos.
        return (
          // Retorna resultado.
          pedido && // Combina condições.
          typeof pedido.cliente === "string" && // Combina condições.
          typeof pedido.mesa === "string" && // Combina condições.
          pedido.cliente.trim().toLocaleLowerCase("pt-BR") === // Continua instrução.
            cliente.nome.trim().toLocaleLowerCase("pt-BR") && // Combina condições.
          pedido.mesa.trim().toLocaleLowerCase("pt-BR") === // Continua instrução.
            cliente.mesa.trim().toLocaleLowerCase("pt-BR") // Continua instrução.
        ); // Fecha estrutura.
      }) // Fecha estrutura.
      .sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()) // Ordena elementos.
      .slice(0, 3); // Encadeia slice.
  } // Fecha estrutura.

  function renderizarHistorico(cliente) {
    // Define renderizarHistorico.
    const pedidos = obterHistorico(cliente); // Define pedidos.
    historicoPedidos.replaceChildren(); // Continua instrução.

    if (pedidos.length === 0) {
      // Verifica condição.
      historicoPedidos.appendChild(
        // Insere elemento.
        criarTexto(
          // Continua instrução.
          "p", // Define texto.
          "profile-empty", // Define texto.
          "Seus pedidos finalizados aparecerão aqui.", // Define texto.
        ), // Fecha estrutura.
      ); // Fecha estrutura.
      return; // Retorna resultado.
    } // Fecha estrutura.

    pedidos.forEach((pedido) => {
      // Define callback.
      const cartaoPedido = document.createElement("article"); // Cria elemento.
      cartaoPedido.className = "profile-history-card"; // Atualiza valor.

      const dataPedido = new Date(pedido.data); // Define dataPedido.
      const dataFormatada = Number.isNaN(dataPedido.getTime()) // Define dataFormatada.
        ? "Data não disponível" // Seleciona valor.
        : dataPedido.toLocaleString("pt-BR", {
            // Seleciona valor.
            day: "2-digit", // Define day.
            month: "short", // Define month.
            year: "numeric", // Define year.
            hour: "2-digit", // Define hour.
            minute: "2-digit", // Define minute.
          }); // Fecha estrutura.
      const cabecalho = document.createElement("div"); // Cria elemento.
      cabecalho.className = "profile-history-header"; // Atualiza valor.
      cabecalho.append(
        // Insere elemento.
        criarTexto("span", "profile-order-date", dataFormatada), // Continua instrução.
        criarTexto(
          // Continua instrução.
          "strong", // Define texto.
          "profile-order-total", // Define texto.
          formatarMoeda(pedido.total), // Continua instrução.
        ), // Fecha estrutura.
      ); // Fecha estrutura.
      cartaoPedido.appendChild(cabecalho); // Insere elemento.

      const produtos = Array.isArray(pedido.produtos) ? pedido.produtos : []; // Define produtos.
      const resumo = produtos // Define resumo.
        .filter((produto) => produto && typeof produto.nome === "string") // Filtra elementos.
        .map(
          // Transforma elementos.
          (produto) => `${Number(produto.quantidade) || 0}× ${produto.nome}`, // Combina condições.
        ); // Fecha estrutura.
      cartaoPedido.appendChild(
        // Insere elemento.
        criarTexto(
          // Continua instrução.
          "p", // Define texto.
          "profile-history-products", // Define texto.
          resumo.join(", ") || "Itens não disponíveis", // Combina condições.
        ), // Fecha estrutura.
      ); // Fecha estrutura.

      if (pedido.status) {
        // Verifica condição.
        cartaoPedido.appendChild(
          // Insere elemento.
          criarTexto("span", "profile-order-status", pedido.status), // Continua instrução.
        ); // Fecha estrutura.
      } // Fecha estrutura.
      historicoPedidos.appendChild(cartaoPedido); // Insere elemento.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  function atualizarPerfil() {
    // Define atualizarPerfil.
    const cliente = carregarCliente(); // Define cliente.
    const conectado = Boolean(cliente); // Define conectado.

    conteudoPerfil.hidden = !conectado; // Controla visibilidade.
    avisoConvidado.hidden = conectado; // Controla visibilidade.
    botaoSair.hidden = !conectado; // Controla visibilidade.

    if (!cliente) {
      // Verifica condição.
      nomePerfil.textContent = "Visitante"; // Atualiza texto.
      mesaPerfil.textContent = "Nenhuma mesa conectada"; // Atualiza texto.
      identificadorPerfil.textContent = ""; // Atualiza texto.
      return; // Retorna resultado.
    } // Fecha estrutura.

    nomePerfil.textContent = cliente.nome; // Atualiza texto.
    mesaPerfil.textContent = cliente.mesa; // Atualiza texto.
    identificadorPerfil.textContent = cliente.identificador // Atualiza texto.
      ? `ID da sessão · ${cliente.identificador}` // Seleciona valor.
      : "Sessão temporária"; // Seleciona valor.
    renderizarPedidoAtual(); // Continua instrução.
    renderizarHistorico(cliente); // Continua instrução.
  } // Fecha estrutura.

  botaoSair.addEventListener("click", () => {
    // Registra evento.
    try {
      // Tenta operação.
      sessionStorage.removeItem(CHAVE_CLIENTE_PERFIL); // Continua instrução.
      atualizarPerfil(); // Continua instrução.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao sair da conta:", erro); // Registra diagnóstico.
      alert("Não foi possível encerrar a sessão. Tente novamente."); // Continua instrução.
    } // Fecha estrutura.
  }); // Fecha estrutura.

  atualizarPerfil(); // Continua instrução.
}); // Fecha estrutura.
