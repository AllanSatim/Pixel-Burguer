"use strict"; // Ativa modo estrito.

const { test } = require("node:test"); // Importa dependência do módulo.
const assert = require("node:assert/strict"); // Importa dependência do módulo.
const fs = require("node:fs"); // Importa dependência do módulo.
const path = require("node:path"); // Importa dependência do módulo.
const vm = require("node:vm"); // Importa dependência do módulo.
const ejs = require("ejs"); // Importa dependência do módulo.
const express = require("express"); // Importa dependência do módulo.
const paginas = require("../src/routes/paginas"); // Importa dependência do módulo.
const PIX = require("../src/config/pix"); // Importa dependência do módulo.

const views = path.join(__dirname, "..", "src", "views"); // Define valor de views.
const nomes = [ // Inicializa variável nomes.
  "index", // Define valor textual.
  "sobre", // Define valor textual.
  "contato", // Define valor textual.
  "cardapio", // Define valor textual.
  "kids", // Define valor textual.
  "login", // Define valor textual.
  "cadastro", // Define valor textual.
  "recuperar-senha", // Define valor textual.
  "pedido", // Define valor textual.
  "perfil", // Define valor textual.
  "admin", // Define valor textual.
  "estoque", // Define valor textual.
  "catalogo-admin", // Define valor textual.
  "historico", // Define valor textual.
  "financeiro", // Define valor textual.
]; // Define valor de nomes.

function render(nome, dados = {}) { // Define função render.
  // Define valor de render.
  return new Promise((resolve, reject) => { // Retorna resultado da operação.
    // Retorna resultado da operação.
    ejs.renderFile(path.join(views, `${nome}.ejs`), dados, (erro, html) => // Define função de retorno.
      erro ? reject(erro) : resolve(html), // Completa instrução do bloco.
    ); // Define função de retorno.
  }); // Encerra estrutura de código.
} // Encerra estrutura de código.

for (const pagina of nomes) { // Percorre elementos da coleção.
  // Percorre elementos.
  test(`EJS renderiza ${pagina}`, async () => { // Declara cenário de teste.
    // Define valor de teste.
    const html = await render(pagina, { pagina }); // Aguarda conclusão da operação.
    assert.match(html, /<!doctype html>/i); // Confere resultado.
    assert.match(html, /<title>.+<\/title>/); // Confere resultado.
    assert.match(html, /<\/body>\s*<\/html>/); // Confere resultado.
    assert.doesNotMatch(html, /<%[=-]?/); // Confere resultado.
  }); // Encerra estrutura de código.
} // Encerra estrutura de código.

test("menus destacam a página atual e Kids tem busca no cabeçalho", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const kids = await render("kids", { pagina: "kids" }); // Aguarda conclusão da operação.
  assert.match(kids, /class="nav-link nav-link-kids active"/); // Confere resultado.
  assert.match(kids, /id="kids-search"/); // Confere resultado do teste.
  assert.match(kids, /placeholder="Buscar na Área Kids\.\.\."/); // Confere resultado do teste.
  assert.match(kids, /Pedido da Mesa \(0 itens\)/); // Confere resultado do teste.
  assert.match(kids, /Total atual: <strong>R\$ 0,00<\/strong>/); // Confere resultado do teste.
  assert.match(kids, /Ver Pedido da Mesa/); // Confere resultado do teste.
  const estoque = await render("estoque", { pagina: "estoque" }); // Aguarda conclusão da operação.
  assert.match(estoque, /class="nav-link active"\s+href="\/estoque"/); // Confere resultado.
  assert.match(estoque, /class="admin-tab-btn active"\s+href="\/estoque"/); // Confere resultado.
}); // Encerra estrutura de código.

