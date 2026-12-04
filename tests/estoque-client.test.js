"use strict"; // Ativa modo estrito.

const { test } = require("node:test"); // Importa módulo node:test.
const assert = require("node:assert/strict"); // Importa módulo node:assert/strict.
const fs = require("node:fs"); // Importa módulo node:fs.
const path = require("node:path"); // Importa módulo node:path.
const vm = require("node:vm"); // Importa módulo node:vm.

test("produto esgotado recebe estilo indisponível e atualiza o status", async () => { // Declara cenário de teste.
  const botoes = [0, 1].map(() => { // Inicializa variável botoes.
    const classes = new Set(); // Inicializa variável classes.
    const atributos = {}; // Inicializa variável atributos.
    return { // Retorna resultado da operação.
      classes, // Completa instrução do bloco.
      atributos, // Completa instrução do bloco.
      classList: { // Define propriedade classList.
        toggle(nome, ativo) { // Completa instrução do bloco.
          if (ativo) classes.add(nome); // Verifica condição antes de executar.
          else classes.delete(nome); // Executa condição alternativa.
        }, // Encerra estrutura de código.
      }, // Encerra estrutura de código.
      setAttribute(nome, valor) { // Completa instrução do bloco.
        atributos[nome] = valor; // Atribui valor à variável.
      }, // Encerra estrutura de código.
      addEventListener(_tipo, callback) { // Completa instrução do bloco.
        this.click = callback; // Atribui valor à variável.
      }, // Encerra estrutura de código.
    }; // Encerra estrutura de código.
  }); // Encerra estrutura de código.
  const classesLinha = new Set(); // Inicializa variável classesLinha.
  const status = { textContent: "" }; // Inicializa variável status.
  const linha = { // Inicializa variável linha.
    dataset: {}, // Define propriedade dataset.
    classList: { // Define propriedade classList.
      toggle(nome, ativo) { // Completa instrução do bloco.
        if (ativo) classesLinha.add(nome); // Verifica condição antes de executar.
        else classesLinha.delete(nome); // Executa condição alternativa.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    querySelector(seletor) { // Localiza elemento da página.
      if (seletor === ".stock-product-name") return { textContent: "Burger" }; // Verifica condição antes de executar.
      if (seletor === ".stock-current-status") return status; // Verifica condição antes de executar.
      return null; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    querySelectorAll: () => botoes, // Define propriedade querySelectorAll.
  }; // Encerra estrutura de código.
  let inicializar; // Inicializa variável inicializar.
  const document = { // Inicializa variável document.
    addEventListener(_tipo, callback) { // Completa instrução do bloco.
      inicializar = callback; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    querySelectorAll: () => [linha], // Define propriedade querySelectorAll.
  }; // Encerra estrutura de código.
  const requisicoes = []; // Inicializa variável requisicoes.
  const script = fs.readFileSync( // Inicializa variável script.
    path.join(__dirname, "..", "public", "js", "estoque.js"), // Completa instrução do bloco.
    "utf8", // Define valor textual.
  ); // Encerra estrutura de código.
  vm.runInNewContext(script, { // Completa instrução do bloco.
    alert() {}, // Completa instrução do bloco.
    console, // Completa instrução do bloco.
    document, // Completa instrução do bloco.
    pixelFetch: async (url, op) => { // Define propriedade pixelFetch.
      requisicoes.push({ url, op }); // Completa instrução do bloco.
      return url === "/api/cardapio" // Retorna resultado da operação.
        ? { // Continua avaliação da expressão.
            ok: true, // Define propriedade ok.
            json: async () => [ // Define propriedade json.
              { id: 1, nome: "Burger", disponivel: true, preco: 25 }, // Completa instrução do bloco.
            ], // Encerra estrutura de código.
          } // Encerra estrutura de código.
        : { ok: true }; // Continua avaliação da expressão.
    }, // Encerra estrutura de código.
  }); // Encerra estrutura de código.
  await inicializar(); // Aguarda conclusão da operação.

  assert.equal(botoes[0].classes.has("is-selected"), true); // Confere resultado do teste.
  assert.equal(classesLinha.has("is-sold-out"), false); // Confere resultado do teste.
  await botoes[1].click(); // Aguarda conclusão da operação.

  assert.equal(classesLinha.has("is-sold-out"), true); // Confere resultado do teste.
  assert.equal(botoes[1].classes.has("is-selected"), true); // Confere resultado do teste.
  assert.equal(botoes[1].classes.has("is-unavailable"), true); // Confere resultado do teste.
  assert.equal(botoes[0].classes.has("is-selected"), false); // Confere resultado do teste.
  assert.equal(botoes[1].atributos["aria-pressed"], "true"); // Confere resultado do teste.
  assert.equal(status.textContent, "Esgotado"); // Confere resultado do teste.
  assert.equal(requisicoes.length, 2); // Confere resultado do teste.
}); // Encerra estrutura de código.
