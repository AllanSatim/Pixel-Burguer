const paymentMethodInputs = document.querySelectorAll(
  // Seleciona elemento.
  'input[name="payment-method"]', // Define texto.
); // Fecha estrutura.
const cashChangeOptions = document.querySelector("#cash-change-options"); // Seleciona elemento.
const cashChangeChoiceInputs = document.querySelectorAll(
  // Seleciona elemento.
  'input[name="needs-change"]', // Define texto.
); // Fecha estrutura.
const cashChangeAmountGroup = document.querySelector(
  // Seleciona elemento.
  "#cash-change-amount-group", // Define texto.
); // Fecha estrutura.
const cashChangeAmountInput = document.querySelector("#cash-change-amount"); // Seleciona elemento.

function updateCashChangeVisibility() {
  // Define updateCashChangeVisibility.
  const selectedPaymentMethod = document.querySelector(
    // Seleciona elemento.
    'input[name="payment-method"]:checked', // Define texto.
  ); // Fecha estrutura.
  const cashSelected = // Define cashSelected.
    selectedPaymentMethod && selectedPaymentMethod.value === "cash"; // Combina condições.
  cashChangeOptions.hidden = !cashSelected; // Controla visibilidade.

  if (!cashSelected) {
    // Verifica condição.
    cashChangeChoiceInputs.forEach((input) => {
      // Define callback.
      input.checked = false; // Atualiza valor.
      input.required = false; // Atualiza valor.
    }); // Fecha estrutura.
    cashChangeAmountGroup.hidden = true; // Controla visibilidade.
    cashChangeAmountInput.required = false; // Atualiza valor.
    cashChangeAmountInput.value = ""; // Atualiza valor.
    return; // Retorna resultado.
  } // Fecha estrutura.

  cashChangeChoiceInputs.forEach((input) => {
    // Define callback.
    input.required = true; // Atualiza valor.
  }); // Fecha estrutura.

  const changeNeeded = document.querySelector(
    // Seleciona elemento.
    'input[name="needs-change"]:checked', // Define texto.
  ); // Fecha estrutura.
  const showAmount = changeNeeded && changeNeeded.value === "yes"; // Define showAmount.
  cashChangeAmountGroup.hidden = !showAmount; // Controla visibilidade.
  cashChangeAmountInput.required = Boolean(showAmount); // Atualiza valor.

  if (!showAmount) {
    // Verifica condição.
    cashChangeAmountInput.value = ""; // Atualiza valor.
  } // Fecha estrutura.
} // Fecha estrutura.

paymentMethodInputs.forEach((input) => {
  // Define callback.
  input.addEventListener("change", updateCashChangeVisibility); // Registra evento.
}); // Fecha estrutura.

cashChangeChoiceInputs.forEach((input) => {
  // Define callback.
  input.addEventListener("change", updateCashChangeVisibility); // Registra evento.
}); // Fecha estrutura.

updateCashChangeVisibility(); // Continua instrução.

const CHAVE_PEDIDO = "pixelBurguer_pedido"; // Define CHAVE_PEDIDO.

function carregarPedido() {
  // Define carregarPedido.
  const pedidoSalvo = localStorage.getItem(CHAVE_PEDIDO); // Lê armazenamento.

  if (!pedidoSalvo) {
    // Verifica condição.
    return []; // Retorna resultado.
  } // Fecha estrutura.

  try {
    // Tenta operação.
    return JSON.parse(pedidoSalvo); // Retorna resultado.
  } catch (erro) {
    // Trata erro.
    console.error("Erro ao carregar o pedido:", erro); // Registra diagnóstico.
    return []; // Retorna resultado.
  } // Fecha estrutura.
} // Fecha estrutura.

function calcularTotalPedido() {
  // Define calcularTotalPedido.
  const produtos = carregarPedido(); // Define produtos.

  return produtos.reduce((total, produto) => {
    // Retorna resultado.
    const preco = Number(produto.preco) || 0; // Define preco.
    const quantidade = Number(produto.quantidade) || 0; // Define quantidade.

    return total + preco * quantidade; // Retorna resultado.
  }, 0); // Continua instrução.
} // Fecha estrutura.

