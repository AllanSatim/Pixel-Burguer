"use strict"; // Ativa modo estrito.

const { test } = require("node:test"); // Importa módulo node:test.
const assert = require("node:assert/strict"); // Importa módulo node:assert/strict.
const fs = require("node:fs"); // Importa módulo node:fs.
const path = require("node:path"); // Importa módulo node:path.
const vm = require("node:vm"); // Importa módulo node:vm.

test("aviso de item no carrinho desaparece após dois segundos", () => { // Declara cenário de teste.
  const timers = []; // Inicializa variável timers.
  const elementos = new Map(); // Inicializa variável elementos.
  const criarElemento = () => ({ // Inicializa variável criarElemento.
    children: [], // Define propriedade children.
    classList: { // Define propriedade classList.
      nomes: new Set(), // Define propriedade nomes.
      add(nome) { // Completa instrução do bloco.
        this.nomes.add(nome); // Completa instrução do bloco.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    setAttribute(nome, valor) { // Completa instrução do bloco.
      this[nome] = valor; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    appendChild(elemento) { // Completa instrução do bloco.
      this.children.push(elemento); // Completa instrução do bloco.
      elemento.parentNode = this; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    remove() { // Completa instrução do bloco.
      this.removido = true; // Atribui valor à variável.
      if (this.parentNode) { // Verifica condição antes de executar.
        this.parentNode.children = this.parentNode.children.filter( // Filtra itens da coleção.
          (elemento) => elemento !== this, // Define função de retorno.
        ); // Encerra estrutura de código.
      } // Encerra estrutura de código.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.
  const documento = { // Inicializa variável documento.
    addEventListener() {}, // Completa instrução do bloco.
    getElementById: (id) => elementos.get(id), // Define propriedade getElementById.
    querySelector: () => null, // Define propriedade querySelector.
    createElement: criarElemento, // Define propriedade createElement.
    body: { // Define propriedade body.
      appendChild(elemento) { // Completa instrução do bloco.
        elementos.set(elemento.id, elemento); // Completa instrução do bloco.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const contexto = { // Inicializa variável contexto.
    document: documento, // Define propriedade document.
    window: {}, // Define propriedade window.
    setTimeout(callback, delay) { // Completa instrução do bloco.
      timers.push({ callback, delay }); // Completa instrução do bloco.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const script = fs.readFileSync( // Inicializa variável script.
    path.join(__dirname, "..", "public", "js", "comum.js"), // Completa instrução do bloco.
    "utf8", // Define valor textual.
  ); // Encerra estrutura de código.
  vm.runInNewContext(script, contexto); // Completa instrução do bloco.
  contexto.window.mostrarAvisoCarrinho("1x Burger adicionado ao carrinho!"); // Completa instrução do bloco.

  const [aviso] = elementos.get("cart-notification-container").children; // Extrai valores da estrutura.
  assert.equal(aviso.textContent, "1x Burger adicionado ao carrinho!"); // Confere resultado do teste.
  assert.equal(aviso.role, "status"); // Confere resultado do teste.
  assert.equal(timers[0].delay, 2000); // Confere resultado do teste.
  timers[0].callback(); // Completa instrução do bloco.
  assert.equal(aviso.classList.nomes.has("is-leaving"), true); // Confere resultado do teste.
  timers[1].callback(); // Completa instrução do bloco.
  assert.equal(aviso.removido, true); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("botão do cabeçalho recarrega a página ao clicar", () => { // Declara cenário de teste.
  const listeners = {}; // Inicializa variável listeners.
  let recarregada = false; // Inicializa variável recarregada.
  const documento = { // Inicializa variável documento.
    addEventListener(tipo, callback) { // Completa instrução do bloco.
      listeners[tipo] = callback; // Atribui valor à variável.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const script = fs.readFileSync( // Inicializa variável script.
    path.join(__dirname, "..", "public", "js", "comum.js"), // Completa instrução do bloco.
    "utf8", // Define valor textual.
  ); // Encerra estrutura de código.
  vm.runInNewContext(script, { // Completa instrução do bloco.
    document: documento, // Define propriedade document.
    localStorage: { removeItem() {} }, // Acessa armazenamento do navegador.
    setTimeout() {}, // Completa instrução do bloco.
    window: { location: { reload: () => (recarregada = true) } }, // Define propriedade window.
  }); // Encerra estrutura de código.
  listeners.click({ // Completa instrução do bloco.
    target: { closest: (seletor) => (seletor === "#page-refresh-button" ? {} : null) }, // Define propriedade target.
  }); // Encerra estrutura de código.
  assert.equal(recarregada, true); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("resumo do cardápio reflete o carrinho e muda ao adicionar produto", async () => { // Declara cenário de teste.
  const eventos = {}; // Inicializa variável eventos.
  const produto = { id: 1, nome: "Burger", preco: 25, disponivel: true }; // Inicializa variável produto.
  const filtrosCategoria = ["#todos", "#hamburgueres", "#combos"].map( // Inicializa variável filtrosCategoria.
    (href, indice) => { // Define função de retorno.
      const classes = new Set(indice === 0 ? ["active"] : []); // Inicializa variável classes.
      return { // Retorna resultado da operação.
        href, // Completa instrução do bloco.
        classes, // Completa instrução do bloco.
        classList: { // Define propriedade classList.
          toggle(nome, ativo) { // Completa instrução do bloco.
            if (ativo) classes.add(nome); // Verifica condição antes de executar.
            else classes.delete(nome); // Executa condição alternativa.
          }, // Encerra estrutura de código.
        }, // Encerra estrutura de código.
        getAttribute: (nome) => (nome === "href" ? href : null), // Define propriedade getAttribute.
        setAttribute(nome, valor) { // Completa instrução do bloco.
          this[nome] = valor; // Atribui valor à variável.
        }, // Encerra estrutura de código.
        removeAttribute(nome) { // Completa instrução do bloco.
          delete this[nome]; // Completa instrução do bloco.
        }, // Encerra estrutura de código.
        addEventListener(tipo, callback) { // Completa instrução do bloco.
          this[tipo] = callback; // Atribui valor à variável.
        }, // Encerra estrutura de código.
      }; // Encerra estrutura de código.
    }, // Encerra estrutura de código.
  ); // Encerra estrutura de código.
  const titulo = { textContent: "" }; // Inicializa variável titulo.
  const total = { textContent: "" }; // Inicializa variável total.
  const quantidade = { textContent: "2" }; // Inicializa variável quantidade.
  const badge = { textContent: "" }; // Inicializa variável badge.
  const wrapper = { // Inicializa variável wrapper.
    selo: null, // Define propriedade selo.
    querySelector: () => wrapper.selo, // Define propriedade querySelector.
    appendChild(selo) { // Completa instrução do bloco.
      this.selo = selo; // Atribui valor à variável.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  let atualizarCatalogo; // Inicializa variável atualizarCatalogo.
  let intervaloAtualizacao; // Inicializa variável intervaloAtualizacao.
  const cartao = { // Inicializa variável cartao.
    dataset: { productId: "1" }, // Define propriedade dataset.
    classList: { // Define propriedade classList.
      toggle(_nome, ativo) { // Completa instrução do bloco.
        this.esgotado = ativo; // Atribui valor à variável.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    querySelector(seletor) { // Localiza elemento da página.
      if (seletor === ".product-title") return { textContent: "" }; // Verifica condição antes de executar.
      if (seletor === ".product-price") return { textContent: "" }; // Verifica condição antes de executar.
      if (seletor === ".product-img-wrapper") return wrapper; // Verifica condição antes de executar.
      if (seletor === ".qty-number") return quantidade; // Verifica condição antes de executar.
      return null; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const botao = { // Inicializa variável botao.
    classList: { contains: () => false }, // Define propriedade classList.
    closest: () => cartao, // Define propriedade closest.
  }; // Encerra estrutura de código.
  const painel = { appendChild() {} }; // Inicializa variável painel.
  const elementos = new Map([ // Inicializa variável elementos.
    [".cardapio-grid", painel], // Completa instrução do bloco.
    [".badge-count", badge], // Completa instrução do bloco.
    [".cart-bar-text h4", titulo], // Completa instrução do bloco.
    [".cart-bar-text p strong", total], // Completa instrução do bloco.
  ]); // Encerra estrutura de código.
  const documento = { // Inicializa variável documento.
    addEventListener(tipo, callback) { // Completa instrução do bloco.
      eventos[tipo] = callback; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    querySelector: (seletor) => elementos.get(seletor) || null, // Define propriedade querySelector.
    querySelectorAll: (seletor) => // Define propriedade querySelectorAll.
      [".product-card", ".product-card[data-product-id]"].includes(seletor) // Completa instrução do bloco.
        ? [cartao] // Continua avaliação da expressão.
        : seletor === ".category-filter-nav .category-pill" // Continua avaliação da expressão.
          ? filtrosCategoria // Continua avaliação da expressão.
          : [], // Continua avaliação da expressão.
    createElement() { // Cria elemento na página.
      return { // Retorna resultado da operação.
        className: "", // Define propriedade className.
        textContent: "", // Define propriedade textContent.
        remove() { // Completa instrução do bloco.
          wrapper.selo = null; // Atribui valor à variável.
        }, // Encerra estrutura de código.
      }; // Encerra estrutura de código.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const armazenamento = new Map([ // Inicializa variável armazenamento.
    ["pixelBurguer_pedido", JSON.stringify([ // Converte objeto em JSON.
      { produto_id: 1, nome: "Burger", preco: 25, quantidade: 1 }, // Completa instrução do bloco.
    ])], // Encerra estrutura de código.
  ]); // Encerra estrutura de código.
  const avisos = []; // Inicializa variável avisos.
  const contexto = { // Inicializa variável contexto.
    CSS: { escape: (valor) => valor }, // Define propriedade CSS.
    document: documento, // Define propriedade document.
    localStorage: { // Acessa armazenamento do navegador.
      getItem: (chave) => armazenamento.get(chave) || null, // Define propriedade getItem.
      setItem: (chave, valor) => armazenamento.set(chave, valor), // Define propriedade setItem.
    }, // Encerra estrutura de código.
    window: { // Define propriedade window.
      location: { hash: "" }, // Define propriedade location.
      addEventListener() {}, // Completa instrução do bloco.
      mostrarAvisoCarrinho: (mensagem) => avisos.push(mensagem), // Define propriedade mostrarAvisoCarrinho.
    }, // Encerra estrutura de código.
    pixelFetch: async () => ({ ok: true, json: async () => [produto] }), // Define propriedade pixelFetch.
    setInterval(callback, delay) { // Completa instrução do bloco.
      atualizarCatalogo = callback; // Atribui valor à variável.
      intervaloAtualizacao = delay; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    alert() {}, // Completa instrução do bloco.
  }; // Encerra estrutura de código.
  const script = fs.readFileSync( // Inicializa variável script.
    path.join(__dirname, "..", "public", "js", "cardapio.js"), // Completa instrução do bloco.
    "utf8", // Define valor textual.
  ); // Encerra estrutura de código.
  vm.runInNewContext(script, contexto); // Completa instrução do bloco.
  await eventos.DOMContentLoaded(); // Aguarda conclusão da operação.

  filtrosCategoria[2].click(); // Completa instrução do bloco.
  assert.equal(filtrosCategoria[0].classes.has("active"), false); // Confere resultado do teste.
  assert.equal(filtrosCategoria[2].classes.has("active"), true); // Confere resultado do teste.
  assert.equal(filtrosCategoria[2]["aria-current"], "location"); // Confere resultado do teste.
  assert.equal(titulo.textContent, "Pedido da Mesa (1 item)"); // Confere resultado do teste.
  assert.equal(total.textContent.replace(/\s/g, " "), "R$ 25,00"); // Confere resultado do teste.
  await eventos.click({ target: { closest: () => botao } }); // Aguarda conclusão da operação.
  assert.equal(titulo.textContent, "Pedido da Mesa (3 itens)"); // Confere resultado do teste.
  assert.equal(total.textContent.replace(/\s/g, " "), "R$ 75,00"); // Confere resultado do teste.
  assert.deepEqual(avisos, ["2x Burger adicionado(s) ao carrinho!"]); // Confere resultado do teste.
  assert.equal(intervaloAtualizacao, 10000); // Confere resultado do teste.
  produto.disponivel = false; // Atribui valor à variável.
  await atualizarCatalogo(); // Aguarda conclusão da operação.
  assert.equal(cartao.classList.esgotado, true); // Confere resultado do teste.
  assert.equal(wrapper.selo.textContent, "ESGOTADO"); // Confere resultado do teste.
  produto.disponivel = true; // Atribui valor à variável.
  await atualizarCatalogo(); // Aguarda conclusão da operação.
  assert.equal(cartao.classList.esgotado, false); // Confere resultado do teste.
  assert.equal(wrapper.selo, null); // Confere resultado do teste.
}); // Encerra estrutura de código.
