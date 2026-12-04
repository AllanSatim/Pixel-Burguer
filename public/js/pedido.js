const paymentMethodInputs = document.querySelectorAll( // Seleciona elementos da página.
  // Seleciona elementos HTML.
  'input[name="payment-method"]', // Define conteúdo textual.
); // Finaliza estrutura atual.
const cashChangeOptions = document.querySelector("#cash-change-options"); // Seleciona elemento HTML.
const cashChangeChoiceInputs = document.querySelectorAll( // Seleciona elementos da página.
  // Seleciona elementos HTML.
  'input[name="needs-change"]', // Define conteúdo textual.
); // Finaliza estrutura atual.
const cashChangeAmountGroup = document.querySelector( // Localiza elemento da página.
  // Seleciona elemento HTML.
  "#cash-change-amount-group", // Define conteúdo textual.
); // Finaliza estrutura atual.
const cashChangeAmountInput = document.querySelector("#cash-change-amount"); // Seleciona elemento HTML.
function updateCashChangeVisibility() { // Define função updateCashChangeVisibility.
  // Define função executável.
  paymentMethodInputs.forEach((input) => { // Executa ação por elemento.
    // Percorre coleção existente.
    const cartaoPagamento = input.closest(".payment-method-card"); // Declara variável local.
    if (cartaoPagamento) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      cartaoPagamento.classList.toggle("active", input.checked); // Atualiza classes visuais.
    } // Encerra bloco atual.
  }); // Finaliza estrutura atual.

  const selectedPaymentMethod = document.querySelector( // Localiza elemento da página.
    // Seleciona elemento HTML.
    'input[name="payment-method"]:checked', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  const cashSelected = // Declara variável local.
    selectedPaymentMethod && selectedPaymentMethod.value === "cash"; // Consulta valor informado.
  cashChangeOptions.hidden = !cashSelected; // Controla visibilidade visual.
  if (!cashSelected) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    cashChangeChoiceInputs.forEach((input) => { // Executa ação por elemento.
      // Percorre coleção existente.
      input.checked = false; // Consulta valor informado.
      input.required = false; // Atualiza valor existente.
    }); // Finaliza estrutura atual.
    cashChangeAmountGroup.hidden = true; // Controla visibilidade visual.
    cashChangeAmountInput.required = false; // Atualiza valor existente.
    cashChangeAmountInput.value = ""; // Consulta valor informado.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  cashChangeChoiceInputs.forEach((input) => { // Executa ação por elemento.
    // Percorre coleção existente.
    input.required = true; // Atualiza valor existente.
  }); // Finaliza estrutura atual.
  const changeNeeded = document.querySelector( // Localiza elemento da página.
    // Seleciona elemento HTML.
    'input[name="needs-change"]:checked', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  const showAmount = changeNeeded && changeNeeded.value === "yes"; // Consulta valor informado.
  cashChangeAmountGroup.hidden = !showAmount; // Controla visibilidade visual.
  cashChangeAmountInput.required = Boolean(showAmount); // Atualiza valor existente.
  if (!showAmount) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    cashChangeAmountInput.value = ""; // Consulta valor informado.
  } // Encerra bloco atual.
} // Encerra bloco atual.
paymentMethodInputs.forEach((input) => { // Executa ação por elemento.
  // Percorre coleção existente.
  input.addEventListener("change", updateCashChangeVisibility); // Registra evento interativo.
}); // Finaliza estrutura atual.
cashChangeChoiceInputs.forEach((input) => { // Executa ação por elemento.
  // Percorre coleção existente.
  input.addEventListener("change", updateCashChangeVisibility); // Registra evento interativo.
}); // Finaliza estrutura atual.
updateCashChangeVisibility(); // Executa instrução definida.
const CHAVE_PEDIDO = "pixelBurguer_pedido"; // Declara variável local.
function carregarPedido() { // Define função carregarPedido.
  // Recupera dados solicitados.
  const pedidoSalvo = localStorage.getItem(CHAVE_PEDIDO); // Recupera informação local.
  if (!pedidoSalvo) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    return []; // Retorna resultado calculado.
  } // Encerra bloco atual.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    return JSON.parse(pedidoSalvo); // Retorna resultado calculado.
  } catch (erro) { // Trata falha da operação.
    // Trata falha encontrada.
    console.error("Erro ao carregar o pedido:", erro); // Registra falha técnica.
    return []; // Retorna resultado calculado.
  } // Encerra bloco atual.
} // Encerra bloco atual.
function calcularTotalPedido() { // Define função calcularTotalPedido.
  // Calcula valor necessário.
  const produtos = carregarPedido(); // Declara variável local.
  return produtos.reduce((total, produto) => { // Retorna resultado da operação.
    // Retorna resultado calculado.
    const preco = Number(produto.preco) || 0; // Declara variável local.
    const quantidade = Number(produto.quantidade) || 0; // Declara variável local.
    return total + preco * quantidade; // Retorna resultado calculado.
  }, 0); // Encerra bloco atual.
} // Encerra bloco atual.
function formatarMoeda(valor) { // Define função formatarMoeda.
  // Formata dados apresentados.
  return valor.toLocaleString("pt-BR", { // Retorna resultado da operação.
    // Retorna resultado calculado.
    style: "currency", // Define propriedade interna.
    currency: "BRL", // Define propriedade interna.
  }); // Finaliza estrutura atual.
} // Encerra bloco atual.
function montarObservacoesPedido(observacoes, pagamento, precisaTroco, valorParaTroco) { // Define função montarObservacoesPedido.
  const detalhes = []; // Inicializa variável detalhes.
  if (pagamento === "cash") { // Verifica condição antes de executar.
    detalhes.push( // Completa instrução do bloco.
      precisaTroco // Completa instrução do bloco.
        ? `Troco para: ${formatarMoeda(valorParaTroco)}` // Continua avaliação da expressão.
        : "Não precisa de troco", // Continua avaliação da expressão.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
  const observacoesCliente = String(observacoes || "").trim(); // Inicializa variável observacoesCliente.
  if (observacoesCliente) detalhes.push(observacoesCliente); // Verifica condição antes de executar.
  return detalhes.join(" | ").slice(0, 500); // Retorna resultado da operação.
} // Encerra estrutura de código.
function atualizarResumoPedido() { // Define função atualizarResumoPedido.
  // Atualiza informações existentes.
  const total = calcularTotalPedido(); // Declara variável local.
  const elementoTotal = document.querySelector(".summary-total-val"); // Seleciona elemento HTML.
  if (elementoTotal) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    elementoTotal.textContent = formatarMoeda(total); // Atualiza texto exibido.
  } // Encerra bloco atual.
} // Encerra bloco atual.
let pedidoPixPendente = null; // Inicializa variável pedidoPixPendente.
function exibirPagamentoPix(total) { // Define função exibirPagamentoPix.
  const dialog = document.getElementById("order-success-dialog"); // Localiza elemento da página.
  const detalhesPix = document.getElementById("pix-payment-details"); // Localiza elemento da página.
  if (!detalhesPix.dataset.pixKey || !detalhesPix.dataset.pixQr) { // Verifica condição antes de executar.
    throw new Error("Os dados para pagamento Pix não estão disponíveis."); // Interrompe operação com erro.
  } // Encerra estrutura de código.
  document.getElementById("order-success-title").textContent = "Pagamento via Pix"; // Localiza elemento da página.
  document.querySelector("#order-success-icon i").className = "fa-solid fa-qrcode"; // Localiza elemento da página.
  document.getElementById("order-success-message").textContent = // Localiza elemento da página.
    "Faça o pagamento e confirme abaixo para concluir o pedido."; // Define valor textual.
  document.getElementById("pix-confirm-total").textContent = formatarMoeda(total); // Localiza elemento da página.
  document.getElementById("pix-confirm-key").textContent = detalhesPix.dataset.pixKey; // Localiza elemento da página.
  document.getElementById("pix-confirm-qr").src = detalhesPix.dataset.pixQr; // Localiza elemento da página.
  detalhesPix.hidden = false; // Controla visibilidade do elemento.
  document.getElementById("pix-payment-confirm").hidden = false; // Localiza elemento da página.
  document.getElementById("order-tracking-link").hidden = true; // Localiza elemento da página.
  dialog.dataset.state = "pix-payment"; // Atribui valor à variável.
  dialog.showModal(); // Completa instrução do bloco.
} // Encerra estrutura de código.
function exibirConfirmacaoPedido(dados) { // Define função exibirConfirmacaoPedido.
  const dialog = document.getElementById("order-success-dialog"); // Localiza elemento da página.
  document.getElementById("order-success-title").textContent = "Pedido concluído!"; // Localiza elemento da página.
  document.querySelector("#order-success-icon i").className = "fa-solid fa-check"; // Localiza elemento da página.
  document.getElementById("order-success-message").textContent = // Localiza elemento da página.
    `Pedido #${dados.id} confirmado. Aguarde o preparo!`; // Define valor textual.
  document.getElementById("pix-payment-details").hidden = true; // Localiza elemento da página.
  document.getElementById("pix-payment-confirm").hidden = true; // Localiza elemento da página.
  document.getElementById("order-tracking-link").hidden = false; // Localiza elemento da página.
  dialog.dataset.state = "complete"; // Atribui valor à variável.
  if (!dialog.open) dialog.showModal(); // Verifica condição antes de executar.
} // Encerra estrutura de código.
document.addEventListener("click", async (evento) => { // Registra manipulador de evento.
  // Registra evento da interface.
  const botao = evento.target.closest("[data-pix-copy]"); // Define valor de botao.
  if (!botao) return; // Verifica condição de execução.
  const chave = document.getElementById(botao.dataset.pixCopy).textContent; // Seleciona elemento da página.
  const status = botao.parentElement.querySelector(".pix-copy-status"); // Seleciona elemento da página.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    await navigator.clipboard.writeText(chave); // Aguarda conclusão da operação.
    status.textContent = "Chave Pix copiada."; // Atualiza texto do elemento.
  } catch (_) { // Trata falha da operação.
    // Trata erro da operação.
    status.textContent = // Atualiza texto do elemento.
      "Não foi possível copiar automaticamente. Selecione e copie a chave."; // Define valor de texto.
  } // Encerra estrutura de código.
}); // Encerra estrutura de código.
document.getElementById("order-success-close")?.addEventListener("click", () => // Registra manipulador de evento.
  document.getElementById("order-success-dialog").close(), // Localiza elemento da página.
); // Encerra estrutura de código.
document.getElementById("pix-payment-confirm")?.addEventListener("click", confirmarPagamentoPix); // Registra manipulador de evento.
document.getElementById("order-tracking-link")?.addEventListener("click", () => // Registra manipulador de evento.
  document.getElementById("order-success-dialog").close(), // Localiza elemento da página.
); // Encerra estrutura de código.
document.getElementById("order-success-dialog")?.addEventListener("close", () => { // Registra manipulador de evento.
  if (document.getElementById("order-success-dialog").dataset.state === "pix-payment") { // Localiza elemento da página.
    pedidoPixPendente = null; // Atribui valor à variável.
  } // Encerra estrutura de código.
}); // Encerra estrutura de código.
document.getElementById("order-success-dialog")?.addEventListener("cancel", (evento) => { // Registra manipulador de evento.
  if (document.getElementById("order-success-dialog").dataset.state === "pix-processing") { // Localiza elemento da página.
    evento.preventDefault(); // Impede ação padrão do navegador.
  } // Encerra estrutura de código.
}); // Encerra estrutura de código.
let enviandoPedido = false; // Define valor de enviandoPedido.
async function criarPedido(dadosPedido) { // Define função criarPedido.
  const resposta = await pixelFetch("/api/pedidos", { // Envia requisição HTTP.
    method: "POST", // Define propriedade method.
    headers: { "Content-Type": "application/json" }, // Define propriedade headers.
    body: JSON.stringify(dadosPedido), // Converte objeto em JSON.
  }); // Encerra estrutura de código.
  const dados = await resposta.json(); // Processa dados em JSON.
  if (resposta.status === 401) { // Verifica condição antes de executar.
    alert("Entre na sua mesa antes de finalizar o pedido. O carrinho ficará salvo."); // Completa instrução do bloco.
    window.location.href = "/login"; // Atribui valor à variável.
    return null; // Retorna resultado da operação.
  } // Encerra estrutura de código.
  if (!resposta.ok) throw new Error(dados.erro || "Falha ao enviar pedido."); // Interrompe operação com erro.
  return dados; // Retorna resultado da operação.
} // Encerra estrutura de código.
function concluirPedido(dados) { // Define função concluirPedido.
  localStorage.removeItem("pixelBurguer_pedido"); // Acessa armazenamento do navegador.
  exibirConfirmacaoPedido(dados); // Completa instrução do bloco.
  renderizarCarrinhoPixel(); // Completa instrução do bloco.
  atualizarResumoPedido(); // Completa instrução do bloco.
} // Encerra estrutura de código.
async function confirmarPagamentoPix() { // Define função confirmarPagamentoPix.
  if (enviandoPedido || !pedidoPixPendente) return; // Verifica condição antes de executar.

  const dialog = document.getElementById("order-success-dialog"); // Localiza elemento da página.
  const mensagem = document.getElementById("order-success-message"); // Localiza elemento da página.
  const botaoConfirmar = document.getElementById("pix-payment-confirm"); // Localiza elemento da página.
  const botaoFechar = document.getElementById("order-success-close"); // Localiza elemento da página.
  enviandoPedido = true; // Atribui valor à variável.
  dialog.dataset.state = "pix-processing"; // Atribui valor à variável.
  mensagem.textContent = "Confirmando pagamento..."; // Atualiza texto exibido.
  botaoConfirmar.disabled = true; // Controla disponibilidade do botão.
  botaoFechar.disabled = true; // Controla disponibilidade do botão.

  try { // Inicia operação protegida.
    const dados = await criarPedido(pedidoPixPendente); // Inicializa variável dados.
    if (!dados) return; // Verifica condição antes de executar.
    pedidoPixPendente = null; // Atribui valor à variável.
    concluirPedido(dados); // Completa instrução do bloco.
  } catch (erro) { // Trata falha da operação.
    console.error("Erro ao confirmar o pagamento Pix:", erro); // Registra mensagem no terminal.
    dialog.dataset.state = "pix-payment"; // Atribui valor à variável.
    mensagem.textContent = `Não foi possível confirmar o pagamento: ${erro.message}. Tente novamente.`; // Atualiza texto exibido.
  } finally { // Executa limpeza da operação.
    enviandoPedido = false; // Atribui valor à variável.
    botaoConfirmar.disabled = false; // Controla disponibilidade do botão.
    botaoFechar.disabled = false; // Controla disponibilidade do botão.
    if (dialog.dataset.state === "pix-processing") { // Verifica condição antes de executar.
      dialog.dataset.state = "pix-payment"; // Atribui valor à variável.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.
async function finalizarPedido() { // Define função finalizarPedido.
  // Define função executável.
  if (enviandoPedido) return; // Verifica condição de execução.
  const produtos = carregarPedido(); // Declara variável local.
  for (const produto of produtos) { // Percorre elementos da coleção.
    // Percorre valores repetidos.
    const preco = Number(produto.preco); // Declara variável local.
    const quantidade = Number(produto.quantidade); // Declara variável local.
    if ( // Verifica condição antes de executar.
      // Verifica condição lógica.
      !produto.nome || // Executa instrução definida.
      !Number.isFinite(preco) || // Executa instrução definida.
      preco < 0 || // Executa instrução definida.
      !Number.isInteger(quantidade) || // Executa instrução definida.
      quantidade < 1 // Executa instrução definida.
    ) { // Completa instrução do bloco.
      // Encerra bloco atual.
      alert( // Completa instrução do bloco.
        // Executa instrução definida.
        "Existe um produto inválido no carrinho. Verifique os itens antes de continuar.", // Define conteúdo textual.
      ); // Finaliza estrutura atual.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.
  } // Encerra bloco atual.
  if (!Array.isArray(produtos) || produtos.length === 0) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    alert("Seu carrinho está vazio!"); // Executa instrução definida.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  const nomeCliente = document.querySelector("#client-name"); // Seleciona elemento HTML.
  const numeroMesa = document.querySelector("#table-number"); // Seleciona elemento HTML.
  const formaPagamento = document.querySelector( // Localiza elemento da página.
    // Seleciona elemento HTML.
    'input[name="payment-method"]:checked', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  console.log("Forma de pagamento encontrada:", formaPagamento); // Exibe mensagem diagnóstica.
  if (!nomeCliente || !nomeCliente.value.trim()) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    alert("Informe o nome do cliente."); // Executa instrução definida.
    nomeCliente?.focus(); // Executa instrução definida.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  if (!numeroMesa || !numeroMesa.value.trim()) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    alert("Informe o número da mesa."); // Executa instrução definida.
    numeroMesa?.focus(); // Executa instrução definida.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  if (!formaPagamento) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    alert("Selecione uma forma de pagamento."); // Executa instrução definida.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  let precisaTroco = false; // Declara variável local.
  let valorParaTroco = null; // Declara variável local.
  if (formaPagamento.value === "cash") { // Atualiza valor do campo.
    // Verifica condição lógica.
    const escolhaTroco = document.querySelector( // Localiza elemento da página.
      // Seleciona elemento HTML.
      'input[name="needs-change"]:checked', // Define conteúdo textual.
    ); // Finaliza estrutura atual.
    if (!escolhaTroco) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      alert("Informe se precisa de troco."); // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.
    precisaTroco = escolhaTroco.value === "yes"; // Consulta valor informado.
    if (precisaTroco) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      const campoTroco = document.querySelector("#cash-change-amount"); // Seleciona elemento HTML.
      valorParaTroco = Number(campoTroco?.value); // Consulta valor informado.
      if ( // Verifica condição antes de executar.
        // Verifica condição lógica.
        !campoTroco || // Executa instrução definida.
        campoTroco.value.trim() === "" || // Consulta valor informado.
        !Number.isFinite(valorParaTroco) || // Executa instrução definida.
        valorParaTroco < calcularTotalPedido() // Executa instrução definida.
      ) { // Completa instrução do bloco.
        // Encerra bloco atual.
        alert( // Completa instrução do bloco.
          // Executa instrução definida.
          "Informe um valor para troco igual ou superior ao total do pedido.", // Define conteúdo textual.
        ); // Finaliza estrutura atual.
        campoTroco?.focus(); // Executa instrução definida.
        return; // Retorna resultado calculado.
      } // Encerra bloco atual.
    } // Encerra bloco atual.
  } // Encerra bloco atual.
  enviandoPedido = true; // Atualiza valor da variável.
  const botaoFinalizar = document.querySelector( // Localiza elemento da página.
    // Seleciona elemento da página.
    "form.checkout-grid button[type=submit]", // Define valor de texto.
  ); // Encerra estrutura de código.
  if (botaoFinalizar) botaoFinalizar.disabled = true; // Verifica condição de execução.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const catalogoResposta = await pixelFetch("/api/cardapio"); // Envia requisição HTTP.
    if (!catalogoResposta.ok) // Verifica condição antes de executar.
      // Verifica condição lógica.
      throw new Error("Não foi possível carregar o catálogo."); // Lança erro.
    const catalogo = await catalogoResposta.json(); // Converte dados JSON.
    const itens = produtos.map((item) => { // Inicializa variável itens.
      // Transforma elementos listados.
      const cadastrado = // Localiza elemento desejado.
        catalogo.find((p) => p.id === Number(item.produto_id)) || // Localiza elemento.
        catalogo.find((p) => p.nome === item.nome); // Localiza elemento desejado.
      if (!cadastrado || !cadastrado.disponivel) // Verifica condição antes de executar.
        // Verifica condição lógica.
        throw new Error(`Produto indisponível: ${item.nome}`); // Lança erro.
      return { produto_id: cadastrado.id, quantidade: Number(item.quantidade) }; // Retorna resultado calculado.
    }); // Finaliza estrutura atual.
    const dadosPedido = { // Inicializa variável dadosPedido.
      itens, // Completa instrução do bloco.
      pagamento: formaPagamento.value, // Define propriedade pagamento.
      observacoes: montarObservacoesPedido( // Define propriedade observacoes.
        document.querySelector("#order-notes")?.value, // Localiza elemento da página.
        formaPagamento.value, // Completa instrução do bloco.
        precisaTroco, // Completa instrução do bloco.
        valorParaTroco, // Completa instrução do bloco.
      ), // Encerra estrutura de código.
    }; // Encerra estrutura de código.
    if (formaPagamento.value === "pix") { // Atualiza valor do campo.
      pedidoPixPendente = dadosPedido; // Atribui valor à variável.
      exibirPagamentoPix(calcularTotalPedido()); // Completa instrução do bloco.
      return; // Retorna resultado da operação.
    } // Encerra estrutura de código.
    const dados = await criarPedido(dadosPedido); // Inicializa variável dados.
    if (!dados) return; // Verifica condição antes de executar.
    concluirPedido(dados); // Completa instrução do bloco.
  } catch (erro) { // Trata falha da operação.
    // Trata falha encontrada.
    console.error("Erro ao enviar pedido:", erro); // Registra falha técnica.
    alert( // Completa instrução do bloco.
      // Executa instrução definida.
      erro.message || // Combina condições da expressão.
        "Não foi possível enviar o pedido. Seu carrinho foi preservado.", // Define valor de texto.
    ); // Encerra estrutura de código.
  } finally { // Executa limpeza da operação.
    // Finaliza operação.
    enviandoPedido = false; // Atualiza valor da variável.
    if (botaoFinalizar) botaoFinalizar.disabled = false; // Verifica condição de execução.
  } // Encerra estrutura de código.
} // Encerra bloco atual.
document.addEventListener("DOMContentLoaded", () => { // Registra manipulador de evento.
  // Registra evento interativo.
  atualizarResumoPedido(); // Executa instrução definida.
  renderizarCarrinhoPixel(); // Executa instrução definida.
  updateCashChangeVisibility(); // Executa instrução definida.
  const formulario = document.querySelector("form.checkout-grid"); // Seleciona elemento HTML.
  if (formulario) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    formulario.addEventListener("submit", (evento) => { // Registra manipulador de evento.
      // Registra evento interativo.
      evento.preventDefault(); // Executa instrução definida.
      finalizarPedido(); // Executa instrução definida.
    }); // Finaliza estrutura atual.
  } else { // Executa condição alternativa.
    // Trata alternativa lógica.
    console.error("Formulário do pedido não encontrado."); // Registra falha técnica.
  } // Encerra bloco atual.
}); // Finaliza estrutura atual.
function renderizarCarrinhoPixel() { // Define função renderizarCarrinhoPixel.
  // Exibe interface atualizada.
  const chave = "pixelBurguer_pedido"; // Declara variável local.
  const container = document.querySelector("#cart-items-container"); // Seleciona elemento HTML.
  const carrinhoVazio = document.querySelector(".empty-cart-box"); // Seleciona elemento HTML.
  const tituloItens = document.querySelector( // Localiza elemento da página.
    // Seleciona elemento HTML.
    '[aria-label="Itens do Pedido"] .checkout-card-title', // Define conteúdo textual.
  ); // Finaliza estrutura atual.
  if (!container) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    console.error("Não foi encontrado o espaço do carrinho."); // Registra falha técnica.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.
  let produtos = []; // Declara variável local.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    produtos = JSON.parse(localStorage.getItem(chave)) || []; // Interpreta dados JSON.
  } catch (erro) { // Trata falha da operação.
    // Trata falha encontrada.
    console.error("Erro ao ler os produtos:", erro); // Registra falha técnica.
  } // Encerra bloco atual.
  if (!Array.isArray(produtos)) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    produtos = []; // Atualiza valor existente.
  } // Encerra bloco atual.
  container.innerHTML = ""; // Atualiza conteúdo HTML.
  const quantidadeTotal = produtos.reduce((total, produto) => { // Inicializa variável quantidadeTotal.
    // Acumula valores processados.
    return total + (Number(produto.quantidade) || 0); // Retorna resultado calculado.
  }, 0); // Encerra bloco atual.
  const totalPedido = produtos.reduce((total, produto) => { // Inicializa variável totalPedido.
    // Acumula valores processados.
    return ( // Retorna resultado da operação.
      // Retorna resultado calculado.
      total + (Number(produto.preco) || 0) * (Number(produto.quantidade) || 0) // Executa instrução definida.
    ); // Finaliza estrutura atual.
  }, 0); // Encerra bloco atual.
  if (tituloItens) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    tituloItens.textContent = `Itens da Comanda (${quantidadeTotal} itens)`; // Atualiza texto exibido.
  } // Encerra bloco atual.
  if (carrinhoVazio) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    carrinhoVazio.hidden = produtos.length > 0; // Controla visibilidade visual.
  } // Encerra bloco atual.
  container.hidden = produtos.length === 0; // Controla visibilidade visual.
  produtos.forEach((produto, indice) => { // Executa ação por elemento.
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
    botaoMenos.addEventListener("click", () => { // Registra manipulador de evento.
      // Registra evento interativo.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || []; // Interpreta dados JSON.
      if (carrinhoAtual[indice].quantidade > 1) { // Verifica condição antes de executar.
        // Verifica condição lógica.
        carrinhoAtual[indice].quantidade--; // Executa instrução definida.
      } else { // Executa condição alternativa.
        // Trata alternativa lógica.
        carrinhoAtual.splice(indice, 1); // Remove elemento listado.
      } // Encerra bloco atual.
      localStorage.setItem(chave, JSON.stringify(carrinhoAtual)); // Converte dados JSON.
      renderizarCarrinhoPixel(); // Executa instrução definida.
    }); // Finaliza estrutura atual.
    botaoMais.addEventListener("click", () => { // Registra manipulador de evento.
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
    botaoRemover.setAttribute( // Define atributo do elemento.
      // Executa instrução definida.
      "aria-label", // Define conteúdo textual.
      `Remover ${produto.nome || "produto"}`, // Define conteúdo textual.
    ); // Finaliza estrutura atual.
    botaoRemover.addEventListener("click", () => { // Registra manipulador de evento.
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
  if (linhasResumo.length >= 2) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    linhasResumo[0].lastElementChild.textContent = `${quantidadeTotal} produtos`; // Atualiza texto exibido.
    linhasResumo[1].lastElementChild.textContent = formatarMoeda(totalPedido); // Atualiza texto exibido.
  } // Encerra bloco atual.
  const elementoTotal = document.querySelector(".summary-total-val"); // Seleciona elemento HTML.
  if (elementoTotal) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    elementoTotal.textContent = formatarMoeda(totalPedido); // Atualiza texto exibido.
  } // Encerra bloco atual.
  document.querySelectorAll(".badge-count").forEach((badge) => { // Seleciona elementos da página.
    // Seleciona elementos HTML.
    badge.textContent = quantidadeTotal; // Atualiza texto exibido.
  }); // Finaliza estrutura atual.
} // Encerra bloco atual.
document.addEventListener("DOMContentLoaded", () => { // Registra manipulador de evento.
  // Registra evento interativo.
  renderizarCarrinhoPixel(); // Executa instrução definida.
  document.querySelectorAll('input[name="payment-method"]').forEach((input) => { // Seleciona elementos da página.
    // Seleciona elementos HTML.
    input.checked = false; // Consulta valor informado.
    input.removeAttribute("checked"); // Executa instrução definida.
  }); // Finaliza estrutura atual.
  document.querySelectorAll('input[name="needs-change"]').forEach((input) => { // Seleciona elementos da página.
    // Seleciona elementos HTML.
    input.checked = false; // Consulta valor informado.
    input.removeAttribute("checked"); // Executa instrução definida.
  }); // Finaliza estrutura atual.
  updateCashChangeVisibility(); // Executa instrução definida.
}); // Finaliza estrutura atual.


// Acompanhamento automático dos pedidos desta sessão do cliente.
document.addEventListener("DOMContentLoaded", () => { // Registra manipulador de evento.
  const container = document.getElementById("customer-orders-status"); // Localiza elemento da página.
  const atualizadoEm = document.getElementById("order-tracking-refresh"); // Localiza elemento da página.
  if (!container) return; // Verifica condição antes de executar.

  const etapas = ["Recebido", "Em Preparo", "Pronto", "Finalizado"]; // Inicializa variável etapas.
  const mensagens = { // Inicializa variável mensagens.
    Recebido: { // Define propriedade Recebido.
      titulo: "Pedido recebido", // Define propriedade titulo.
      texto: "Recebemos seu pedido. Ele está aguardando o início do preparo.", // Define propriedade texto.
    }, // Encerra estrutura de código.
    "Em Preparo": { // Define valor textual.
      titulo: "Seu lanche está em preparo!", // Define propriedade titulo.
      texto: "Nossa equipe está preparando seu pedido com todo cuidado.", // Define propriedade texto.
    }, // Encerra estrutura de código.
    Pronto: { // Define propriedade Pronto.
      titulo: "Seu pedido está pronto!", // Define propriedade titulo.
      texto: "Em instantes, seu pedido será encaminhado à sua mesa.", // Define propriedade texto.
    }, // Encerra estrutura de código.
    Finalizado: { // Define propriedade Finalizado.
      titulo: "Conta paga e pedido encerrado", // Define propriedade titulo.
      texto: "Pagamento confirmado! Agradecemos sua preferência.", // Define propriedade texto.
    }, // Encerra estrutura de código.
    Cancelado: { // Define propriedade Cancelado.
      titulo: "Pedido cancelado", // Define propriedade titulo.
      texto: "Este pedido foi cancelado. Se precisar, fale com nossa equipe.", // Define propriedade texto.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.

  const moeda = (valor) => Number(valor || 0).toLocaleString("pt-BR", { // Inicializa variável moeda.
    style: "currency", // Define propriedade style.
    currency: "BRL", // Define propriedade currency.
  }); // Encerra estrutura de código.

  function criarElemento(tag, classe, texto) { // Define função criarElemento.
    const elemento = document.createElement(tag); // Cria elemento na página.
    if (classe) elemento.className = classe; // Verifica condição antes de executar.
    if (texto !== undefined) elemento.textContent = texto; // Atualiza texto exibido.
    return elemento; // Retorna resultado da operação.
  } // Encerra estrutura de código.

  function desenharEtapas(status) { // Define função desenharEtapas.
    const trilha = criarElemento("ol", "order-tracking-steps"); // Inicializa variável trilha.
    const indiceAtual = etapas.indexOf(status); // Inicializa variável indiceAtual.
    etapas.forEach((etapa, indice) => { // Executa ação por elemento.
      const item = criarElemento("li", "order-tracking-step"); // Inicializa variável item.
      if (indiceAtual >= 0 && indice <= indiceAtual) item.classList.add("is-complete"); // Atualiza classes do elemento.
      if (indice === indiceAtual) item.classList.add("is-current"); // Atualiza classes do elemento.
      item.appendChild(criarElemento("span", "order-tracking-step-dot", String(indice + 1))); // Insere elemento na página.
      item.appendChild(criarElemento("span", "order-tracking-step-label", etapa)); // Insere elemento na página.
      trilha.appendChild(item); // Insere elemento na página.
    }); // Encerra estrutura de código.
    return trilha; // Retorna resultado da operação.
  } // Encerra estrutura de código.

  function desenharPedido(pedido) { // Define função desenharPedido.
    const cartao = criarElemento("article", "customer-order-card"); // Inicializa variável cartao.
    const cabecalho = criarElemento("div", "customer-order-heading"); // Inicializa variável cabecalho.
    cabecalho.appendChild(criarElemento("strong", "customer-order-number", `Pedido #${pedido.id}`)); // Insere elemento na página.
    cabecalho.appendChild(criarElemento("span", "customer-order-table", pedido.mesa || "Balcão")); // Insere elemento na página.
    cartao.appendChild(cabecalho); // Insere elemento na página.

    const status = mensagens[pedido.status] || { // Inicializa variável status.
      titulo: pedido.status || "Status não informado", // Define propriedade titulo.
      texto: "Consulte a equipe para mais informações sobre este pedido.", // Define propriedade texto.
    }; // Encerra estrutura de código.
    const classeStatus = String(pedido.status || "").toLowerCase().replace(/[^a-z0-9]+/g, "-"); // Inicializa variável classeStatus.
    const aviso = criarElemento("div", `customer-order-status status-${classeStatus}`); // Inicializa variável aviso.
    aviso.appendChild(criarElemento("h3", "customer-order-status-title", status.titulo)); // Insere elemento na página.
    aviso.appendChild(criarElemento("p", "customer-order-status-message", status.texto)); // Insere elemento na página.
    cartao.appendChild(aviso); // Insere elemento na página.

    if (pedido.status === "Cancelado") { // Verifica condição antes de executar.
      cartao.appendChild(criarElemento("p", "customer-order-cancelled", "Este pedido não seguirá para as próximas etapas.")); // Insere elemento na página.
    } else { // Executa condição alternativa.
      cartao.appendChild(desenharEtapas(pedido.status)); // Insere elemento na página.
    } // Encerra estrutura de código.

    const resumo = criarElemento("div", "customer-order-summary"); // Inicializa variável resumo.
    const itens = Array.isArray(pedido.itens) ? pedido.itens : []; // Inicializa variável itens.
    const descricao = itens.map((item) => `${item.quantidade}x ${item.produto || item.nome || "Item"}`).join(" · "); // Inicializa variável descricao.
    resumo.appendChild(criarElemento("span", "customer-order-items", descricao || "Itens do pedido")); // Insere elemento na página.
    resumo.appendChild(criarElemento("strong", "customer-order-total", moeda(pedido.total))); // Insere elemento na página.
    cartao.appendChild(resumo); // Insere elemento na página.
    return cartao; // Retorna resultado da operação.
  } // Encerra estrutura de código.

  let carregando = false; // Inicializa variável carregando.
  async function atualizarPedidos() { // Define função atualizarPedidos.
    if (carregando) return; // Verifica condição antes de executar.
    carregando = true; // Atribui valor à variável.
    try { // Inicia operação protegida.
      const resposta = await pixelFetch("/api/pedidos/meus"); // Envia requisição HTTP.
      if (!resposta.ok) { // Verifica condição antes de executar.
        if (resposta.status === 401) { // Verifica condição antes de executar.
          container.replaceChildren(criarElemento("p", "order-tracking-empty", "Entre na sua mesa para acompanhar seus pedidos.")); // Substitui conteúdo do elemento.
          return; // Retorna resultado da operação.
        } // Encerra estrutura de código.
        throw new Error(`Falha ao consultar pedidos (${resposta.status}).`); // Interrompe operação com erro.
      } // Encerra estrutura de código.

      const pedidos = await resposta.json(); // Processa dados em JSON.
      container.replaceChildren(); // Substitui conteúdo do elemento.
      if (!Array.isArray(pedidos) || pedidos.length === 0) { // Verifica condição antes de executar.
        container.appendChild(criarElemento("p", "order-tracking-empty", "Você ainda não enviou pedidos nesta sessão. Quando fizer um pedido, o acompanhamento aparecerá aqui.")); // Insere elemento na página.
      } else { // Executa condição alternativa.
        pedidos.slice(0, 5).forEach((pedido) => container.appendChild(desenharPedido(pedido))); // Insere elemento na página.
      } // Encerra estrutura de código.
      if (atualizadoEm) { // Verifica condição antes de executar.
        atualizadoEm.textContent = `Atualizado às ${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })} · atualização automática ativa`; // Atualiza texto exibido.
      } // Encerra estrutura de código.
    } catch (erro) { // Trata falha da operação.
      console.warn("Não foi possível atualizar o acompanhamento dos pedidos:", erro); // Registra mensagem no terminal.
      if (!container.childElementCount) { // Verifica condição antes de executar.
        container.appendChild(criarElemento("p", "order-tracking-empty", "Não foi possível carregar seus pedidos agora. Vamos tentar novamente automaticamente.")); // Insere elemento na página.
      } // Encerra estrutura de código.
    } finally { // Executa limpeza da operação.
      carregando = false; // Atribui valor à variável.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.

  atualizarPedidos(); // Completa instrução do bloco.
  window.setInterval(() => { // Define função de retorno.
    if (!document.hidden) atualizarPedidos(); // Verifica condição antes de executar.
  }, 5000); // Completa instrução do bloco.
  document.addEventListener("visibilitychange", () => { // Registra manipulador de evento.
    if (!document.hidden) atualizarPedidos(); // Verifica condição antes de executar.
  }); // Encerra estrutura de código.
}); // Encerra estrutura de código.