function formatarMoeda(valor) {
  // Define formatarMoeda.
  return valor.toLocaleString("pt-BR", {
    // Retorna resultado.
    style: "currency", // Define style.
    currency: "BRL", // Define currency.
  }); // Fecha estrutura.
} // Fecha estrutura.

function atualizarResumoPedido() {
  // Define atualizarResumoPedido.
  const total = calcularTotalPedido(); // Define total.

  const elementoTotal = document.querySelector(".summary-total-val"); // Seleciona elemento.

  if (elementoTotal) {
    // Verifica condição.
    elementoTotal.textContent = formatarMoeda(total); // Atualiza texto.
  } // Fecha estrutura.
} // Fecha estrutura.

function finalizarPedido() {
  // Define finalizarPedido.
  const produtos = carregarPedido(); // Define produtos.

  for (const produto of produtos) {
    // Percorre elementos.
    const preco = Number(produto.preco); // Define preco.
    const quantidade = Number(produto.quantidade); // Define quantidade.

    if (
      // Verifica condição.
      !produto.nome || // Combina condições.
      !Number.isFinite(preco) || // Combina condições.
      preco < 0 || // Combina condições.
      !Number.isInteger(quantidade) || // Combina condições.
      quantidade < 1 // Continua instrução.
    ) {
      // Continua instrução.
      alert(
        // Continua instrução.
        "Existe um produto inválido no carrinho. Verifique os itens antes de continuar.", // Define texto.
      ); // Fecha estrutura.
      return; // Retorna resultado.
    } // Fecha estrutura.
  } // Fecha estrutura.

  if (!Array.isArray(produtos) || produtos.length === 0) {
    // Verifica condição.
    alert("Seu carrinho está vazio!"); // Continua instrução.
    return; // Retorna resultado.
  } // Fecha estrutura.

  const nomeCliente = document.querySelector("#client-name"); // Seleciona elemento.
  const numeroMesa = document.querySelector("#table-number"); // Seleciona elemento.

  const formaPagamento = document.querySelector(
    // Seleciona elemento.
    'input[name="payment-method"]:checked', // Define texto.
  ); // Fecha estrutura.

  console.log("Forma de pagamento encontrada:", formaPagamento); // Registra diagnóstico.

  if (!nomeCliente || !nomeCliente.value.trim()) {
    // Verifica condição.
    alert("Informe o nome do cliente."); // Continua instrução.
    nomeCliente?.focus(); // Continua instrução.
    return; // Retorna resultado.
  } // Fecha estrutura.

  if (!numeroMesa || !numeroMesa.value.trim()) {
    // Verifica condição.
    alert("Informe o número da mesa."); // Continua instrução.
    numeroMesa?.focus(); // Continua instrução.
    return; // Retorna resultado.
  } // Fecha estrutura.

  if (!formaPagamento) {
    // Verifica condição.
    alert("Selecione uma forma de pagamento."); // Continua instrução.
    return; // Retorna resultado.
  } // Fecha estrutura.

  let precisaTroco = false; // Define precisaTroco.
  let valorParaTroco = null; // Define valorParaTroco.

  if (formaPagamento.value === "cash") {
    // Verifica condição.
    const escolhaTroco = document.querySelector(
      // Seleciona elemento.
      'input[name="needs-change"]:checked', // Define texto.
    ); // Fecha estrutura.

    if (!escolhaTroco) {
      // Verifica condição.
      alert("Informe se precisa de troco."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    precisaTroco = escolhaTroco.value === "yes"; // Atualiza valor.

    if (precisaTroco) {
      // Verifica condição.
      const campoTroco = document.querySelector("#cash-change-amount"); // Seleciona elemento.

      valorParaTroco = Number(campoTroco?.value); // Atualiza valor.

      if (
        // Verifica condição.
        !campoTroco || // Combina condições.
        campoTroco.value.trim() === "" || // Combina condições.
        !Number.isFinite(valorParaTroco) || // Combina condições.
        valorParaTroco < calcularTotalPedido() // Continua instrução.
      ) {
        // Continua instrução.
        alert(
          // Continua instrução.
          "Informe um valor para troco igual ou superior ao total do pedido.", // Define texto.
        ); // Fecha estrutura.
        campoTroco?.focus(); // Continua instrução.
        return; // Retorna resultado.
      } // Fecha estrutura.
    } // Fecha estrutura.
  } // Fecha estrutura.

  const total = calcularTotalPedido(); // Define total.

  const novoPedido = {
    // Define novoPedido.
    id: Date.now(), // Define id.
    cliente: nomeCliente.value.trim(), // Define cliente.
    mesa: numeroMesa.value.trim(), // Define mesa.
    produtos: produtos.map((produto) => ({
      // Transforma elementos.
      nome: produto.nome, // Define nome.
      preco: Number(produto.preco) || 0, // Define preco.
      quantidade: Number(produto.quantidade) || 0, // Define quantidade.
    })), // Fecha estrutura.
    total: total, // Define total.
    pagamento: formaPagamento.value, // Define pagamento.
    precisaTroco: precisaTroco, // Define precisaTroco.
    valorParaTroco: valorParaTroco, // Define valorParaTroco.
    status: "Recebido", // Define status.
    data: new Date().toISOString(), // Define data.
  }; // Fecha estrutura.

  const chaveHistorico = "pixelBurguer_atendimentos"; // Define chaveHistorico.

  try {
    // Tenta operação.
    const historicoSalvo = JSON.parse(
      // Interpreta JSON.
      localStorage.getItem(chaveHistorico) || "[]", // Lê armazenamento.
    ); // Fecha estrutura.

    if (!Array.isArray(historicoSalvo)) {
      // Verifica condição.
      throw new Error("O histórico salvo não é uma lista válida."); // Lança erro.
    } // Fecha estrutura.

    historicoSalvo.push(novoPedido); // Acrescenta item.

    localStorage.setItem(chaveHistorico, JSON.stringify(historicoSalvo)); // Salva localmente.

    localStorage.removeItem("pixelBurguer_pedido"); // Remove dado local.

    alert(
      // Continua instrução.
      "Pedido registrado com sucesso!\n\n" + // Define texto.
        "Número: " + // Define texto.
        novoPedido.id + // Continua instrução.
        "\n" + // Define texto.
        "Cliente: " + // Define texto.
        novoPedido.cliente + // Continua instrução.
        "\n" + // Define texto.
        "Mesa: " + // Define texto.
        novoPedido.mesa + // Continua instrução.
        "\n" + // Define texto.
        "Total: " + // Define texto.
        formatarMoeda(total) + // Continua instrução.
        "\n" + // Define texto.
        "Status: " + // Define texto.
        novoPedido.status, // Continua instrução.
    ); // Fecha estrutura.

    renderizarCarrinhoPixel(); // Continua instrução.
    atualizarResumoPedido(); // Continua instrução.
  } catch (erro) {
    // Trata erro.
    console.error("Erro ao salvar o pedido:", erro); // Registra diagnóstico.
    alert(
      // Continua instrução.
      "Não foi possível salvar o pedido. " + // Define texto.
        "Seus produtos continuam no carrinho.", // Define texto.
    ); // Fecha estrutura.
  } // Fecha estrutura.
} // Fecha estrutura.

document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.
  atualizarResumoPedido(); // Continua instrução.
  renderizarCarrinhoPixel(); // Continua instrução.
  updateCashChangeVisibility(); // Continua instrução.

  const formulario = document.querySelector("form.checkout-grid"); // Seleciona elemento.

  if (formulario) {
    // Verifica condição.
    formulario.addEventListener("submit", (evento) => {
      // Registra evento.
      evento.preventDefault(); // Impede ação padrão.
      finalizarPedido(); // Continua instrução.
    }); // Fecha estrutura.
  } else {
    // Executa alternativa.
    console.error("Formulário do pedido não encontrado."); // Registra diagnóstico.
  } // Fecha estrutura.
}); // Fecha estrutura.