test("cardápio mantém o atalho lateral Kids, sem adicioná-lo aos filtros", async () => { // Declara cenário de teste.
  const cardapio = await render("cardapio", { pagina: "cardapio" }); // Inicializa variável cardapio.
  assert.doesNotMatch(cardapio, /class="category-pill kids-category-pill"/); // Confere resultado do teste.
  assert.match(cardapio, /class="nav-link nav-link-kids"/); // Confere resultado do teste.
  assert.match(cardapio, /id="menu-search"/); // Confere resultado do teste.
  assert.doesNotMatch(cardapio, /class="cardapio-search-box"/); // Confere resultado do teste.
  const kids = await render("kids", { pagina: "kids" }); // Inicializa variável kids.
  assert.match(kids, /class="nav-link nav-link-kids active"/); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("menu do cliente oferece saída de conta no cabeçalho quando há sessão", async () => { // Declara cenário de teste.
  const cliente = await render("index", { // Inicializa variável cliente.
    pagina: "index", // Define propriedade pagina.
    usuario: { tipo: "cliente", nome: "Vitor <Burguer>" }, // Define propriedade usuario.
  }); // Encerra estrutura de código.
  assert.match(cliente, /action="\/auth\/logout"[^>]*id="customer-logout-form"/); // Confere resultado do teste.
  assert.match(cliente, /class="header-logout-button"/); // Confere resultado do teste.
  assert.match(cliente, /id="page-refresh-button"/); // Confere resultado do teste.
  assert.match(cliente, /id="page-refresh-button"[\s\S]*?<span>Atualizar<\/span>/); // Confere resultado do teste.
  assert.match(cliente, /class="header-profile-name">Vitor &lt;Burguer&gt;<\/span>/); // Confere resultado do teste.
  assert.doesNotMatch(cliente, /class="sidebar-logout-button"/); // Confere resultado do teste.
  const cardapio = await render("cardapio", { // Inicializa variável cardapio.
    pagina: "cardapio", // Define propriedade pagina.
    usuario: { tipo: "cliente", nome: "Vitor <Burguer>" }, // Define propriedade usuario.
  }); // Encerra estrutura de código.
  assert.match(cardapio, /class="header-profile-name">Vitor &lt;Burguer&gt;<\/span>/); // Confere resultado do teste.
  const visitante = await render("index", { pagina: "index", usuario: null }); // Inicializa variável visitante.
  assert.doesNotMatch(visitante, /id="customer-logout-form"/); // Confere resultado do teste.
  assert.doesNotMatch(visitante, /class="header-profile-name"/); // Confere resultado do teste.
  assert.match(visitante, /id="page-refresh-button"/); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("perfil exibe o nome informado pelo usuário na sessão", async () => { // Declara cenário de teste.
  const perfil = await render("perfil", { // Inicializa variável perfil.
    pagina: "perfil", // Define propriedade pagina.
    usuario: { tipo: "cliente", nome: "Vitor <Burguer>" }, // Define propriedade usuario.
  }); // Encerra estrutura de código.
  assert.match(perfil, /<h2 id="profile-name">Vitor &lt;Burguer&gt;<\/h2>/); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("contato exibe endereço e telefones fictícios", async () => { // Declara cenário de teste.
  const contato = await render("contato", { pagina: "contato" }); // Inicializa variável contato.
  assert.match(contato, /Avenida XXX, Lorena\/SP/); // Confere resultado do teste.
  assert.match(contato, /\(11\) 98700-0001/); // Confere resultado do teste.
  assert.match(contato, /Telefone Fixo: \(11\) 3450-0001/); // Confere resultado do teste.
  assert.match(contato, /contato@pixelburguer\.com\.br/); // Confere resultado do teste.
  assert.match(contato, /eventos@pixelburguer\.com\.br/); // Confere resultado do teste.
  assert.doesNotMatch(contato, /98765-4321|3456-7890|São Paulo - SP/); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("confirmação do pedido usa um modal único para todos os pagamentos", async () => { // Declara cenário de teste.
  const pedido = await render("pedido", { pagina: "pedido" }); // Inicializa variável pedido.
  assert.match(pedido, /<dialog class="order-success-dialog pix-dialog" id="order-success-dialog"/); // Confere resultado do teste.
  assert.match(pedido, /id="order-success-title">Pedido concluído!/); // Confere resultado do teste.
  assert.match(pedido, /id="order-success-close" aria-label="Fechar confirmação"/); // Confere resultado do teste.
  assert.match(pedido, /id="pix-payment-details"[\s\S]*?hidden/); // Confere resultado do teste.
  assert.match(pedido, /id="pix-payment-confirm" hidden[\s\S]*?Confirmar pagamento \(simulado\)/); // Confere resultado do teste.
  assert.doesNotMatch(pedido, /id="pix-dialog"/); // Confere resultado do teste.
  assert.match(pedido, /href="#order-tracking-section"[^>]*id="order-tracking-link"/); // Confere resultado do teste.
  assert.match(pedido, /id="order-tracking-section"/); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("login administrativo oferece controle para mostrar ou ocultar senha", async () => { // Declara cenário de teste.
  const login = await render("login", { pagina: "login" }); // Inicializa variável login.
  assert.match(login, /id="admin-pass-toggle"/); // Confere resultado do teste.
  assert.match(login, /aria-controls="admin-pass-input"/); // Confere resultado do teste.
  assert.match(login, /id="admin-pass-input"[\s\S]*?type="password"/); // Confere resultado do teste.
  assert.match(login, /id="admin-pass-toggle"[\s\S]*?<\/button>\s*<\/div>\s*<div style="display:flex/); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("controle de senha alterna entre texto visível e senha oculta", () => { // Declara cenário de teste.
  const listeners = {}; // Inicializa variável listeners.
  const atributos = {}; // Inicializa variável atributos.
  const classes = new Set(["fa-eye"]); // Inicializa variável classes.
  const campoSenha = { type: "password" }; // Inicializa variável campoSenha.
  const icone = { // Inicializa variável icone.
    classList: { // Define propriedade classList.
      toggle(nome, ativo) { // Completa instrução do bloco.
        if (ativo) classes.add(nome); // Verifica condição antes de executar.
        else classes.delete(nome); // Executa condição alternativa.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const botao = { // Inicializa variável botao.
    addEventListener(tipo, callback) { // Completa instrução do bloco.
      listeners[tipo] = callback; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    setAttribute(nome, valor) { // Completa instrução do bloco.
      atributos[nome] = valor; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    querySelector: () => icone, // Define propriedade querySelector.
  }; // Encerra estrutura de código.
  let inicializar; // Inicializa variável inicializar.
  const document = { // Inicializa variável document.
    addEventListener: (_tipo, callback) => { // Define propriedade addEventListener.
      inicializar = callback; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    querySelector(seletor) { // Localiza elemento da página.
      if (seletor === "#admin-pass-input") return campoSenha; // Verifica condição antes de executar.
      if (seletor === "#admin-pass-toggle") return botao; // Verifica condição antes de executar.
      return null; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const script = fs.readFileSync( // Inicializa variável script.
    path.join(__dirname, "..", "public", "js", "login.js"), // Completa instrução do bloco.
    "utf8", // Define valor textual.
  ); // Encerra estrutura de código.
  vm.runInNewContext(script, { // Completa instrução do bloco.
    URLSearchParams, // Completa instrução do bloco.
    document, // Completa instrução do bloco.
    location: { search: "" }, // Define propriedade location.
  }); // Encerra estrutura de código.
  inicializar(); // Completa instrução do bloco.

  listeners.click(); // Completa instrução do bloco.
  assert.equal(campoSenha.type, "text"); // Confere resultado do teste.
  assert.equal(atributos["aria-label"], "Ocultar senha"); // Confere resultado do teste.
  assert.equal(classes.has("fa-eye-slash"), true); // Confere resultado do teste.
  listeners.click(); // Completa instrução do bloco.
  assert.equal(campoSenha.type, "password"); // Confere resultado do teste.
  assert.equal(atributos["aria-label"], "Mostrar senha"); // Confere resultado do teste.
  assert.equal(classes.has("fa-eye"), true); // Confere resultado do teste.
}); // Encerra estrutura de código.

test("views de autenticação renderizam e escapam dados dinâmicos", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const texto = "<script>alert(1)</script>"; // Define valor de texto.
  const mensagem = await render("mensagem", { // Inicializa variável mensagem.
    mensagem: texto, // Define propriedade mensagem.
    voltarUrl: "/login", // Define propriedade voltarUrl.
  }); // Aguarda conclusão da operação.
  assert.ok(mensagem.includes("&lt;script&gt;")); // Confere resultado.
  assert.ok(!mensagem.includes(texto)); // Confere resultado.
  for (const nome of ["recuperacao-protocolo", "recuperacao-autorizada"]) { // Percorre elementos da coleção.
    // Percorre elementos.
    const html = await render(nome, { protocolo: 'abc"<x>' }); // Aguarda conclusão da operação.
    assert.ok( // Confere resultado do teste.
      html.includes("abc&#34;&lt;x&gt;") || html.includes("abc&quot;&lt;x&gt;"), // Continua avaliação da expressão.
    ); // Confere resultado.
  } // Encerra estrutura de código.
  const token = await render("redefinir-senha", { token: "a/b" }); // Aguarda conclusão da operação.
  assert.match(token, /action="\/redefinir-senha\/a%2Fb"/); // Confere resultado.
}); // Encerra estrutura de código.

test("rotas Express renderizam páginas, preservam redirecionamentos e proteção", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const app = express(); // Define valor de app.
  app.engine("ejs", ejs.renderFile); // Configura opção EJS.
  app.set("view engine", "ejs"); // Define configuração do sistema.
  app.set("views", views); // Define configuração do sistema.
  app.use((req, res, next) => { // Registra middleware ou rota.
    // Registra middleware do Express.
    const tipo = req.get("x-teste-tipo"); // Consulta valor.
    if (tipo) { // Verifica condição antes de executar.
      req.usuario = { // Atribui valor à variável.
        tipo, // Completa instrução do bloco.
        ...(tipo === "cliente" ? { nome: "Cliente da sessão", mesa: "12" } : {}), // Encadeia método da expressão.
      }; // Encerra estrutura de código.
    } // Verifica condição de execução.
    next(); // Continua instrução em execução.
  }); // Encerra estrutura de código.
  app.use(paginas); // Registra middleware do Express.
  const servidor = await new Promise((resolve) => { // Inicializa variável servidor.
    // Aguarda conclusão da operação.
    const s = app.listen(0, "127.0.0.1", () => resolve(s)); // Inicia servidor.
  }); // Encerra estrutura de código.
  const base = `http://127.0.0.1:${servidor.address().port}`; // Define valor de base.
  const get = (url, tipo) => // Inicializa variável get.
    fetch(base + url, { // Envia requisição HTTP.
      redirect: "manual", // Define propriedade redirect.
      headers: tipo ? { "x-teste-tipo": tipo } : {}, // Define propriedade headers.
    }); // Envia requisição.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    for (const nome of nomes) { // Percorre elementos da coleção.
      // Percorre elementos.
      const admin = ["admin", "estoque", "historico", "financeiro", "catalogo-admin"].includes( // Inicializa variável admin.
        nome, // Completa instrução do bloco.
      ); // Define valor de admin.
      const cliente = ["pedido", "perfil", "cardapio", "index"].includes(nome); // Define valor de cliente.
      const res = await get( // Inicializa variável res.
        nome === "index" ? "/" : `/${nome}`, // Atribui valor à variável.
        admin ? "admin" : cliente ? "cliente" : undefined, // Completa instrução do bloco.
      ); // Aguarda conclusão da operação.
      assert.equal(res.status, 200, nome); // Confere resultado.
      const html = await res.text(); // Inicializa variável html.
      assert.match(html, /<!doctype html>/i, nome); // Confere resultado do teste.
      if (nome === "pedido") { // Verifica condição antes de executar.
        assert.match(html, /id="customer-logout-form"/); // Confere resultado do teste.
        assert.ok(html.includes(`data-pix-key="${PIX.chave}"`)); // Confere resultado do teste.
        assert.ok(html.includes(`data-pix-qr="${PIX.qrCode}"`)); // Confere resultado do teste.
      } // Encerra estrutura de código.
      if (nome === "perfil") // Verifica condição antes de executar.
        assert.match(html, /<h2 id="profile-name">Cliente da sessão<\/h2>/); // Confere resultado do teste.
      if (nome === "cardapio") // Verifica condição antes de executar.
        assert.match(html, /class="header-profile-name">Cliente da sessão<\/span>/); // Confere resultado do teste.
      if (nome === "index") // Verifica condição antes de executar.
        assert.match(html, /class="header-profile-name">Cliente da sessão<\/span>/); // Confere resultado do teste.
    } // Encerra estrutura de código.
    for (const [url, destino] of [ // Percorre elementos da coleção.
      ["/admin", "/login?erro=admin"], // Atribui valor à variável.
      ["/catalogo-admin", "/login?erro=admin"], // Atribui valor à variável.
      ["/pedido", "/login"], // Completa instrução do bloco.
      ["/index.html", "/"], // Completa instrução do bloco.
      ["/cardapio.html", "/cardapio"], // Completa instrução do bloco.
    ]) { // Completa instrução do bloco.
      // Percorre elementos.
      const res = await get(url); // Aguarda conclusão da operação.
      assert.equal(res.status, 302, url); // Confere resultado.
      assert.equal(res.headers.get("location"), destino, url); // Confere resultado.
    } // Encerra estrutura de código.
    assert.equal((await get("/admin", "cliente")).status, 302); // Confere resultado.
  } finally { // Executa limpeza da operação.
    // Finaliza operação.
    await new Promise((resolve, reject) => // Aguarda conclusão da operação.
      servidor.close((erro) => (erro ? reject(erro) : resolve())), // Define função de retorno.
    ); // Aguarda conclusão da operação.
  } // Encerra estrutura de código.
}); // Encerra estrutura de código.
