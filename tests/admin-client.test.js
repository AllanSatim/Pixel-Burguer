"use strict"; // Ativa modo estrito.

const { test } = require("node:test"); // Importa módulo node:test.
const assert = require("node:assert/strict"); // Importa módulo node:assert/strict.
const fs = require("node:fs"); // Importa módulo node:fs.
const path = require("node:path"); // Importa módulo node:path.
const vm = require("node:vm"); // Importa módulo node:vm.

test("painel inicial e filtro encerrados mostram somente o pedido mais recente", async () => { // Declara cenário de teste.
  const pedidos = [ // Inicializa variável pedidos.
    { // Completa instrução do bloco.
      id: 1, // Define propriedade id.
      status: "Finalizado", // Define propriedade status.
      data: "2026-12-03T21:00:00", // Define propriedade data.
      finalizado_em: "2026-12-03T17:00:00", // Define propriedade finalizado_em.
      itens: [], // Define propriedade itens.
    }, // Encerra estrutura de código.
    { // Completa instrução do bloco.
      id: 2, // Define propriedade id.
      status: "Finalizado", // Define propriedade status.
      data: "2026-12-03T18:00:00", // Define propriedade data.
      finalizado_em: "2026-12-03T18:30:00", // Define propriedade finalizado_em.
      itens: [], // Define propriedade itens.
    }, // Encerra estrutura de código.
    { // Completa instrução do bloco.
      id: 3, // Define propriedade id.
      status: "Finalizado", // Define propriedade status.
      data: "2026-12-03T19:00:00", // Define propriedade data.
      finalizado_em: "2026-12-03T20:00:00", // Define propriedade finalizado_em.
      itens: [], // Define propriedade itens.
    }, // Encerra estrutura de código.
    { // Completa instrução do bloco.
      id: 4, // Define propriedade id.
      status: "Recebido", // Define propriedade status.
      data: "2026-12-03T20:30:00", // Define propriedade data.
      total: 25, // Define propriedade total.
      pagamento: "cash", // Define propriedade pagamento.
      observacoes: "Troco para: R$ 50,00 | Sem cebola", // Define propriedade observacoes.
      itens: [], // Define propriedade itens.
    }, // Encerra estrutura de código.
  ]; // Encerra estrutura de código.
  const idsColunas = { // Inicializa variável idsColunas.
    Recebido: "kanban-col-recebidos-cards", // Define propriedade Recebido.
    "Em Preparo": "kanban-col-preparo-cards", // Define valor textual.
    Pronto: "kanban-col-prontos-cards", // Define propriedade Pronto.
    Finalizado: "kanban-col-finalizados-cards", // Define propriedade Finalizado.
  }; // Encerra estrutura de código.
  const idsKpis = { // Inicializa variável idsKpis.
    Recebido: "kpi-val-recebidos", // Define propriedade Recebido.
    "Em Preparo": "kpi-val-preparo", // Define valor textual.
    Pronto: "kpi-val-prontos", // Define propriedade Pronto.
    Finalizado: "kpi-val-finalizados", // Define propriedade Finalizado.
  }; // Encerra estrutura de código.
  const idsBadges = { // Inicializa variável idsBadges.
    Recebido: "badge-col-recebidos", // Define propriedade Recebido.
    "Em Preparo": "badge-col-preparo", // Define valor textual.
    Pronto: "badge-col-prontos", // Define propriedade Pronto.
    Finalizado: "badge-col-finalizados", // Define propriedade Finalizado.
  }; // Encerra estrutura de código.
  const elementos = new Map(); // Inicializa variável elementos.
  const colunas = {}; // Inicializa variável colunas.
  let filtroSelecionado = "filter-all"; // Inicializa variável filtroSelecionado.
  let aoTrocarFiltro; // Inicializa variável aoTrocarFiltro.
  for (const [status, id] of Object.entries(idsColunas)) { // Percorre elementos da coleção.
    colunas[id] = { // Atribui valor à variável.
      children: [], // Define propriedade children.
      replaceChildren() { // Completa instrução do bloco.
        this.children = []; // Atribui valor à variável.
      }, // Encerra estrutura de código.
      appendChild(card) { // Completa instrução do bloco.
        this.children.push(card); // Completa instrução do bloco.
      }, // Encerra estrutura de código.
    }; // Encerra estrutura de código.
    elementos.set(idsKpis[status], { textContent: "" }); // Completa instrução do bloco.
    elementos.set(idsBadges[status], { textContent: "" }); // Completa instrução do bloco.
    elementos.set(id, colunas[id]); // Completa instrução do bloco.
  } // Encerra estrutura de código.

  let inicializar; // Inicializa variável inicializar.
  const document = { // Inicializa variável document.
    addEventListener(_tipo, callback) { // Completa instrução do bloco.
      inicializar = callback; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    querySelector(seletor) { // Localiza elemento da página.
      if (seletor === 'input[name="order-status-filter"]:checked') { // Verifica condição antes de executar.
        return { id: filtroSelecionado }; // Retorna resultado da operação.
      } // Encerra estrutura de código.
      if (seletor === "#admin-search-field") { // Verifica condição antes de executar.
        return { value: "", addEventListener() {} }; // Retorna resultado da operação.
      } // Encerra estrutura de código.
      if (seletor.startsWith("#")) return elementos.get(seletor.slice(1)) || null; // Verifica condição antes de executar.
      return null; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    querySelectorAll(seletor) { // Seleciona elementos da página.
      if (seletor === 'input[name="order-status-filter"]') { // Verifica condição antes de executar.
        return [{ // Retorna resultado da operação.
          addEventListener(_tipo, callback) { // Completa instrução do bloco.
            aoTrocarFiltro = callback; // Atribui valor à variável.
          }, // Encerra estrutura de código.
        }]; // Encerra estrutura de código.
      } // Encerra estrutura de código.
      return []; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    getElementById: (id) => elementos.get(id) || null, // Define propriedade getElementById.
    createElement() { // Cria elemento na página.
      return { dataset: {}, innerHTML: "" }; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const script = fs.readFileSync( // Inicializa variável script.
    path.join(__dirname, "..", "public", "js", "admin.js"), // Completa instrução do bloco.
    "utf8", // Define valor textual.
  ); // Encerra estrutura de código.
  vm.runInNewContext(script, { // Completa instrução do bloco.
    alert() {}, // Completa instrução do bloco.
    console, // Completa instrução do bloco.
    document, // Completa instrução do bloco.
    pixelFetch: async () => ({ // Define propriedade pixelFetch.
      ok: true, // Define propriedade ok.
      status: 200, // Define propriedade status.
      json: async () => pedidos, // Define propriedade json.
    }), // Encerra estrutura de código.
    setInterval() {}, // Completa instrução do bloco.
  }); // Encerra estrutura de código.
  inicializar(); // Completa instrução do bloco.
  await new Promise((resolve) => setTimeout(resolve, 0)); // Aguarda conclusão da operação.

  assert.equal(elementos.get(idsKpis.Finalizado).textContent, 3); // Confere resultado do teste.
  assert.equal(elementos.get(idsBadges.Finalizado).textContent, "3 pedido(s)"); // Confere resultado do teste.
  assert.equal(colunas[idsColunas.Recebido].children.length, 1); // Confere resultado do teste.
  assert.match( // Confere resultado do teste.
    colunas[idsColunas.Recebido].children[0].innerHTML.replace(/\u00a0/g, " "), // Completa instrução do bloco.
    /Troco a devolver:\s*<strong>R\$ 25,00<\/strong>/, // Completa instrução do bloco.
  ); // Encerra estrutura de código.
  assert.deepEqual( // Confere resultado do teste.
    colunas[idsColunas.Finalizado].children.map((card) => card.dataset.id), // Transforma itens da coleção.
    [3], // Completa instrução do bloco.
  ); // Encerra estrutura de código.

  filtroSelecionado = "filter-finalizados"; // Atribui valor à variável.
  aoTrocarFiltro(); // Completa instrução do bloco.
  assert.deepEqual( // Confere resultado do teste.
    colunas[idsColunas.Finalizado].children.map((card) => card.dataset.id), // Transforma itens da coleção.
    [3], // Completa instrução do bloco.
  ); // Encerra estrutura de código.
  assert.equal(colunas[idsColunas.Recebido].children.length, 0); // Confere resultado do teste.
}); // Encerra estrutura de código.