function renderizarCarrinhoPixel() {
  // Define renderizarCarrinhoPixel.
  const chave = "pixelBurguer_pedido"; // Define chave.

  const container = document.querySelector("#cart-items-container"); // Seleciona elemento.
  const carrinhoVazio = document.querySelector(".empty-cart-box"); // Seleciona elemento.

  const tituloItens = document.querySelector(
    // Seleciona elemento.
    '[aria-label="Itens do Pedido"] .checkout-card-title', // Define texto.
  ); // Fecha estrutura.

  if (!container) {
    // Verifica condição.
    console.error("Não foi encontrado o espaço do carrinho."); // Registra diagnóstico.
    return; // Retorna resultado.
  } // Fecha estrutura.

  let produtos = []; // Define produtos.

  try {
    // Tenta operação.
    produtos = JSON.parse(localStorage.getItem(chave)) || []; // Lê armazenamento.
  } catch (erro) {
    // Trata erro.
    console.error("Erro ao ler os produtos:", erro); // Registra diagnóstico.
  } // Fecha estrutura.

  if (!Array.isArray(produtos)) {
    // Verifica condição.
    produtos = []; // Atualiza valor.
  } // Fecha estrutura.

  container.innerHTML = ""; // Atualiza marcação.

  const quantidadeTotal = produtos.reduce((total, produto) => {
    // Acumula valores.
    return total + (Number(produto.quantidade) || 0); // Retorna resultado.
  }, 0); // Continua instrução.

  const totalPedido = produtos.reduce((total, produto) => {
    // Acumula valores.
    return (
      // Retorna resultado.
      total + (Number(produto.preco) || 0) * (Number(produto.quantidade) || 0) // Combina condições.
    ); // Fecha estrutura.
  }, 0); // Continua instrução.

  if (tituloItens) {
    // Verifica condição.
    tituloItens.textContent = `Itens da Comanda (${quantidadeTotal} itens)`; // Atualiza texto.
  } // Fecha estrutura.

  if (carrinhoVazio) {
    // Verifica condição.
    carrinhoVazio.style.display = produtos.length === 0 ? "" : "none"; // Atualiza valor.
  } // Fecha estrutura.

  container.style.display = produtos.length === 0 ? "none" : "block"; // Atualiza valor.

  produtos.forEach((produto, indice) => {
    // Define callback.
    const quantidade = Number(produto.quantidade) || 0; // Define quantidade.
    const preco = Number(produto.preco) || 0; // Define preco.

    const item = document.createElement("div"); // Cria elemento.

    item.className = "cart-item"; // Atualiza valor.

    item.style.cssText = // Atualiza valor.
      "display:flex;" + // Define texto.
      "justify-content:space-between;" + // Define texto.
      "align-items:center;" + // Define texto.
      "gap:12px;" + // Define texto.
      "padding:14px;" + // Define texto.
      "margin-bottom:10px;" + // Define texto.
      "border:1px solid #ddd;" + // Define texto.
      "border-radius:10px;"; // Define texto.

    const informacoes = document.createElement("div"); // Cria elemento.

    const nome = document.createElement("strong"); // Cria elemento.

    nome.textContent = produto.nome || "Produto"; // Atualiza texto.

    const detalhes = document.createElement("p"); // Cria elemento.

    detalhes.textContent = `${quantidade} x ${formatarMoeda(preco)}`; // Atualiza texto.

    informacoes.append(nome, detalhes); // Insere elemento.

    const controlesQuantidade = document.createElement("div"); // Cria elemento.

    controlesQuantidade.style.cssText = // Atualiza valor.
      "display:flex;" + "align-items:center;" + "gap:8px;"; // Define texto.

    const botaoMenos = document.createElement("button"); // Cria elemento.

    botaoMenos.type = "button"; // Atualiza valor.
    botaoMenos.textContent = "\u2212"; // Atualiza texto.

    botaoMenos.style.cssText = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    padding: 0;
    border: 1px solid #ccc;
    border-radius: 6px;
    background-color: #eeeeee;
    color: #222222;
    font-family: Arial, sans-serif;
    font-size: 22px;
    font-weight: bold;
    line-height: 1;
    cursor: pointer;
`; // Atualiza valor.

    const quantidadeElemento = document.createElement("span"); // Cria elemento.

    quantidadeElemento.textContent = quantidade; // Atualiza texto.

    quantidadeElemento.style.cssText = // Atualiza valor.
      "min-width:25px;" + "text-align:center;" + "font-weight:bold;"; // Define texto.

    const botaoMais = document.createElement("button"); // Cria elemento.

    botaoMais.type = "button"; // Atualiza valor.
    botaoMais.textContent = "+"; // Atualiza texto.

    botaoMais.style.cssText = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    padding: 0;
    border: 1px solid #ccc;
    border-radius: 6px;
    background-color: #eeeeee;
    color: #222222;
    font-family: Arial, sans-serif;
    font-size: 22px;
    font-weight: bold;
    line-height: 1;
    cursor: pointer;
`; // Atualiza valor.

    botaoMenos.addEventListener("click", () => {
      // Registra evento.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || []; // Lê armazenamento.

      if (carrinhoAtual[indice].quantidade > 1) {
        // Verifica condição.
        carrinhoAtual[indice].quantidade--; // Atualiza valor.
      } else {
        // Executa alternativa.
        carrinhoAtual.splice(indice, 1); // Continua instrução.
      } // Fecha estrutura.

      localStorage.setItem(chave, JSON.stringify(carrinhoAtual)); // Salva localmente.

      renderizarCarrinhoPixel(); // Continua instrução.
    }); // Fecha estrutura.

    botaoMais.addEventListener("click", () => {
      // Registra evento.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || []; // Lê armazenamento.

      carrinhoAtual[indice].quantidade++; // Atualiza valor.

      localStorage.setItem(chave, JSON.stringify(carrinhoAtual)); // Salva localmente.

      renderizarCarrinhoPixel(); // Continua instrução.
    }); // Fecha estrutura.

    controlesQuantidade.append(botaoMenos, quantidadeElemento, botaoMais); // Insere elemento.

    const subtotal = document.createElement("strong"); // Cria elemento.

    subtotal.textContent = formatarMoeda(preco * quantidade); // Atualiza texto.

    const botaoRemover = document.createElement("button"); // Cria elemento.

    botaoRemover.type = "button"; // Atualiza valor.
    botaoRemover.textContent = "Remover"; // Atualiza texto.

    botaoRemover.className = "btn btn-secondary btn-sm"; // Atualiza valor.

    botaoRemover.setAttribute(
      // Continua instrução.
      "aria-label", // Define texto.
      `Remover ${produto.nome || "produto"}`, // Define texto.
    ); // Fecha estrutura.

    botaoRemover.addEventListener("click", () => {
      // Registra evento.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || []; // Lê armazenamento.

      carrinhoAtual.splice(indice, 1); // Continua instrução.

      localStorage.setItem(chave, JSON.stringify(carrinhoAtual)); // Salva localmente.

      renderizarCarrinhoPixel(); // Continua instrução.
    }); // Fecha estrutura.

    item.append(informacoes, controlesQuantidade, subtotal, botaoRemover); // Insere elemento.

    container.appendChild(item); // Insere elemento.
  }); // Fecha estrutura.

  const linhasResumo = document.querySelectorAll(".summary-rows .summary-row"); // Seleciona elemento.

  if (linhasResumo.length >= 2) {
    // Verifica condição.
    linhasResumo[0].lastElementChild.textContent = `${quantidadeTotal} produtos`; // Atualiza texto.

    linhasResumo[1].lastElementChild.textContent = formatarMoeda(totalPedido); // Atualiza texto.
  } // Fecha estrutura.

  const elementoTotal = document.querySelector(".summary-total-val"); // Seleciona elemento.

  if (elementoTotal) {
    // Verifica condição.
    elementoTotal.textContent = formatarMoeda(totalPedido); // Atualiza texto.
  } // Fecha estrutura.

  document.querySelectorAll(".badge-count").forEach((badge) => {
    // Seleciona elemento.
    badge.textContent = quantidadeTotal; // Atualiza texto.
  }); // Fecha estrutura.
} // Fecha estrutura.
document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.
  renderizarCarrinhoPixel(); // Continua instrução.

  document.querySelectorAll('input[name="payment-method"]').forEach((input) => {
    // Seleciona elemento.
    input.checked = false; // Atualiza valor.
    input.removeAttribute("checked"); // Continua instrução.
  }); // Fecha estrutura.

  document.querySelectorAll('input[name="needs-change"]').forEach((input) => {
    // Seleciona elemento.
    input.checked = false; // Atualiza valor.
    input.removeAttribute("checked"); // Continua instrução.
  }); // Fecha estrutura.
}); // Fecha estrutura.
