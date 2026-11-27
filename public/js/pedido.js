// Seleciona elementos HTML.
const paymentMethodInputs = document.querySelectorAll(
  // Define conteúdo textual.
  'input[name="payment-method"]',
  // Finaliza estrutura atual.
);
// Seleciona elemento HTML.
const cashChangeOptions = document.querySelector("#cash-change-options");
// Seleciona elementos HTML.
const cashChangeChoiceInputs = document.querySelectorAll(
  // Define conteúdo textual.
  'input[name="needs-change"]',
  // Finaliza estrutura atual.
);
// Seleciona elemento HTML.
const cashChangeAmountGroup = document.querySelector(
  // Define conteúdo textual.
  "#cash-change-amount-group",
  // Finaliza estrutura atual.
);
// Seleciona elemento HTML.
const cashChangeAmountInput = document.querySelector("#cash-change-amount");
// Define função executável.
function updateCashChangeVisibility() {
  // Percorre coleção existente.
  paymentMethodInputs.forEach((input) => {
    // Declara variável local.
    const cartaoPagamento = input.closest(".payment-method-card");
    // Verifica condição lógica.
    if (cartaoPagamento) {
      // Atualiza classes visuais.
      cartaoPagamento.classList.toggle("active", input.checked);
      // Encerra bloco atual.
    }
    // Finaliza estrutura atual.
  });

  // Seleciona elemento HTML.
  const selectedPaymentMethod = document.querySelector(
    // Define conteúdo textual.
    'input[name="payment-method"]:checked',
    // Finaliza estrutura atual.
  );
  // Declara variável local.
  const cashSelected =
    // Consulta valor informado.
    selectedPaymentMethod && selectedPaymentMethod.value === "cash";
  // Controla visibilidade visual.
  cashChangeOptions.hidden = !cashSelected;
  // Verifica condição lógica.
  if (!cashSelected) {
    // Percorre coleção existente.
    cashChangeChoiceInputs.forEach((input) => {
      // Consulta valor informado.
      input.checked = false;
      // Atualiza valor existente.
      input.required = false;
      // Finaliza estrutura atual.
    });
    // Controla visibilidade visual.
    cashChangeAmountGroup.hidden = true;
    // Atualiza valor existente.
    cashChangeAmountInput.required = false;
    // Consulta valor informado.
    cashChangeAmountInput.value = "";
    // Retorna resultado calculado.
    return;
    // Encerra bloco atual.
  }
  // Percorre coleção existente.
  cashChangeChoiceInputs.forEach((input) => {
    // Atualiza valor existente.
    input.required = true;
    // Finaliza estrutura atual.
  });
  // Seleciona elemento HTML.
  const changeNeeded = document.querySelector(
    // Define conteúdo textual.
    'input[name="needs-change"]:checked',
    // Finaliza estrutura atual.
  );
  // Consulta valor informado.
  const showAmount = changeNeeded && changeNeeded.value === "yes";
  // Controla visibilidade visual.
  cashChangeAmountGroup.hidden = !showAmount;
  // Atualiza valor existente.
  cashChangeAmountInput.required = Boolean(showAmount);
  // Verifica condição lógica.
  if (!showAmount) {
    // Consulta valor informado.
    cashChangeAmountInput.value = "";
    // Encerra bloco atual.
  }
  // Encerra bloco atual.
}
// Percorre coleção existente.
paymentMethodInputs.forEach((input) => {
  // Registra evento interativo.
  input.addEventListener("change", updateCashChangeVisibility);
  // Finaliza estrutura atual.
});
// Percorre coleção existente.
cashChangeChoiceInputs.forEach((input) => {
  // Registra evento interativo.
  input.addEventListener("change", updateCashChangeVisibility);
  // Finaliza estrutura atual.
});
// Executa instrução definida.
updateCashChangeVisibility();
// Declara variável local.
const CHAVE_PEDIDO = "pixelBurguer_pedido";
// Recupera dados solicitados.
function carregarPedido() {
  // Recupera informação local.
  const pedidoSalvo = localStorage.getItem(CHAVE_PEDIDO);
  // Verifica condição lógica.
  if (!pedidoSalvo) {
    // Retorna resultado calculado.
    return [];
    // Encerra bloco atual.
  }
  // Inicia execução protegida.
  try {
    // Retorna resultado calculado.
    return JSON.parse(pedidoSalvo);
    // Trata falha encontrada.
  } catch (erro) {
    // Registra falha técnica.
    console.error("Erro ao carregar o pedido:", erro);
    // Retorna resultado calculado.
    return [];
    // Encerra bloco atual.
  }
  // Encerra bloco atual.
}
// Calcula valor necessário.
function calcularTotalPedido() {
  // Declara variável local.
  const produtos = carregarPedido();
  // Retorna resultado calculado.
  return produtos.reduce((total, produto) => {
    // Declara variável local.
    const preco = Number(produto.preco) || 0;
    // Declara variável local.
    const quantidade = Number(produto.quantidade) || 0;
    // Retorna resultado calculado.
    return total + preco * quantidade;
    // Encerra bloco atual.
  }, 0);
  // Encerra bloco atual.
}
// Formata dados apresentados.
function formatarMoeda(valor) {
  // Retorna resultado calculado.
  return valor.toLocaleString("pt-BR", {
    // Define propriedade interna.
    style: "currency",
    // Define propriedade interna.
    currency: "BRL",
    // Finaliza estrutura atual.
  });
  // Encerra bloco atual.
}
// Atualiza informações existentes.
function atualizarResumoPedido() {
  // Declara variável local.
  const total = calcularTotalPedido();
  // Seleciona elemento HTML.
  const elementoTotal = document.querySelector(".summary-total-val");
  // Verifica condição lógica.
  if (elementoTotal) {
    // Atualiza texto exibido.
    elementoTotal.textContent = formatarMoeda(total);
    // Encerra bloco atual.
  }
  // Encerra bloco atual.
}
function exibirConfirmacaoPix(dados) {
  const dialog = document.getElementById("pix-dialog");
  document.getElementById("pix-order-id").textContent =
    `Pedido #${dados.id} enviado para a cozinha • Forma: Pix`;
  document.getElementById("pix-confirm-total").textContent = formatarMoeda(
    dados.total,
  );
  document.getElementById("pix-confirm-key").textContent = dados.pix.chave;
  document.getElementById("pix-confirm-qr").src = dados.pix.qrCode;
  dialog.showModal();
}
document.addEventListener("click", async (evento) => {
  const botao = evento.target.closest("[data-pix-copy]");
  if (!botao) return;
  const chave = document.getElementById(botao.dataset.pixCopy).textContent;
  const status = botao.parentElement.querySelector(".pix-copy-status");
  try {
    await navigator.clipboard.writeText(chave);
    status.textContent = "Chave Pix copiada.";
  } catch (_) {
    status.textContent =
      "Não foi possível copiar automaticamente. Selecione e copie a chave.";
  }
});
document
  .getElementById("pix-close")
  ?.addEventListener("click", () =>
    document.getElementById("pix-dialog").close(),
  );
