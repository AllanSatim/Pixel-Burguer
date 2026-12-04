"use strict"; // Ativa modo estrito.

const { test } = require("node:test"); // Importa módulo node:test.
const assert = require("node:assert/strict"); // Importa módulo node:assert/strict.
const fs = require("node:fs"); // Importa módulo node:fs.
const path = require("node:path"); // Importa módulo node:path.
const vm = require("node:vm"); // Importa módulo node:vm.

test("Pix só cria o pedido depois da confirmação simulada", async () => { // Declara cenário de teste.
  const itensSalvos = new Map([ // Inicializa variável itensSalvos.
    [ // Completa instrução do bloco.
      "pixelBurguer_pedido", // Define valor textual.
      JSON.stringify([ // Converte objeto em JSON.
        { produto_id: 1, nome: "Burger", preco: 25, quantidade: 1 }, // Completa instrução do bloco.
      ]), // Encerra estrutura de código.
    ], // Encerra estrutura de código.
  ]); // Encerra estrutura de código.
  const requisicoes = []; // Inicializa variável requisicoes.
  const pagamentos = []; // Inicializa variável pagamentos.
  const payloads = []; // Inicializa variável payloads.
  const criarElemento = (valores = {}) => ({ // Inicializa variável criarElemento.
    value: "", // Define propriedade value.
    textContent: "", // Define propriedade textContent.
    hidden: false, // Define propriedade hidden.
    disabled: false, // Define propriedade disabled.
    required: false, // Define propriedade required.
    dataset: {}, // Define propriedade dataset.
    listeners: {}, // Define propriedade listeners.
    classList: { // Define propriedade classList.
      toggle() {}, // Completa instrução do bloco.
      add() {}, // Completa instrução do bloco.
      remove() {}, // Completa instrução do bloco.
    }, // Encerra estrutura de código.
    addEventListener(tipo, callback) { // Completa instrução do bloco.
      this.listeners[tipo] = callback; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    showModal() { // Completa instrução do bloco.
      this.open = true; // Atribui valor à variável.
      this.showCount = (this.showCount || 0) + 1; // Continua avaliação da expressão.
    }, // Encerra estrutura de código.
    close() { // Completa instrução do bloco.
      this.open = false; // Atribui valor à variável.
      this.listeners.close?.(); // Completa instrução do bloco.
    }, // Encerra estrutura de código.
    focus() {}, // Completa instrução do bloco.
    ...valores, // Encadeia método da expressão.
  }); // Encerra estrutura de código.
  const dialog = criarElemento({ dataset: {} }); // Inicializa variável dialog.
  const formaPagamento = criarElemento({ value: "pix" }); // Inicializa variável formaPagamento.
  const escolhaTroco = criarElemento({ value: "yes" }); // Inicializa variável escolhaTroco.
  const valorTroco = criarElemento({ value: "50" }); // Inicializa variável valorTroco.
  const pixDetails = criarElemento({ // Inicializa variável pixDetails.
    dataset: { pixKey: "pix@example.test", pixQr: "/images/pix-demo.png" }, // Define propriedade dataset.
    hidden: true, // Define propriedade hidden.
  }); // Encerra estrutura de código.
  const elementos = new Map([ // Inicializa variável elementos.
    ["#cash-change-options", criarElemento()], // Completa instrução do bloco.
    ["#cash-change-amount-group", criarElemento()], // Completa instrução do bloco.
    ["#client-name", criarElemento({ value: "Cliente" })], // Completa instrução do bloco.
    ["#table-number", criarElemento({ value: "Mesa 1" })], // Completa instrução do bloco.
    ['input[name="payment-method"]:checked', formaPagamento], // Atribui valor à variável.
    ['input[name="needs-change"]:checked', escolhaTroco], // Atribui valor à variável.
    ["#cash-change-amount", valorTroco], // Completa instrução do bloco.
    ["#order-notes", criarElemento({ value: "Sem cebola" })], // Completa instrução do bloco.
    ["form.checkout-grid button[type=submit]", criarElemento()], // Atribui valor à variável.
    ["#order-success-dialog", dialog], // Completa instrução do bloco.
    ["#order-success-title", criarElemento()], // Completa instrução do bloco.
    ["#order-success-message", criarElemento()], // Completa instrução do bloco.
    ["#order-success-icon i", criarElemento()], // Completa instrução do bloco.
    ["#pix-payment-details", pixDetails], // Completa instrução do bloco.
    ["#pix-confirm-total", criarElemento()], // Completa instrução do bloco.
    ["#pix-confirm-key", criarElemento()], // Completa instrução do bloco.
    ["#pix-confirm-qr", criarElemento()], // Completa instrução do bloco.
    ["#pix-payment-confirm", criarElemento({ hidden: true })], // Completa instrução do bloco.
    ["#order-success-close", criarElemento()], // Completa instrução do bloco.
    ["#order-tracking-link", criarElemento({ hidden: true })], // Completa instrução do bloco.
  ]); // Encerra estrutura de código.
  const document = { // Inicializa variável document.
    addEventListener() {}, // Completa instrução do bloco.
    getElementById: (id) => elementos.get(`#${id}`) || null, // Define propriedade getElementById.
    querySelector: (seletor) => elementos.get(seletor) || null, // Define propriedade querySelector.
    querySelectorAll: () => [], // Define propriedade querySelectorAll.
  }; // Encerra estrutura de código.
  const contexto = { // Inicializa variável contexto.
    document, // Completa instrução do bloco.
    localStorage: { // Acessa armazenamento do navegador.
      getItem: (chave) => itensSalvos.get(chave) || null, // Define propriedade getItem.
      removeItem: (chave) => itensSalvos.delete(chave), // Define propriedade removeItem.
    }, // Encerra estrutura de código.
    pixelFetch: async (url, options) => { // Define propriedade pixelFetch.
      requisicoes.push(url); // Completa instrução do bloco.
      if (url === "/api/cardapio") { // Verifica condição antes de executar.
        return { // Retorna resultado da operação.
          ok: true, // Define propriedade ok.
          json: async () => [{ id: 1, nome: "Burger", disponivel: true }], // Define propriedade json.
        }; // Encerra estrutura de código.
      } // Encerra estrutura de código.
      pagamentos.push(url); // Completa instrução do bloco.
      payloads.push(JSON.parse(options.body)); // Interpreta conteúdo em JSON.
      return { // Retorna resultado da operação.
        ok: true, // Define propriedade ok.
        json: async () => ({ id: 42, total: 25, pagamento: "pix" }), // Define propriedade json.
      }; // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    formatarMoeda: (valor) => `R$ ${valor.toFixed(2)}`, // Define propriedade formatarMoeda.
    alert: (mensagem) => assert.fail(mensagem), // Confere resultado do teste.
    console: { error() {}, log() {} }, // Define propriedade console.
    window: { location: {} }, // Define propriedade window.
    URLSearchParams, // Completa instrução do bloco.
  }; // Encerra estrutura de código.
  const script = fs.readFileSync( // Inicializa variável script.
    path.join(__dirname, "..", "public", "js", "pedido.js"), // Completa instrução do bloco.
    "utf8", // Define valor textual.
  ); // Encerra estrutura de código.
  vm.runInNewContext(script, contexto); // Completa instrução do bloco.

  assert.equal( // Confere resultado do teste.
    contexto // Completa instrução do bloco.
      .montarObservacoesPedido("Sem cebola", "cash", true, 50) // Encadeia método da expressão.
      .replace(/\u00a0/g, " "), // Encadeia método da expressão.
    "Troco para: R$ 50,00 | Sem cebola", // Define valor textual.
  ); // Encerra estrutura de código.
  assert.equal( // Confere resultado do teste.
    contexto.montarObservacoesPedido("", "cash", false, null), // Completa instrução do bloco.
    "Não precisa de troco", // Define valor textual.
  ); // Encerra estrutura de código.

  await contexto.finalizarPedido(); // Aguarda conclusão da operação.
  assert.deepEqual(requisicoes, ["/api/cardapio"]); // Confere resultado do teste.
  assert.equal(itensSalvos.has("pixelBurguer_pedido"), true); // Confere resultado do teste.
  assert.equal(dialog.open, true); // Confere resultado do teste.
  assert.equal(elementos.get("#pix-payment-confirm").hidden, false); // Confere resultado do teste.
  assert.equal(elementos.get("#order-success-title").textContent, "Pagamento via Pix"); // Confere resultado do teste.

  await contexto.confirmarPagamentoPix(); // Aguarda conclusão da operação.
  assert.deepEqual(pagamentos, ["/api/pedidos"]); // Confere resultado do teste.
  assert.equal(itensSalvos.has("pixelBurguer_pedido"), false); // Confere resultado do teste.
  assert.equal(elementos.get("#order-success-title").textContent, "Pedido concluído!"); // Confere resultado do teste.
  assert.equal(elementos.get("#order-tracking-link").hidden, false); // Confere resultado do teste.

  itensSalvos.set( // Completa instrução do bloco.
    "pixelBurguer_pedido", // Define valor textual.
    JSON.stringify([{ produto_id: 1, nome: "Burger", preco: 25, quantidade: 1 }]), // Converte objeto em JSON.
  ); // Encerra estrutura de código.
  formaPagamento.value = "cash"; // Atualiza valor do campo.
  valorTroco.value = "50"; // Atualiza valor do campo.
  await contexto.finalizarPedido(); // Aguarda conclusão da operação.
  assert.equal( // Confere resultado do teste.
    payloads[1].observacoes.replace(/\u00a0/g, " "), // Completa instrução do bloco.
    "Troco para: R$ 50,00 | Sem cebola", // Define valor textual.
  ); // Encerra estrutura de código.
}); // Encerra estrutura de código.
