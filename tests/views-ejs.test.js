"use strict"; // Ativa modo estrito.

const { test } = require("node:test"); // Importa dependência.
const assert = require("node:assert/strict"); // Importa dependência.
const path = require("node:path"); // Importa dependência.
const ejs = require("ejs"); // Importa dependência.
const express = require("express"); // Importa dependência.
const paginas = require("../routes/paginas"); // Importa dependência.

const views = path.join(__dirname, "..", "views"); // Define views.
const nomes = [
  "index",
  "sobre",
  "contato",
  "cardapio",
  "kids",
  "login",
  "cadastro",
  "recuperar-senha",
  "pedido",
  "perfil",
  "admin",
  "estoque",
  "historico",
  "financeiro",
]; // Define nomes.

function render(nome, dados = {}) {
  // Define render.
  return new Promise((resolve, reject) => {
    // Retorna resultado.
    ejs.renderFile(path.join(views, `${nome}.ejs`), dados, (erro, html) =>
      erro ? reject(erro) : resolve(html),
    ); // Define callback.
  }); // Fecha estrutura.
} // Fecha estrutura.

for (const pagina of nomes) {
  // Percorre elementos.
  test(`EJS renderiza ${pagina}`, async () => {
    // Define teste.
    const html = await render(pagina, { pagina }); // Aguarda operação.
    assert.match(html, /<!doctype html>/i); // Confere resultado.
    assert.match(html, /<title>.+<\/title>/); // Confere resultado.
    assert.match(html, /<\/body>\s*<\/html>/); // Confere resultado.
    assert.doesNotMatch(html, /<%[=-]?/); // Confere resultado.
  }); // Fecha estrutura.
} // Fecha estrutura.

test("menus destacam a página atual e Kids mantém o cabeçalho sem busca", async () => {
  // Define teste.
  const kids = await render("kids", { pagina: "kids" }); // Aguarda operação.
  assert.match(kids, /class="nav-link nav-link-kids active"/); // Confere resultado.
  assert.doesNotMatch(kids, /class="search-bar"/); // Confere resultado.
  const estoque = await render("estoque", { pagina: "estoque" }); // Aguarda operação.
  assert.match(estoque, /class="nav-link active"\s+href="\/estoque"/); // Confere resultado.
  assert.match(estoque, /class="admin-tab-btn active"\s+href="\/estoque"/); // Confere resultado.
}); // Fecha estrutura.

test("views de autenticação renderizam e escapam dados dinâmicos", async () => {
  // Define teste.
  const texto = "<script>alert(1)</script>"; // Define texto.
  const mensagem = await render("mensagem", {
    mensagem: texto,
    voltarUrl: "/login",
  }); // Aguarda operação.
  assert.ok(mensagem.includes("&lt;script&gt;")); // Confere resultado.
  assert.ok(!mensagem.includes(texto)); // Confere resultado.
  for (const nome of ["recuperacao-protocolo", "recuperacao-autorizada"]) {
    // Percorre elementos.
    const html = await render(nome, { protocolo: 'abc"<x>' }); // Aguarda operação.
    assert.ok(
      html.includes("abc&#34;&lt;x&gt;") || html.includes("abc&quot;&lt;x&gt;"),
    ); // Confere resultado.
  } // Fecha estrutura.
  const token = await render("redefinir-senha", { token: "a/b" }); // Aguarda operação.
  assert.match(token, /action="\/redefinir-senha\/a%2Fb"/); // Confere resultado.
}); // Fecha estrutura.

test("rotas Express renderizam páginas, preservam redirecionamentos e proteção", async () => {
  // Define teste.
  const app = express(); // Define app.
  app.engine("ejs", ejs.renderFile); // Configura EJS.
  app.set("view engine", "ejs"); // Define configuração.
  app.set("views", views); // Define configuração.
  app.use((req, res, next) => {
    // Registra middleware.
    const tipo = req.get("x-teste-tipo"); // Consulta valor.
    if (tipo) req.usuario = { tipo }; // Verifica condição.
    next(); // Continua instrução.
  }); // Fecha estrutura.
  app.use(paginas); // Registra middleware.
  const servidor = await new Promise((resolve) => {
    // Aguarda operação.
    const s = app.listen(0, "127.0.0.1", () => resolve(s)); // Inicia servidor.
  }); // Fecha estrutura.
  const base = `http://127.0.0.1:${servidor.address().port}`; // Define base.
  const get = (url, tipo) =>
    fetch(base + url, {
      redirect: "manual",
      headers: tipo ? { "x-teste-tipo": tipo } : {},
    }); // Envia requisição.
  try {
    // Tenta operação.
    for (const nome of nomes) {
      // Percorre elementos.
      const admin = ["admin", "estoque", "historico", "financeiro"].includes(
        nome,
      ); // Define admin.
      const cliente = ["pedido", "perfil"].includes(nome); // Define cliente.
      const res = await get(
        nome === "index" ? "/" : `/${nome}`,
        admin ? "admin" : cliente ? "cliente" : undefined,
      ); // Aguarda operação.
      assert.equal(res.status, 200, nome); // Confere resultado.
      assert.match(await res.text(), /<!doctype html>/i, nome); // Confere resultado.
    } // Fecha estrutura.
    for (const [url, destino] of [
      ["/admin", "/login?erro=admin"],
      ["/pedido", "/login"],
      ["/index.html", "/"],
      ["/cardapio.html", "/cardapio"],
    ]) {
      // Percorre elementos.
      const res = await get(url); // Aguarda operação.
      assert.equal(res.status, 302, url); // Confere resultado.
      assert.equal(res.headers.get("location"), destino, url); // Confere resultado.
    } // Fecha estrutura.
    assert.equal((await get("/admin", "cliente")).status, 302); // Confere resultado.
  } finally {
    // Finaliza operação.
    await new Promise((resolve, reject) =>
      servidor.close((erro) => (erro ? reject(erro) : resolve())),
    ); // Aguarda operação.
  } // Fecha estrutura.
}); // Fecha estrutura.
