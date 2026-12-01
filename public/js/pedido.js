const paymentMethodInputs = document.querySelectorAll(
  // Seleciona elementos HTML.
  'input[name="payment-method"]', // Define conteúdo textual.
); // Finaliza estrutura atual.
const cashChangeOptions = document.querySelector("#cash-change-options"); // Seleciona elemento HTML.
const cashChangeChoiceInputs = document.querySelectorAll(
  // Seleciona elementos HTML.
  'input[name="needs-change"]', // Define conteúdo textual.
); // Finaliza estrutura atual.
const cashChangeAmountGroup = document.querySelector(
  // Seleciona elemento HTML.
  "#cash-change-amount-group", // Define conteúdo textual.
); // Finaliza estrutura atual.
const cashChangeAmountInput = document.querySelector("#cash-change-amount"); // Seleciona elemento HTML.
function updateCashChangeVisibility() {
  // Define função executável.
  paymentMethodInputs.forEach((input) => {
    // Percorre coleção existente.
    const cartaoPagamento = input.closest(".payment-method-card"); // Declara variável local.
    if (cartaoPagamento) {
      // Verifica condição lógica.
      cartaoPagamento.classList.toggle("active", input.checked); // Atualiza classes visuais.
    } // Encerra bloco atual.
  }); // Finaliza estrutura atual.

  const selectedPaymentMethod = document.querySelector(
    // Seleciona elemento HTML.
    'input[name="payment-method"]:checked', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  const cashSelected = // Declara variável local.
    selectedPaymentMethod && selectedPaymentMethod.value === "cash"; // Consulta valor informado.
  cashChangeOptions.hidden = !cashSelected; // Controla visibilidade visual.
  if (!cashSelected) {
    // Verifica condição lógica.
    cashChangeChoiceInputs.forEach((input) => {
      // Percorre coleção existente.
      input.checked = false; // Consulta valor informado.
      input.required = false; // Atualiza valor existente.
    }); // Finaliza estrutura atual.
    cashChangeAmountGroup.hidden = true; // Controla visibilidade visual.
    cashChangeAmountInput.required = false; // Atualiza valor existente.
    cashChangeAmountInput.value = ""; // Consulta valor informado.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  cashChangeChoiceInputs.forEach((input) => {
    // Percorre coleção existente.
    input.required = true; // Atualiza valor existente.
  }); // Finaliza estrutura atual.
  const changeNeeded = document.querySelector(
    // Seleciona elemento HTML.
    'input[name="needs-change"]:checked', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  const showAmount = changeNeeded && changeNeeded.value === "yes"; // Consulta valor informado.
  cashChangeAmountGroup.hidden = !showAmount; // Controla visibilidade visual.
  cashChangeAmountInput.required = Boolean(showAmount); // Atualiza valor existente.
  if (!showAmount) {
    // Verifica condição lógica.
    cashChangeAmountInput.value = ""; // Consulta valor informado.
  } // Encerra bloco atual.
} // Encerra bloco atual.
paymentMethodInputs.forEach((input) => {
  // Percorre coleção existente.
  input.addEventListener("change", updateCashChangeVisibility); // Registra evento interativo.
}); // Finaliza estrutura atual.
cashChangeChoiceInputs.forEach((input) => {
  // Percorre coleção existente.
  input.addEventListener("change", updateCashChangeVisibility); // Registra evento interativo.
}); // Finaliza estrutura atual.
updateCashChangeVisibility(); // Executa instrução definida.
const CHAVE_PEDIDO = "pixelBurguer_pedido"; // Declara variável local.
function carregarPedido() {
  // Recupera dados solicitados.
  const pedidoSalvo = localStorage.getItem(CHAVE_PEDIDO); // Recupera informação local.
  if (!pedidoSalvo) {
    // Verifica condição lógica.
    return []; // Retorna resultado calculado.
  } // Encerra bloco atual.
  try {
    // Inicia execução protegida.
    return JSON.parse(pedidoSalvo); // Retorna resultado calculado.
  } catch (erro) {
    // Trata falha encontrada.
    console.error("Erro ao carregar o pedido:", erro); // Registra falha técnica.
    return []; // Retorna resultado calculado.
  } // Encerra bloco atual.
} // Encerra bloco atual.
function calcularTotalPedido() {
  // Calcula valor necessário.
  const produtos = carregarPedido(); // Declara variável local.
  return produtos.reduce((total, produto) => {
    // Retorna resultado calculado.
    const preco = Number(produto.preco) || 0; // Declara variável local.
    const quantidade = Number(produto.quantidade) || 0; // Declara variável local.
    return total + preco * quantidade; // Retorna resultado calculado.
  }, 0); // Encerra bloco atual.
} // Encerra bloco atual.
function formatarMoeda(valor) {
  // Formata dados apresentados.
  return valor.toLocaleString("pt-BR", {
    // Retorna resultado calculado.
    style: "currency", // Define propriedade interna.
    currency: "BRL", // Define propriedade interna.
  }); // Finaliza estrutura atual.
} // Encerra bloco atual.
function atualizarResumoPedido() {
  // Atualiza informações existentes.
  const total = calcularTotalPedido(); // Declara variável local.
  const elementoTotal = document.querySelector(".summary-total-val"); // Seleciona elemento HTML.
  if (elementoTotal) {
    // Verifica condição lógica.
    elementoTotal.textContent = formatarMoeda(total); // Atualiza texto exibido.
  } // Encerra bloco atual.
} // Encerra bloco atual.
function exibirConfirmacaoPix(dados) {
  // Define exibirConfirmacaoPix.
  const dialog = document.getElementById("pix-dialog"); // Seleciona elemento.
  document.getElementById("pix-order-id").textContent =
    // Seleciona elemento.
    `Pedido #${dados.id} enviado para a cozinha • Forma: Pix`; // Define texto.
  document.getElementById("pix-confirm-total").textContent = formatarMoeda(
    // Seleciona elemento.
    dados.total, // Continua instrução.
  ); // Fecha estrutura.
  document.getElementById("pix-confirm-key").textContent = dados.pix.chave; // Seleciona elemento.
  document.getElementById("pix-confirm-qr").src = dados.pix.qrCode; // Seleciona elemento.
  dialog.showModal(); // Continua instrução.
} // Fecha estrutura.
document.addEventListener("click", async (evento) => {
  // Registra evento.
  const botao = evento.target.closest("[data-pix-copy]"); // Define botao.
  if (!botao) return; // Verifica condição.
  const chave = document.getElementById(botao.dataset.pixCopy).textContent; // Seleciona elemento.
  const status = botao.parentElement.querySelector(".pix-copy-status"); // Seleciona elemento.
  try {
    // Tenta operação.
    await navigator.clipboard.writeText(chave); // Aguarda operação.
    status.textContent = "Chave Pix copiada."; // Atualiza texto.
  } catch (_) {
    // Trata erro.
    status.textContent = // Atualiza texto.
      "Não foi possível copiar automaticamente. Selecione e copie a chave."; // Define texto.
  } // Fecha estrutura.
}); // Fecha estrutura.
document // Continua instrução.
  .getElementById("pix-close") // Seleciona elemento.
  ?.addEventListener(
    "click",
    () =>
      // Registra evento.
      document.getElementById("pix-dialog").close(), // Seleciona elemento.
  ); // Fecha estrutura.
let enviandoPedido = false; // Define enviandoPedido.
async function finalizarPedido() {
  // Define função executável.
  if (enviandoPedido) return; // Verifica condição.
  const produtos = carregarPedido(); // Declara variável local.
  for (const produto of produtos) {
    // Percorre valores repetidos.
    const preco = Number(produto.preco); // Declara variável local.
    const quantidade = Number(produto.quantidade); // Declara variável local.
    if (
      // Verifica condição lógica.
      !produto.nome || // Executa instrução definida.
      !Number.isFinite(preco) || // Executa instrução definida.
      preco < 0 || // Executa instrução definida.
      !Number.isInteger(quantidade) || // Executa instrução definida.
      quantidade < 1 // Executa instrução definida.
    ) {
      // Encerra bloco atual.
      alert(
        // Executa instrução definida.
        "Existe um produto inválido no carrinho. Verifique os itens antes de continuar.", // Define conteúdo textual.
      ); // Finaliza estrutura atual.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.
  } // Encerra bloco atual.
  if (!Array.isArray(produtos) || produtos.length === 0) {
    // Verifica condição lógica.
    alert("Seu carrinho está vazio!"); // Executa instrução definida.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  const nomeCliente = document.querySelector("#client-name"); // Seleciona elemento HTML.
  const numeroMesa = document.querySelector("#table-number"); // Seleciona elemento HTML.
  const formaPagamento = document.querySelector(
    // Seleciona elemento HTML.
    'input[name="payment-method"]:checked', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  console.log("Forma de pagamento encontrada:", formaPagamento); // Exibe mensagem diagnóstica.
  if (!nomeCliente || !nomeCliente.value.trim()) {
    // Verifica condição lógica.
    alert("Informe o nome do cliente."); // Executa instrução definida.
    nomeCliente?.focus(); // Executa instrução definida.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  if (!numeroMesa || !numeroMesa.value.trim()) {
    // Verifica condição lógica.
    alert("Informe o número da mesa."); // Executa instrução definida.
    numeroMesa?.focus(); // Executa instrução definida.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  if (!formaPagamento) {
    // Verifica condição lógica.
    alert("Selecione uma forma de pagamento."); // Executa instrução definida.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  let precisaTroco = false; // Declara variável local.
  let valorParaTroco = null; // Declara variável local.
  if (formaPagamento.value === "cash") {
    // Verifica condição lógica.
    const escolhaTroco = document.querySelector(
      // Seleciona elemento HTML.
      'input[name="needs-change"]:checked', // Define conteúdo textual.
    ); // Finaliza estrutura atual.
    if (!escolhaTroco) {
      // Verifica condição lógica.
      alert("Informe se precisa de troco."); // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.
    precisaTroco = escolhaTroco.value === "yes"; // Consulta valor informado.
    if (precisaTroco) {
      // Verifica condição lógica.
      const campoTroco = document.querySelector("#cash-change-amount"); // Seleciona elemento HTML.
      valorParaTroco = Number(campoTroco?.value); // Consulta valor informado.
      if (
        // Verifica condição lógica.
        !campoTroco || // Executa instrução definida.
        campoTroco.value.trim() === "" || // Consulta valor informado.
        !Number.isFinite(valorParaTroco) || // Executa instrução definida.
        valorParaTroco < calcularTotalPedido() // Executa instrução definida.
      ) {
        // Encerra bloco atual.
        alert(
          // Executa instrução definida.
          "Informe um valor para troco igual ou superior ao total do pedido.", // Define conteúdo textual.
        ); // Finaliza estrutura atual.
        campoTroco?.focus(); // Executa instrução definida.
        return; // Retorna resultado calculado.
      } // Encerra bloco atual.
    } // Encerra bloco atual.
  } // Encerra bloco atual.
  enviandoPedido = true; // Atualiza valor.
  const botaoFinalizar = document.querySelector(
    // Seleciona elemento.
    "form.checkout-grid button[type=submit]", // Define texto.
  ); // Fecha estrutura.
  if (botaoFinalizar) botaoFinalizar.disabled = true; // Verifica condição.
  try {
    // Inicia execução protegida.
    const catalogoResposta = await pixelFetch("/api/cardapio"); // Envia requisição HTTP.
    if (!catalogoResposta.ok)
      // Verifica condição lógica.
      throw new Error("Não foi possível carregar o catálogo."); // Lança erro.
    const catalogo = await catalogoResposta.json(); // Converte dados JSON.
    const itens = produtos.map((item) => {
      // Transforma elementos listados.
      const cadastrado = // Localiza elemento desejado.
        catalogo.find((p) => p.id === Number(item.produto_id)) || // Localiza elemento.
        catalogo.find((p) => p.nome === item.nome); // Localiza elemento desejado.
      if (!cadastrado || !cadastrado.disponivel)
        // Verifica condição lógica.
        throw new Error(`Produto indisponível: ${item.nome}`); // Lança erro.
      return { produto_id: cadastrado.id, quantidade: Number(item.quantidade) }; // Retorna resultado calculado.
    }); // Finaliza estrutura atual.
    const resposta = await pixelFetch("/api/pedidos", {
      // Envia requisição HTTP.
      method: "POST", // Define propriedade interna.
      headers: { "Content-Type": "application/json" }, // Define propriedade interna.
      body: JSON.stringify({
        // Converte dados JSON.
        itens, // Executa instrução definida.
        pagamento: formaPagamento.value, // Consulta valor informado.
        observacoes: document.querySelector("#order-notes")?.value || "", // Seleciona elemento HTML.
      }), // Finaliza estrutura atual.
    }); // Finaliza estrutura atual.
    const dados = await resposta.json(); // Converte dados JSON.
    if (resposta.status === 401) {
      // Verifica condição lógica.
      alert(
        // Executa instrução definida.
        "Entre na sua mesa antes de finalizar o pedido. O carrinho ficará salvo.", // Define texto.
      ); // Fecha estrutura.
      window.location.href = "/login"; // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.
    if (!resposta.ok) throw new Error(dados.erro || "Falha ao enviar pedido."); // Verifica condição lógica.
    localStorage.removeItem("pixelBurguer_pedido"); // Remove informação salva.
    if (dados.pagamento === "pix" && dados.pix?.chave && dados.pix?.qrCode)
      // Executa instrução definida.
      exibirConfirmacaoPix(dados); // Continua instrução.
      // Executa alternativa.
    else
      alert(
        // Continua instrução.
        `Pedido #${dados.id} enviado para a cozinha! Total: ${formatarMoeda(dados.total)}. Acompanhe em Meu Perfil.`, // Define texto.
      ); // Fecha estrutura.
    renderizarCarrinhoPixel(); // Executa instrução definida.
    atualizarResumoPedido(); // Executa instrução definida.
  } catch (erro) {
    // Trata falha encontrada.
    console.error("Erro ao enviar pedido:", erro); // Registra falha técnica.
    alert(
      // Executa instrução definida.
      erro.message || // Combina condições.
        "Não foi possível enviar o pedido. Seu carrinho foi preservado.", // Define texto.
    ); // Fecha estrutura.
  } finally {
    // Finaliza operação.
    enviandoPedido = false; // Atualiza valor.
    if (botaoFinalizar) botaoFinalizar.disabled = false; // Verifica condição.
  } // Fecha estrutura.
} // Encerra bloco atual.
document.addEventListener("DOMContentLoaded", () => {
  // Registra evento interativo.
  atualizarResumoPedido(); // Executa instrução definida.
  renderizarCarrinhoPixel(); // Executa instrução definida.
  updateCashChangeVisibility(); // Executa instrução definida.
  const formulario = document.querySelector("form.checkout-grid"); // Seleciona elemento HTML.
  if (formulario) {
    // Verifica condição lógica.
    formulario.addEventListener("submit", (evento) => {
      // Registra evento interativo.
      evento.preventDefault(); // Executa instrução definida.
      finalizarPedido(); // Executa instrução definida.
    }); // Finaliza estrutura atual.
  } else {
    // Trata alternativa lógica.
    console.error("Formulário do pedido não encontrado."); // Registra falha técnica.
  } // Encerra bloco atual.
}); // Finaliza estrutura atual.
function renderizarCarrinhoPixel() {
  // Exibe interface atualizada.
  const chave = "pixelBurguer_pedido"; // Declara variável local.
  const container = document.querySelector("#cart-items-container"); // Seleciona elemento HTML.
  const carrinhoVazio = document.querySelector(".empty-cart-box"); // Seleciona elemento HTML.
  const tituloItens = document.querySelector(
    // Seleciona elemento HTML.
    '[aria-label="Itens do Pedido"] .checkout-card-title', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  if (!container) {
    // Verifica condição lógica.
    console.error("Não foi encontrado o espaço do carrinho."); // Registra falha técnica.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  let produtos = []; // Declara variável local.
  try {
    // Inicia execução protegida.
    produtos = JSON.parse(localStorage.getItem(chave)) || []; // Interpreta dados JSON.
  } catch (erro) {
    // Trata falha encontrada.
    console.error("Erro ao ler os produtos:", erro); // Registra falha técnica.
  } // Encerra bloco atual.
  if (!Array.isArray(produtos)) {
    // Verifica condição lógica.
    produtos = []; // Atualiza valor existente.
  } // Encerra bloco atual.
  container.innerHTML = ""; // Atualiza conteúdo HTML.
  const quantidadeTotal = produtos.reduce((total, produto) => {
    // Acumula valores processados.
    return total + (Number(produto.quantidade) || 0); // Retorna resultado calculado.
  }, 0); // Encerra bloco atual.
  const totalPedido = produtos.reduce((total, produto) => {
    // Acumula valores processados.
    return (
      // Retorna resultado calculado.
      total + (Number(produto.preco) || 0) * (Number(produto.quantidade) || 0) // Executa instrução definida.
    ); // Finaliza estrutura atual.
  }, 0); // Encerra bloco atual.
  if (tituloItens) {
    // Verifica condição lógica.
    tituloItens.textContent = `Itens da Comanda (${quantidadeTotal} itens)`; // Atualiza texto exibido.
  } // Encerra bloco atual.
  if (carrinhoVazio) {
    // Verifica condição lógica.
    carrinhoVazio.hidden = produtos.length > 0; // Controla visibilidade visual.
  } // Encerra bloco atual.
  container.hidden = produtos.length === 0; // Controla visibilidade visual.
  produtos.forEach((produto, indice) => {
    // Percorre coleção existente.
    const quantidade = Number(produto.quantidade) || 0; // Declara variável local.
    const preco = Number(produto.preco) || 0; // Declara variável local.
    const item = document.createElement("div"); // Declara variável local.
    item.className = "cart-item"; // Atualiza valor existente.
    const informacoes = document.createElement("div"); // Declara variável local.
    informacoes.className = "cart-item-info"; // Atualiza valor existente.
    const nome = document.createElement("strong"); // Declara variável local.
    nome.className = "cart-item-name"; // Atualiza valor existente.
    nome.textContent = produto.nome || "Produto"; // Atualiza texto exibido.
    const detalhes = document.createElement("p"); // Declara variável local.
    detalhes.className = "cart-item-details"; // Atualiza valor existente.
    detalhes.textContent = `${quantidade} x ${formatarMoeda(preco)}`; // Atualiza texto exibido.
    informacoes.append(nome, detalhes); // Executa instrução definida.
    const controlesQuantidade = document.createElement("div"); // Declara variável local.
    controlesQuantidade.className = "cart-item-controls"; // Atualiza valor existente.
    const botaoMenos = document.createElement("button"); // Declara variável local.
    botaoMenos.type = "button"; // Atualiza valor existente.
    botaoMenos.textContent = "\u2212"; // Atualiza texto exibido.
    botaoMenos.className = "cart-item-quantity-btn"; // Atualiza valor existente.
    const quantidadeElemento = document.createElement("span"); // Declara variável local.
    quantidadeElemento.className = "cart-item-quantity"; // Atualiza valor existente.
    quantidadeElemento.textContent = quantidade; // Atualiza texto exibido.
    const botaoMais = document.createElement("button"); // Declara variável local.
    botaoMais.type = "button"; // Atualiza valor existente.
    botaoMais.textContent = "+"; // Atualiza texto exibido.
    botaoMais.className = "cart-item-quantity-btn"; // Atualiza valor existente.
    botaoMenos.addEventListener("click", () => {
      // Registra evento interativo.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || []; // Interpreta dados JSON.
      if (carrinhoAtual[indice].quantidade > 1) {
        // Verifica condição lógica.
        carrinhoAtual[indice].quantidade--; // Executa instrução definida.
      } else {
        // Trata alternativa lógica.
        carrinhoAtual.splice(indice, 1); // Remove elemento listado.
      } // Encerra bloco atual.
      localStorage.setItem(chave, JSON.stringify(carrinhoAtual)); // Converte dados JSON.
      renderizarCarrinhoPixel(); // Executa instrução definida.
    }); // Finaliza estrutura atual.
    botaoMais.addEventListener("click", () => {
      // Registra evento interativo.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || []; // Interpreta dados JSON.
      carrinhoAtual[indice].quantidade++; // Executa instrução definida.
      localStorage.setItem(chave, JSON.stringify(carrinhoAtual)); // Converte dados JSON.
      renderizarCarrinhoPixel(); // Executa instrução definida.
    }); // Finaliza estrutura atual.
    controlesQuantidade.append(botaoMenos, quantidadeElemento, botaoMais); // Executa instrução definida.
    const subtotal = document.createElement("strong"); // Declara variável local.
    subtotal.className = "cart-item-subtotal"; // Atualiza valor existente.
    subtotal.textContent = formatarMoeda(preco * quantidade); // Atualiza texto exibido.
    const botaoRemover = document.createElement("button"); // Declara variável local.
    botaoRemover.type = "button"; // Atualiza valor existente.
    botaoRemover.textContent = "Remover"; // Atualiza texto exibido.
    botaoRemover.className = "btn btn-secondary btn-sm"; // Atualiza valor existente.
    botaoRemover.setAttribute(
      // Executa instrução definida.
      "aria-label", // Define conteúdo textual.
      `Remover ${produto.nome || "produto"}`, // Define conteúdo textual.
    ); // Finaliza estrutura atual.
    botaoRemover.addEventListener("click", () => {
      // Registra evento interativo.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || []; // Interpreta dados JSON.
      carrinhoAtual.splice(indice, 1); // Remove elemento listado.
      localStorage.setItem(chave, JSON.stringify(carrinhoAtual)); // Converte dados JSON.
      renderizarCarrinhoPixel(); // Executa instrução definida.
    }); // Finaliza estrutura atual.
    item.append(informacoes, controlesQuantidade, subtotal, botaoRemover); // Executa instrução definida.
    container.appendChild(item); // Executa instrução definida.
  }); // Finaliza estrutura atual.
  const linhasResumo = document.querySelectorAll(".summary-rows .summary-row"); // Seleciona elementos HTML.
  if (linhasResumo.length >= 2) {
    // Verifica condição lógica.
    linhasResumo[0].lastElementChild.textContent = `${quantidadeTotal} produtos`; // Atualiza texto exibido.
    linhasResumo[1].lastElementChild.textContent = formatarMoeda(totalPedido); // Atualiza texto exibido.
  } // Encerra bloco atual.
  const elementoTotal = document.querySelector(".summary-total-val"); // Seleciona elemento HTML.
  if (elementoTotal) {
    // Verifica condição lógica.
    elementoTotal.textContent = formatarMoeda(totalPedido); // Atualiza texto exibido.
  } // Encerra bloco atual.
  document.querySelectorAll(".badge-count").forEach((badge) => {
    // Seleciona elementos HTML.
    badge.textContent = quantidadeTotal; // Atualiza texto exibido.
  }); // Finaliza estrutura atual.
} // Encerra bloco atual.
document.addEventListener("DOMContentLoaded", () => {
  // Registra evento interativo.
  renderizarCarrinhoPixel(); // Executa instrução definida.
  document.querySelectorAll('input[name="payment-method"]').forEach((input) => {
    // Seleciona elementos HTML.
    input.checked = false; // Consulta valor informado.
    input.removeAttribute("checked"); // Executa instrução definida.
  }); // Finaliza estrutura atual.
  document.querySelectorAll('input[name="needs-change"]').forEach((input) => {
    // Seleciona elementos HTML.
    input.checked = false; // Consulta valor informado.
    input.removeAttribute("checked"); // Executa instrução definida.
  }); // Finaliza estrutura atual.
  updateCashChangeVisibility(); // Executa instrução definida.
}); // Finaliza estrutura atual.


// Acompanhamento automático dos pedidos desta sessão do cliente.
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("customer-orders-status");
  const atualizadoEm = document.getElementById("order-tracking-refresh");
  if (!container) return;

  const etapas = ["Recebido", "Em Preparo", "Pronto", "Finalizado"];
  const mensagens = {
    Recebido: {
      titulo: "Pedido recebido",
      texto: "Recebemos seu pedido. Ele está aguardando o início do preparo.",
    },
    "Em Preparo": {
      titulo: "Seu lanche está em preparo!",
      texto: "Nossa equipe está preparando seu pedido com todo cuidado.",
    },
    Pronto: {
      titulo: "Seu pedido está pronto!",
      texto: "Em instantes, seu pedido será encaminhado à sua mesa.",
    },
    Finalizado: {
      titulo: "Conta paga e pedido encerrado",
      texto: "Pagamento confirmado! Agradecemos sua preferência.",
    },
    Cancelado: {
      titulo: "Pedido cancelado",
      texto: "Este pedido foi cancelado. Se precisar, fale com nossa equipe.",
    },
  };

  const moeda = (valor) => Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  function desenharEtapas(status) {
    const trilha = criarElemento("ol", "order-tracking-steps");
    const indiceAtual = etapas.indexOf(status);
    etapas.forEach((etapa, indice) => {
      const item = criarElemento("li", "order-tracking-step");
      if (indiceAtual >= 0 && indice <= indiceAtual) item.classList.add("is-complete");
      if (indice === indiceAtual) item.classList.add("is-current");
      item.appendChild(criarElemento("span", "order-tracking-step-dot", String(indice + 1)));
      item.appendChild(criarElemento("span", "order-tracking-step-label", etapa));
      trilha.appendChild(item);
    });
    return trilha;
  }

  function desenharPedido(pedido) {
    const cartao = criarElemento("article", "customer-order-card");
    const cabecalho = criarElemento("div", "customer-order-heading");
    cabecalho.appendChild(criarElemento("strong", "customer-order-number", `Pedido #${pedido.id}`));
    cabecalho.appendChild(criarElemento("span", "customer-order-table", pedido.mesa || "Balcão"));
    cartao.appendChild(cabecalho);

    const status = mensagens[pedido.status] || {
      titulo: pedido.status || "Status não informado",
      texto: "Consulte a equipe para mais informações sobre este pedido.",
    };
    const classeStatus = String(pedido.status || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const aviso = criarElemento("div", `customer-order-status status-${classeStatus}`);
    aviso.appendChild(criarElemento("h3", "customer-order-status-title", status.titulo));
    aviso.appendChild(criarElemento("p", "customer-order-status-message", status.texto));
    cartao.appendChild(aviso);

    if (pedido.status === "Cancelado") {
      cartao.appendChild(criarElemento("p", "customer-order-cancelled", "Este pedido não seguirá para as próximas etapas."));
    } else {
      cartao.appendChild(desenharEtapas(pedido.status));
    }

    const resumo = criarElemento("div", "customer-order-summary");
    const itens = Array.isArray(pedido.itens) ? pedido.itens : [];
    const descricao = itens.map((item) => `${item.quantidade}x ${item.produto || item.nome || "Item"}`).join(" · ");
    resumo.appendChild(criarElemento("span", "customer-order-items", descricao || "Itens do pedido"));
    resumo.appendChild(criarElemento("strong", "customer-order-total", moeda(pedido.total)));
    cartao.appendChild(resumo);
    return cartao;
  }

  let carregando = false;
  async function atualizarPedidos() {
    if (carregando) return;
    carregando = true;
    try {
      const resposta = await pixelFetch("/api/pedidos/meus");
      if (!resposta.ok) {
        if (resposta.status === 401) {
          container.replaceChildren(criarElemento("p", "order-tracking-empty", "Entre na sua mesa para acompanhar seus pedidos."));
          return;
        }
        throw new Error(`Falha ao consultar pedidos (${resposta.status}).`);
      }

      const pedidos = await resposta.json();
      container.replaceChildren();
      if (!Array.isArray(pedidos) || pedidos.length === 0) {
        container.appendChild(criarElemento("p", "order-tracking-empty", "Você ainda não enviou pedidos nesta sessão. Quando fizer um pedido, o acompanhamento aparecerá aqui."));
      } else {
        pedidos.slice(0, 5).forEach((pedido) => container.appendChild(desenharPedido(pedido)));
      }
      if (atualizadoEm) {
        atualizadoEm.textContent = `Atualizado às ${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })} · atualização automática ativa`;
      }
    } catch (erro) {
      console.warn("Não foi possível atualizar o acompanhamento dos pedidos:", erro);
      if (!container.childElementCount) {
        container.appendChild(criarElemento("p", "order-tracking-empty", "Não foi possível carregar seus pedidos agora. Vamos tentar novamente automaticamente."));
      }
    } finally {
      carregando = false;
    }
  }

  atualizarPedidos();
  window.setInterval(() => {
    if (!document.hidden) atualizarPedidos();
  }, 5000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) atualizarPedidos();
  });
});
