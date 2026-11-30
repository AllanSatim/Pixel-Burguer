document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.
  const CHAVE_PEDIDOS = "pixelBurguer_atendimentos"; // Define CHAVE_PEDIDOS.

  const colunas = {
    // Define colunas.
    Recebido: document.querySelector("#kanban-col-recebidos-cards"), // Seleciona elemento.
    "Em Preparo": document.querySelector("#kanban-col-preparo-cards"), // Seleciona elemento.
    Pronto: document.querySelector("#kanban-col-prontos-cards"), // Seleciona elemento.
    Finalizado: document.querySelector("#kanban-col-finalizados-cards"), // Seleciona elemento.
  }; // Fecha estrutura.

  const filtros = {
    // Define filtros.
    "filter-all": null, // Define texto.
    "filter-recebidos": "Recebido", // Define texto.
    "filter-preparo": "Em Preparo", // Define texto.
    "filter-prontos": "Pronto", // Define texto.
    "filter-finalizados": "Finalizado", // Define texto.
  }; // Fecha estrutura.

  const campoBusca = document.querySelector("#admin-search-field"); // Seleciona elemento.

  function escaparHTML(valor) {
    // Define escaparHTML.
    return String(valor ?? "").replace(
      // Retorna resultado.
      /[&<>"']/g, // Continua instrução.
      (
        caractere, // Define callback.
      ) =>
        ({
          // Continua instrução.
          "&": "&amp;", // Define texto.
          "<": "&lt;", // Define texto.
          ">": "&gt;", // Define texto.
          '"': "&quot;", // Define texto.
          "'": "&#39;", // Define texto.
        })[caractere], // Continua instrução.
    ); // Fecha estrutura.
  } // Fecha estrutura.

  function carregarPedidos() {
    // Define carregarPedidos.
    try {
      // Tenta operação.
      const dados = JSON.parse(localStorage.getItem(CHAVE_PEDIDOS) || "[]"); // Lê armazenamento.

      return Array.isArray(dados) ? dados : []; // Retorna resultado.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao carregar os pedidos:", erro); // Registra diagnóstico.
      return []; // Retorna resultado.
    } // Fecha estrutura.
  } // Fecha estrutura.

  function salvarPedidos(pedidos) {
    // Define salvarPedidos.
    try {
      // Tenta operação.
      localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify(pedidos)); // Salva localmente.
      return true; // Retorna resultado.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao salvar os pedidos:", erro); // Registra diagnóstico.
      alert("Não foi possível salvar a alteração do pedido."); // Continua instrução.
      return false; // Retorna resultado.
    } // Fecha estrutura.
  } // Fecha estrutura.

  function normalizarStatus(status) {
    // Define normalizarStatus.
    const texto = String(status || "") // Define texto.
      .trim() // Encadeia trim.
      .toLowerCase(); // Encadeia toLowerCase.

    if (texto === "cancelado" || texto === "cancelados") {
      // Verifica condição.
      return "Cancelado"; // Retorna resultado.
    } // Fecha estrutura.

    if (texto === "recebido" || texto === "recebidos") {
      // Verifica condição.
      return "Recebido"; // Retorna resultado.
    } // Fecha estrutura.

    if (
      // Verifica condição.
      texto === "em preparo" || // Atualiza valor.
      texto === "preparo" || // Atualiza valor.
      texto === "em preparo na chapa" // Atualiza valor.
    ) {
      // Continua instrução.
      return "Em Preparo"; // Retorna resultado.
    } // Fecha estrutura.

    if (
      // Verifica condição.
      texto === "pronto" || // Atualiza valor.
      texto === "prontos" || // Atualiza valor.
      texto === "pronto para servir" // Atualiza valor.
    ) {
      // Continua instrução.
      return "Pronto"; // Retorna resultado.
    } // Fecha estrutura.

    if (
      // Verifica condição.
      texto === "finalizado" || // Atualiza valor.
      texto === "finalizados" || // Atualiza valor.
      texto === "encerrado" || // Atualiza valor.
      texto === "encerrados" // Atualiza valor.
    ) {
      // Continua instrução.
      return "Finalizado"; // Retorna resultado.
    } // Fecha estrutura.

    return "Recebido"; // Retorna resultado.
  } // Fecha estrutura.

  function formatarMoeda(valor) {
    // Define formatarMoeda.
    return Number(valor || 0).toLocaleString("pt-BR", {
      // Retorna resultado.
      style: "currency", // Define style.
      currency: "BRL", // Define currency.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  function formatarHorario(data) {
    // Define formatarHorario.
    if (!data) return "Horário não informado"; // Verifica condição.

    const dataPedido = new Date(data); // Define dataPedido.

    if (Number.isNaN(dataPedido.getTime())) {
      // Verifica condição.
      return "Horário não informado"; // Retorna resultado.
    } // Fecha estrutura.

    return dataPedido.toLocaleTimeString("pt-BR", {
      // Retorna resultado.
      hour: "2-digit", // Define hour.
      minute: "2-digit", // Define minute.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  function nomePagamento(pagamento) {
    // Define nomePagamento.
    const formas = {
      // Define formas.
      cash: "Dinheiro", // Define cash.
      credit: "Cartão de Crédito", // Define credit.
      debit: "Cartão de Débito", // Define debit.
      pix: "PIX", // Define pix.
    }; // Fecha estrutura.

    return formas[pagamento] || pagamento || "Não informado"; // Retorna resultado.
  } // Fecha estrutura.

  function obterAcao(status) {
    // Define obterAcao.
    const acoes = {
      // Define acoes.
      Recebido: {
        // Define Recebido.
        texto: "Iniciar preparo", // Define texto.
        classe: "btn-action-primary", // Define classe.
        proximo: "Em Preparo", // Define proximo.
        icone: "fa-fire-burner", // Define icone.
      }, // Fecha estrutura.
      "Em Preparo": {
        // Define texto.
        texto: "Marcar como pronto", // Define texto.
        classe: "btn-action-blue", // Define classe.
        proximo: "Pronto", // Define proximo.
        icone: "fa-bell-concierge", // Define icone.
      }, // Fecha estrutura.
      Pronto: {
        // Define Pronto.
        texto: "Servido (Conta paga)", // Define texto.
        classe: "btn-action-green", // Define classe.
        proximo: "Finalizado", // Define proximo.
        icone: "fa-circle-check", // Define icone.
      }, // Fecha estrutura.
      Finalizado: {
        // Define Finalizado.
        texto: "Ver Comanda Encerrada", // Define texto.
        classe: "btn-action-details", // Define classe.
        proximo: null, // Define proximo.
        icone: "fa-eye", // Define icone.
      }, // Fecha estrutura.
    }; // Fecha estrutura.

    return acoes[status] || acoes["Recebido"]; // Retorna resultado.
  } // Fecha estrutura.

  function criarCard(pedido) {
    // Define criarCard.
    const status = normalizarStatus(pedido.status); // Define status.
    const acao = obterAcao(status); // Define acao.

    const produtos = Array.isArray(pedido.produtos) ? pedido.produtos : []; // Define produtos.

    const numero = String(pedido.id ?? "").slice(-4) || "Novo"; // Define numero.

    const linhasProdutos = produtos // Define linhasProdutos.
      .map((produto) => {
        // Transforma elementos.
        const quantidade = Number(produto.quantidade) || 0; // Define quantidade.
        const preco = Number(produto.preco) || 0; // Define preco.

        return `
                <div class="order-item-line">
                    <span>
                        <strong class="order-item-qty">${quantidade}x</strong>
                        ${escaparHTML(produto.nome || "Produto")}
                    </span>
                    <span>${formatarMoeda(preco * quantidade)}</span>
                </div>
            `; // Retorna resultado.
      }) // Fecha estrutura.
      .join(""); // Encadeia join.

    const card = document.createElement("article"); // Cria elemento.
    card.className = "order-card"; // Atualiza valor.
    card.dataset.pedidoId = String(pedido.id); // Atualiza valor.
    card.dataset.status = status; // Atualiza valor.

    let botoes = ""; // Define botoes.

    if (status === "Cancelado") {
      // Verifica condição.
      botoes = `
                <div style="color:#c62828;font-weight:bold;margin-bottom:10px;">
                    PEDIDO CANCELADO
                </div>

                <button
                    type="button"
                    class="btn-card-action btn-action-details"
                    data-excluir-pedido
                >
                    <i class="fa-solid fa-trash" aria-hidden="true"></i>
                    <span>Excluir pedido</span>
                </button>
            `; // Atualiza valor.
    } else {
      // Executa alternativa.
      botoes = `
                <button
                    type="button"
                    class="btn-card-action ${acao.classe}"
                    data-acao-pedido
                >
                    <i class="fa-solid ${acao.icone}" aria-hidden="true"></i>
                    <span>${acao.texto}</span>
                </button>

                ${
                  status !== "Finalizado" // Continua instrução.
                    ? `
                            <button
                                type="button"
                                class="btn-card-action btn-action-details"
                                data-cancelar-pedido
                            >
                                <i class="fa-solid fa-ban" aria-hidden="true"></i>
                                <span>Cancelar pedido</span>
                            </button>
                        ` // Seleciona valor.
                    : "" // Seleciona valor.
                }
            `; // Fecha estrutura.
    } // Fecha estrutura.

    card.innerHTML = `
            <div class="order-header-row">
                <span class="order-id">#${escaparHTML(numero)}</span>

                <span class="order-time">
                    <i class="fa-regular fa-clock" aria-hidden="true"></i>
                    ${escaparHTML(formatarHorario(pedido.data))}
                </span>
            </div>

            <div class="order-customer-row">
                <div class="order-customer">
                    <i class="fa-regular fa-user" aria-hidden="true"></i>
                    <span>${escaparHTML(pedido.cliente || "Cliente")}</span>
                </div>
            </div>

            <div class="order-modality-block">
                <span class="status-tag tag-table">
                    <i class="fa-solid fa-chair" aria-hidden="true"></i>
                    Mesa ${escaparHTML(pedido.mesa || "Não informada")}
                </span>
            </div>

            <div class="order-items-list">
                ${linhasProdutos || "<p>Nenhum produto informado.</p>"}
            </div>

            <div class="order-footer-info">
                <span class="order-total-price">
                    ${formatarMoeda(pedido.total)}
                </span>

                <span class="order-payment-method">
                    <i class="fa-solid fa-wallet" aria-hidden="true"></i>
                    ${escaparHTML(nomePagamento(pedido.pagamento))}
                </span>
            </div>

            <div class="order-card-actions">
                ${botoes}
            </div>
        `; // Atualiza marcação.

    return card; // Retorna resultado.
  } // Fecha estrutura.

  function renderizarPedidosSalvos() {
    // Define renderizarPedidosSalvos.
    const pedidos = carregarPedidos(); // Define pedidos.

    if (pedidos.length === 0) {
      // Verifica condição.
      document.querySelectorAll(".order-card").forEach((card) => {
        // Seleciona elemento.
        const coluna = card.closest(".kanban-column"); // Define coluna.

        if (!coluna) return; // Verifica condição.

        if (coluna.classList.contains("col-recebidos")) {
          // Verifica condição.
          card.dataset.status = "Recebido"; // Atualiza valor.
        } else if (coluna.classList.contains("col-preparo")) {
          // Verifica alternativa.
          card.dataset.status = "Em Preparo"; // Atualiza valor.
        } else if (coluna.classList.contains("col-prontos")) {
          // Verifica alternativa.
          card.dataset.status = "Pronto"; // Atualiza valor.
        } else if (coluna.classList.contains("col-finalizados")) {
          // Verifica alternativa.
          card.dataset.status = "Finalizado"; // Atualiza valor.
        } // Fecha estrutura.
      }); // Fecha estrutura.

      atualizarPainel(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    Object.values(colunas).forEach((coluna) => {
      // Define callback.
      if (coluna) coluna.replaceChildren(); // Verifica condição.
    }); // Fecha estrutura.

    pedidos.forEach((pedido) => {
      // Define callback.
      const status = normalizarStatus(pedido.status); // Define status.

      const destino = // Define destino.
        status === "Cancelado" ? colunas["Recebido"] : colunas[status]; // Atualiza valor.

      if (!destino) return; // Verifica condição.

      pedido.status = status; // Atualiza valor.
      destino.appendChild(criarCard(pedido)); // Insere elemento.
    }); // Fecha estrutura.

    atualizarPainel(); // Continua instrução.
  } // Fecha estrutura.

  function atualizarPainel() {
    // Define atualizarPainel.
    const contagens = {
      // Define contagens.
      Recebido: 0, // Define Recebido.
      "Em Preparo": 0, // Define texto.
      Pronto: 0, // Define Pronto.
      Finalizado: 0, // Define Finalizado.
    }; // Fecha estrutura.

    document.querySelectorAll(".order-card").forEach((card) => {
      // Seleciona elemento.
      const coluna = card.closest(".kanban-column"); // Define coluna.
      if (!coluna) return; // Verifica condição.

      let status = card.dataset.status; // Define status.

      if (!status) {
        // Verifica condição.
        if (coluna.classList.contains("col-recebidos")) {
          // Verifica condição.
          status = "Recebido"; // Atualiza valor.
        } else if (coluna.classList.contains("col-preparo")) {
          // Verifica alternativa.
          status = "Em Preparo"; // Atualiza valor.
        } else if (coluna.classList.contains("col-prontos")) {
          // Verifica alternativa.
          status = "Pronto"; // Atualiza valor.
        } else {
          // Executa alternativa.
          status = "Finalizado"; // Atualiza valor.
        } // Fecha estrutura.

        card.dataset.status = status; // Atualiza valor.
      } // Fecha estrutura.

      if (Object.prototype.hasOwnProperty.call(contagens, status)) {
        // Verifica condição.
        contagens[status]++; // Atualiza valor.
      } // Fecha estrutura.
    }); // Fecha estrutura.

    const indicadores = {
      // Define indicadores.
      Recebido: "#kpi-val-recebidos", // Define Recebido.
      "Em Preparo": "#kpi-val-preparo", // Define texto.
      Pronto: "#kpi-val-prontos", // Define Pronto.
      Finalizado: "#kpi-val-finalizados", // Define Finalizado.
    }; // Fecha estrutura.

    Object.entries(indicadores).forEach(([status, seletor]) => {
      // Define callback.
      const elemento = document.querySelector(seletor); // Seleciona elemento.

      if (elemento) {
        // Verifica condição.
        elemento.textContent = contagens[status]; // Atualiza texto.
      } // Fecha estrutura.
    }); // Fecha estrutura.

    const badges = {
      // Define badges.
      Recebido: "#badge-col-recebidos", // Define Recebido.
      "Em Preparo": "#badge-col-preparo", // Define texto.
      Pronto: "#badge-col-prontos", // Define Pronto.
      Finalizado: "#badge-col-finalizados", // Define Finalizado.
    }; // Fecha estrutura.

    const textos = {
      // Define textos.
      Recebido: "na fila", // Define Recebido.
      "Em Preparo": "na chapa", // Define texto.
      Pronto: "para servir", // Define Pronto.
      Finalizado: "encerrados", // Define Finalizado.
    }; // Fecha estrutura.

    Object.entries(badges).forEach(([status, seletor]) => {
      // Define callback.
      const elemento = document.querySelector(seletor); // Seleciona elemento.

      if (elemento) {
        // Verifica condição.
        elemento.textContent = `${contagens[status]} ${textos[status]}`; // Atualiza texto.
      } // Fecha estrutura.
    }); // Fecha estrutura.

    aplicarFiltros(); // Continua instrução.
  } // Fecha estrutura.

  function aplicarFiltros() {
    // Define aplicarFiltros.
    const filtroSelecionado = document.querySelector(
      // Seleciona elemento.
      'input[name="order-status-filter"]:checked', // Define texto.
    ); // Fecha estrutura.

    const statusFiltro = filtroSelecionado // Define statusFiltro.
      ? filtros[filtroSelecionado.id] // Seleciona valor.
      : null; // Seleciona valor.

    const busca = campoBusca // Define busca.
      ? campoBusca.value.trim().toLocaleLowerCase("pt-BR") // Seleciona valor.
      : ""; // Seleciona valor.

    document.querySelectorAll(".order-card").forEach((card) => {
      // Seleciona elemento.
      const status = card.dataset.status || "Recebido"; // Define status.

      const correspondeStatus = // Define correspondeStatus.
        !statusFiltro || // Combina condições.
        status === statusFiltro || // Atualiza valor.
        (status === "Cancelado" && !statusFiltro); // Combina condições.

      const correspondeBusca = card.textContent // Define correspondeBusca.
        .toLocaleLowerCase("pt-BR") // Encadeia toLocaleLowerCase.
        .includes(busca); // Encadeia includes.

      card.hidden = !(correspondeStatus && correspondeBusca); // Controla visibilidade.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  function cancelarPedido(card) {
    // Define cancelarPedido.
    const idPedido = card.dataset.pedidoId; // Define idPedido.

    if (!idPedido) {
      // Verifica condição.
      alert("Esse pedido de demonstração não pode ser cancelado."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const pedidos = carregarPedidos(); // Define pedidos.

    const pedido = pedidos.find((item) => String(item.id) === idPedido); // Localiza elemento.

    if (!pedido) {
      // Verifica condição.
      alert("Não foi possível encontrar esse pedido."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (pedido.status === "Finalizado") {
      // Verifica condição.
      alert("Não é possível cancelar um pedido finalizado."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (pedido.status === "Cancelado") {
      // Verifica condição.
      alert("Esse pedido já está cancelado."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const confirmar = confirm(
      // Define confirmar.
      `Deseja realmente cancelar o pedido de ${pedido.cliente}, da mesa ${pedido.mesa}?`, // Define texto.
    ); // Fecha estrutura.

    if (!confirmar) return; // Verifica condição.

    pedido.status = "Cancelado"; // Atualiza valor.

    if (!salvarPedidos(pedidos)) return; // Verifica condição.

    alert("Pedido cancelado com sucesso!"); // Continua instrução.
    renderizarPedidosSalvos(); // Continua instrução.
  } // Fecha estrutura.

  function excluirPedido(card) {
    // Define excluirPedido.
    const idPedido = card.dataset.pedidoId; // Define idPedido.

    if (!idPedido) {
      // Verifica condição.
      alert("Esse pedido de demonstração não pode ser excluído."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const pedidos = carregarPedidos(); // Define pedidos.

    const pedido = pedidos.find((item) => String(item.id) === idPedido); // Localiza elemento.

    if (!pedido) {
      // Verifica condição.
      alert("Pedido não encontrado."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (normalizarStatus(pedido.status) !== "Cancelado") {
      // Verifica condição.
      alert("Só é possível excluir pedidos cancelados."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const confirmar = confirm(
      // Define confirmar.
      `Deseja excluir definitivamente o pedido de ${pedido.cliente}, da mesa ${pedido.mesa}?`, // Define texto.
    ); // Fecha estrutura.

    if (!confirmar) return; // Verifica condição.

    const pedidosAtualizados = pedidos.filter(
      // Filtra elementos.
      (item) => String(item.id) !== idPedido, // Define callback.
    ); // Fecha estrutura.

    if (!salvarPedidos(pedidosAtualizados)) return; // Verifica condição.

    alert("Pedido excluído com sucesso!"); // Continua instrução.
    renderizarPedidosSalvos(); // Continua instrução.
  } // Fecha estrutura.

  function atualizarStatusCard(card) {
    // Define atualizarStatusCard.
    const statusAtual = card.dataset.status || "Recebido"; // Define statusAtual.
    const acao = obterAcao(statusAtual); // Define acao.

    if (!card.dataset.pedidoId) {
      // Verifica condição.
      if (!acao.proximo) {
        // Verifica condição.
        alert(card.textContent.trim()); // Continua instrução.
        return; // Retorna resultado.
      } // Fecha estrutura.

      const destino = colunas[acao.proximo]; // Define destino.
      if (!destino) return; // Verifica condição.

      card.dataset.status = acao.proximo; // Atualiza valor.
      destino.appendChild(card); // Insere elemento.

      const novaAcao = obterAcao(acao.proximo); // Define novaAcao.
      const botao = card.querySelector("[data-acao-pedido]"); // Seleciona elemento.

      if (botao) {
        // Verifica condição.
        botao.className = `btn-card-action ${novaAcao.classe}`; // Atualiza valor.
        botao.innerHTML = `
                    <i class="fa-solid ${novaAcao.icone}" aria-hidden="true"></i>
                    <span>${novaAcao.texto}</span>
                `; // Atualiza marcação.
      } // Fecha estrutura.

      atualizarPainel(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const pedidos = carregarPedidos(); // Define pedidos.

    const pedido = pedidos.find(
      // Localiza elemento.
      (item) => String(item.id) === card.dataset.pedidoId, // Define callback.
    ); // Fecha estrutura.

    if (!pedido) {
      // Verifica condição.
      alert("Não foi possível encontrar esse pedido salvo."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (!acao.proximo) {
      // Verifica condição.
      const produtos = Array.isArray(pedido.produtos) // Define produtos.
        ? pedido.produtos // Seleciona valor.
            .map((item) => `${item.quantidade}x ${item.nome}`) // Transforma elementos.
            .join("\n") // Encadeia join.
        : "Nenhum produto"; // Seleciona valor.

      alert(
        // Continua instrução.
        `Comanda #${String(pedido.id).slice(-4)}\n\n` + // Define texto.
          `Cliente: ${pedido.cliente}\n` + // Define texto.
          `Mesa: ${pedido.mesa}\n` + // Define texto.
          `Produtos:\n${produtos}\n\n` + // Define texto.
          `Total: ${formatarMoeda(pedido.total)}\n` + // Define texto.
          `Pagamento: ${nomePagamento(pedido.pagamento)}\n` + // Define texto.
          `Status: ${pedido.status}`, // Define texto.
      ); // Fecha estrutura.

      return; // Retorna resultado.
    } // Fecha estrutura.

    pedido.status = acao.proximo; // Atualiza valor.

    if (!salvarPedidos(pedidos)) return; // Verifica condição.

    renderizarPedidosSalvos(); // Continua instrução.
  } // Fecha estrutura.

  document.addEventListener("click", (evento) => {
    // Registra evento.
    const botaoExcluir = evento.target.closest("[data-excluir-pedido]"); // Define botaoExcluir.

    if (botaoExcluir) {
      // Verifica condição.
      const card = botaoExcluir.closest(".order-card"); // Define card.

      if (card) excluirPedido(card); // Verifica condição.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const botaoCancelar = evento.target.closest("[data-cancelar-pedido]"); // Define botaoCancelar.

    if (botaoCancelar) {
      // Verifica condição.
      const card = botaoCancelar.closest(".order-card"); // Define card.

      if (card) cancelarPedido(card); // Verifica condição.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const botao = evento.target.closest("[data-acao-pedido]"); // Define botao.

    if (!botao) return; // Verifica condição.

    const card = botao.closest(".order-card"); // Define card.

    if (card) atualizarStatusCard(card); // Verifica condição.
  }); // Fecha estrutura.

  document // Continua instrução.
    .querySelectorAll('input[name="order-status-filter"]') // Seleciona elemento.
    .forEach((filtro) => {
      // Encadeia forEach.
      filtro.addEventListener("change", aplicarFiltros); // Registra evento.
    }); // Fecha estrutura.

  if (campoBusca) {
    // Verifica condição.
    campoBusca.addEventListener("input", aplicarFiltros); // Registra evento.
  } // Fecha estrutura.

  renderizarPedidosSalvos(); // Continua instrução.
}); // Fecha estrutura.