let enviandoPedido = false;
// Define função executável.
async function finalizarPedido() {
  if (enviandoPedido) return;
  // Declara variável local.
  const produtos = carregarPedido();
  // Percorre valores repetidos.
  for (const produto of produtos) {
    // Declara variável local.
    const preco = Number(produto.preco);
    // Declara variável local.
    const quantidade = Number(produto.quantidade);
    // Verifica condição lógica.
    if (
      // Executa instrução definida.
      !produto.nome ||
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
      alert(
        // Define conteúdo textual.
        "Existe um produto inválido no carrinho. Verifique os itens antes de continuar.",
        // Finaliza estrutura atual.
      );
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }
  // Verifica condição lógica.
  if (!Array.isArray(produtos) || produtos.length === 0) {
    // Executa instrução definida.
    alert("Seu carrinho está vazio!");
    // Retorna resultado calculado.
    return;
    // Encerra bloco atual.
  }
  // Seleciona elemento HTML.
  const nomeCliente = document.querySelector("#client-name");
  // Seleciona elemento HTML.
  const numeroMesa = document.querySelector("#table-number");
  // Seleciona elemento HTML.
  const formaPagamento = document.querySelector(
    // Define conteúdo textual.
    'input[name="payment-method"]:checked',
    // Finaliza estrutura atual.
  );
  // Exibe mensagem diagnóstica.
  console.log("Forma de pagamento encontrada:", formaPagamento);
  // Verifica condição lógica.
  if (!nomeCliente || !nomeCliente.value.trim()) {
    // Executa instrução definida.
    alert("Informe o nome do cliente.");
    // Executa instrução definida.
    nomeCliente?.focus();
    // Retorna resultado calculado.
    return;
    // Encerra bloco atual.
  }
  // Verifica condição lógica.
  if (!numeroMesa || !numeroMesa.value.trim()) {
    // Executa instrução definida.
    alert("Informe o número da mesa.");
    // Executa instrução definida.
    numeroMesa?.focus();
    // Retorna resultado calculado.
    return;
    // Encerra bloco atual.
  }
  // Verifica condição lógica.
  if (!formaPagamento) {
    // Executa instrução definida.
    alert("Selecione uma forma de pagamento.");
    // Retorna resultado calculado.
    return;
    // Encerra bloco atual.
  }
  // Declara variável local.
  let precisaTroco = false;
  // Declara variável local.
  let valorParaTroco = null;
  // Verifica condição lógica.
  if (formaPagamento.value === "cash") {
    // Seleciona elemento HTML.
    const escolhaTroco = document.querySelector(
      // Define conteúdo textual.
      'input[name="needs-change"]:checked',
      // Finaliza estrutura atual.
    );
    // Verifica condição lógica.
    if (!escolhaTroco) {
      // Executa instrução definida.
      alert("Informe se precisa de troco.");
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }
    // Consulta valor informado.
    precisaTroco = escolhaTroco.value === "yes";
    // Verifica condição lógica.
    if (precisaTroco) {
      // Seleciona elemento HTML.
      const campoTroco = document.querySelector("#cash-change-amount");
      // Consulta valor informado.
      valorParaTroco = Number(campoTroco?.value);
      // Verifica condição lógica.
      if (
        // Executa instrução definida.
        !campoTroco ||
        // Consulta valor informado.
        campoTroco.value.trim() === "" ||
        // Executa instrução definida.
        !Number.isFinite(valorParaTroco) ||
        // Executa instrução definida.
        valorParaTroco < calcularTotalPedido()
        // Encerra bloco atual.
      ) {
        // Executa instrução definida.
        alert(
          // Define conteúdo textual.
          "Informe um valor para troco igual ou superior ao total do pedido.",
          // Finaliza estrutura atual.
        );
        // Executa instrução definida.
        campoTroco?.focus();
        // Retorna resultado calculado.
        return;
        // Encerra bloco atual.
      }
      // Encerra bloco atual.
    }
    // Encerra bloco atual.
  }
  enviandoPedido = true;
  const botaoFinalizar = document.querySelector(
    "form.checkout-grid button[type=submit]",
  );
  if (botaoFinalizar) botaoFinalizar.disabled = true;
  // Inicia execução protegida.
  try {
    // Envia requisição HTTP.
    const catalogoResposta = await fetch("/api/cardapio");
    // Verifica condição lógica.
    if (!catalogoResposta.ok)
      throw new Error("Não foi possível carregar o catálogo.");
    // Converte dados JSON.
    const catalogo = await catalogoResposta.json();
    // Transforma elementos listados.
    const itens = produtos.map((item) => {
      // Localiza elemento desejado.
      const cadastrado =
        catalogo.find((p) => p.id === Number(item.produto_id)) ||
        // Localiza elemento desejado.
        catalogo.find((p) => p.nome === item.nome);
      // Verifica condição lógica.
      if (!cadastrado || !cadastrado.disponivel)
        throw new Error(`Produto indisponível: ${item.nome}`);
      // Retorna resultado calculado.
      return { produto_id: cadastrado.id, quantidade: Number(item.quantidade) };
      // Finaliza estrutura atual.
    });
    // Envia requisição HTTP.
    const resposta = await fetch("/api/pedidos", {
      // Define propriedade interna.
      method: "POST",
      // Define propriedade interna.
      headers: { "Content-Type": "application/json" },
      // Converte dados JSON.
      body: JSON.stringify({
        // Executa instrução definida.
        itens,
        // Consulta valor informado.
        pagamento: formaPagamento.value,
        // Seleciona elemento HTML.
        observacoes: document.querySelector("#order-notes")?.value || "",
        // Finaliza estrutura atual.
      }),
      // Finaliza estrutura atual.
    });
    // Converte dados JSON.
    const dados = await resposta.json();
    // Verifica condição lógica.
    if (resposta.status === 401) {
      // Executa instrução definida.
      alert(
        "Entre na sua mesa antes de finalizar o pedido. O carrinho ficará salvo.",
      );
      // Executa instrução definida.
      window.location.href = "/login";
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }
    // Verifica condição lógica.
    if (!resposta.ok) throw new Error(dados.erro || "Falha ao enviar pedido.");
    // Remove informação salva.
    localStorage.removeItem("pixelBurguer_pedido");
    // Executa instrução definida.
    if (dados.pagamento === "pix" && dados.pix?.chave && dados.pix?.qrCode)
      exibirConfirmacaoPix(dados);
    else
      alert(
        `Pedido #${dados.id} enviado para a cozinha! Total: ${formatarMoeda(dados.total)}. Acompanhe em Meu Perfil.`,
      );
    // Executa instrução definida.
    renderizarCarrinhoPixel();
    // Executa instrução definida.
    atualizarResumoPedido();
    // Trata falha encontrada.
  } catch (erro) {
    // Registra falha técnica.
    console.error("Erro ao enviar pedido:", erro);
    // Executa instrução definida.
    alert(
      erro.message ||
        "Não foi possível enviar o pedido. Seu carrinho foi preservado.",
    );
  } finally {
    enviandoPedido = false;
    if (botaoFinalizar) botaoFinalizar.disabled = false;
  }
  // Encerra bloco atual.
}
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", () => {
  // Executa instrução definida.
  atualizarResumoPedido();
  // Executa instrução definida.
  renderizarCarrinhoPixel();
  // Executa instrução definida.
  updateCashChangeVisibility();
  // Seleciona elemento HTML.
  const formulario = document.querySelector("form.checkout-grid");
  // Verifica condição lógica.
  if (formulario) {
    // Registra evento interativo.
    formulario.addEventListener("submit", (evento) => {
      // Executa instrução definida.
      evento.preventDefault();
      // Executa instrução definida.
      finalizarPedido();
      // Finaliza estrutura atual.
    });
    // Trata alternativa lógica.
  } else {
    // Registra falha técnica.
    console.error("Formulário do pedido não encontrado.");
    // Encerra bloco atual.
  }
  // Finaliza estrutura atual.
});
// Exibe interface atualizada.
function renderizarCarrinhoPixel() {
  // Declara variável local.
  const chave = "pixelBurguer_pedido";
  // Seleciona elemento HTML.
  const container = document.querySelector("#cart-items-container");
  // Seleciona elemento HTML.
  const carrinhoVazio = document.querySelector(".empty-cart-box");
  // Seleciona elemento HTML.
  const tituloItens = document.querySelector(
    // Define conteúdo textual.
    '[aria-label="Itens do Pedido"] .checkout-card-title',
    // Finaliza estrutura atual.
  );
  // Verifica condição lógica.
  if (!container) {
    // Registra falha técnica.
    console.error("Não foi encontrado o espaço do carrinho.");
    // Retorna resultado calculado.
    return;
    // Encerra bloco atual.
  }
  // Declara variável local.
  let produtos = [];
  // Inicia execução protegida.
  try {
    // Interpreta dados JSON.
    produtos = JSON.parse(localStorage.getItem(chave)) || [];
    // Trata falha encontrada.
  } catch (erro) {
    // Registra falha técnica.
    console.error("Erro ao ler os produtos:", erro);
    // Encerra bloco atual.
  }
  // Verifica condição lógica.
  if (!Array.isArray(produtos)) {
    // Atualiza valor existente.
    produtos = [];
    // Encerra bloco atual.
  }
  // Atualiza conteúdo HTML.
  container.innerHTML = "";
  // Acumula valores processados.
  const quantidadeTotal = produtos.reduce((total, produto) => {
    // Retorna resultado calculado.
    return total + (Number(produto.quantidade) || 0);
    // Encerra bloco atual.
  }, 0);
  // Acumula valores processados.
  const totalPedido = produtos.reduce((total, produto) => {
    // Retorna resultado calculado.
    return (
      // Executa instrução definida.
      total + (Number(produto.preco) || 0) * (Number(produto.quantidade) || 0)
      // Finaliza estrutura atual.
    );
    // Encerra bloco atual.
  }, 0);
  // Verifica condição lógica.
  if (tituloItens) {
    // Atualiza texto exibido.
    tituloItens.textContent = `Itens da Comanda (${quantidadeTotal} itens)`;
    // Encerra bloco atual.
  }
  // Verifica condição lógica.
  if (carrinhoVazio) {
    // Controla visibilidade visual.
    carrinhoVazio.hidden = produtos.length > 0;
    // Encerra bloco atual.
  }
  // Controla visibilidade visual.
  container.hidden = produtos.length === 0;
  // Percorre coleção existente.
  produtos.forEach((produto, indice) => {
    // Declara variável local.
    const quantidade = Number(produto.quantidade) || 0;
    // Declara variável local.
    const preco = Number(produto.preco) || 0;
    // Declara variável local.
    const item = document.createElement("div");
    // Atualiza valor existente.
    item.className = "cart-item";
    // Declara variável local.
    const informacoes = document.createElement("div");
    // Atualiza valor existente.
    informacoes.className = "cart-item-info";
    // Declara variável local.
    const nome = document.createElement("strong");
    // Atualiza valor existente.
    nome.className = "cart-item-name";
    // Atualiza texto exibido.
    nome.textContent = produto.nome || "Produto";
    // Declara variável local.
    const detalhes = document.createElement("p");
    // Atualiza valor existente.
    detalhes.className = "cart-item-details";
    // Atualiza texto exibido.
    detalhes.textContent = `${quantidade} x ${formatarMoeda(preco)}`;
    // Executa instrução definida.
    informacoes.append(nome, detalhes);
    // Declara variável local.
    const controlesQuantidade = document.createElement("div");
    // Atualiza valor existente.
    controlesQuantidade.className = "cart-item-controls";
    // Declara variável local.
    const botaoMenos = document.createElement("button");
    // Atualiza valor existente.
    botaoMenos.type = "button";
    // Atualiza texto exibido.
    botaoMenos.textContent = "\u2212";
    // Atualiza valor existente.
    botaoMenos.className = "cart-item-quantity-btn";
    // Declara variável local.
    const quantidadeElemento = document.createElement("span");
    // Atualiza valor existente.
    quantidadeElemento.className = "cart-item-quantity";
    // Atualiza texto exibido.
    quantidadeElemento.textContent = quantidade;
    // Declara variável local.
    const botaoMais = document.createElement("button");
    // Atualiza valor existente.
    botaoMais.type = "button";
    // Atualiza texto exibido.
    botaoMais.textContent = "+";
    // Atualiza valor existente.
    botaoMais.className = "cart-item-quantity-btn";
    // Registra evento interativo.
    botaoMenos.addEventListener("click", () => {
      // Interpreta dados JSON.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || [];
      // Verifica condição lógica.
      if (carrinhoAtual[indice].quantidade > 1) {
        // Executa instrução definida.
        carrinhoAtual[indice].quantidade--;
        // Trata alternativa lógica.
      } else {
        // Remove elemento listado.
        carrinhoAtual.splice(indice, 1);
        // Encerra bloco atual.
      }
      // Converte dados JSON.
      localStorage.setItem(chave, JSON.stringify(carrinhoAtual));
      // Executa instrução definida.
      renderizarCarrinhoPixel();
      // Finaliza estrutura atual.
    });
    // Registra evento interativo.
    botaoMais.addEventListener("click", () => {
      // Interpreta dados JSON.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || [];
      // Executa instrução definida.
      carrinhoAtual[indice].quantidade++;
      // Converte dados JSON.
      localStorage.setItem(chave, JSON.stringify(carrinhoAtual));
      // Executa instrução definida.
      renderizarCarrinhoPixel();
      // Finaliza estrutura atual.
    });
    // Executa instrução definida.
    controlesQuantidade.append(botaoMenos, quantidadeElemento, botaoMais);
    // Declara variável local.
    const subtotal = document.createElement("strong");
    // Atualiza valor existente.
    subtotal.className = "cart-item-subtotal";
    // Atualiza texto exibido.
    subtotal.textContent = formatarMoeda(preco * quantidade);
    // Declara variável local.
    const botaoRemover = document.createElement("button");
    // Atualiza valor existente.
    botaoRemover.type = "button";
    // Atualiza texto exibido.
    botaoRemover.textContent = "Remover";
    // Atualiza valor existente.
    botaoRemover.className = "btn btn-secondary btn-sm";
    // Executa instrução definida.
    botaoRemover.setAttribute(
      // Define conteúdo textual.
      "aria-label",
      // Define conteúdo textual.
      `Remover ${produto.nome || "produto"}`,
      // Finaliza estrutura atual.
    );
    // Registra evento interativo.
    botaoRemover.addEventListener("click", () => {
      // Interpreta dados JSON.
      const carrinhoAtual = JSON.parse(localStorage.getItem(chave)) || [];
      // Remove elemento listado.
      carrinhoAtual.splice(indice, 1);
      // Converte dados JSON.
      localStorage.setItem(chave, JSON.stringify(carrinhoAtual));
      // Executa instrução definida.
      renderizarCarrinhoPixel();
      // Finaliza estrutura atual.
    });
    // Executa instrução definida.
    item.append(informacoes, controlesQuantidade, subtotal, botaoRemover);
    // Executa instrução definida.
    container.appendChild(item);
    // Finaliza estrutura atual.
  });
  // Seleciona elementos HTML.
  const linhasResumo = document.querySelectorAll(".summary-rows .summary-row");
  // Verifica condição lógica.
  if (linhasResumo.length >= 2) {
    // Atualiza texto exibido.
    linhasResumo[0].lastElementChild.textContent = `${quantidadeTotal} produtos`;
    // Atualiza texto exibido.
    linhasResumo[1].lastElementChild.textContent = formatarMoeda(totalPedido);
    // Encerra bloco atual.
  }
  // Seleciona elemento HTML.
  const elementoTotal = document.querySelector(".summary-total-val");
  // Verifica condição lógica.
  if (elementoTotal) {
    // Atualiza texto exibido.
    elementoTotal.textContent = formatarMoeda(totalPedido);
    // Encerra bloco atual.
  }
  // Seleciona elementos HTML.
  document.querySelectorAll(".badge-count").forEach((badge) => {
    // Atualiza texto exibido.
    badge.textContent = quantidadeTotal;
    // Finaliza estrutura atual.
  });
  // Encerra bloco atual.
}
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", () => {
  // Executa instrução definida.
  renderizarCarrinhoPixel();
  // Seleciona elementos HTML.
  document.querySelectorAll('input[name="payment-method"]').forEach((input) => {
    // Consulta valor informado.
    input.checked = false;
    // Executa instrução definida.
    input.removeAttribute("checked");
    // Finaliza estrutura atual.
  });
  // Seleciona elementos HTML.
  document.querySelectorAll('input[name="needs-change"]').forEach((input) => {
    // Consulta valor informado.
    input.checked = false;
    // Executa instrução definida.
    input.removeAttribute("checked");
    // Finaliza estrutura atual.
  });
  // Executa instrução definida.
  updateCashChangeVisibility();
  // Finaliza estrutura atual.
});
