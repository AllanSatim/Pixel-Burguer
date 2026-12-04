"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência do módulo.
const assert = require("node:assert/strict"); // Importa dependência do módulo.
const express = require("express"); // Importa dependência do módulo.
const path = require("node:path"); // Importa dependência do módulo.
const { csrf, cabecalhos } = require("../src/middlewares/seguranca"); // Importa dependência do módulo.
const { sessao } = require("../src/middlewares/sessao"); // Importa dependência do módulo.
const { exigirAdminApi } = require("../src/middlewares/auth"); // Importa dependência do módulo.
test("Express/EJS: formulário CSRF, API, cookies e autorização HTTP", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const app = express(); // Inicializa variável app.
  app.set("view engine", "ejs"); // Completa instrução do bloco.
  app.set("views", path.join(__dirname, "..", "src", "views")); // Define configuração do sistema.
  app.use( // Registra middleware ou rota.
    cabecalhos, // Completa instrução do bloco.
    express.urlencoded({ extended: false }), // Completa instrução do bloco.
    express.json(), // Processa dados em JSON.
    sessao, // Completa instrução do bloco.
    csrf, // Completa instrução do bloco.
  ); // Registra middleware do Express.
  app.get("/login", (req, res) => res.render("login", { pagina: "login" })); // Registra GET.
  app.post("/teste-login", (req, res) => { // Define função de retorno.
    req.autenticar({ tipo: "cliente", nome: "Teste" }); // Completa instrução do bloco.
    res.sendStatus(204); // Completa instrução do bloco.
  }); // Registra POST.
  app.post("/admin", exigirAdminApi, (req, res) => res.sendStatus(204)); // Registra POST.
  app.post("/logout", (req, res) => { // Define função de retorno.
    req.encerrarSessao(); // Completa instrução do bloco.
    res.sendStatus(204); // Completa instrução do bloco.
  }); // Registra POST.
  const server = await new Promise((resolve) => { // Inicializa variável server.
    const s = app.listen(0, "127.0.0.1", () => resolve(s)); // Inicializa variável s.
  }); // Inicia servidor.
  const base = `http://127.0.0.1:${server.address().port}`; // Define valor de base.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    const page = await fetch(base + "/login"); // Envia requisição HTTP.
    assert.equal(page.status, 200); // Confere resultado do teste.
    const html = await page.text(); // Inicializa variável html.
    const token = html.match(/name="csrf-token" content="([a-f0-9.]+)"/)[1]; // Inicializa variável token.
    assert.ok(html.includes(`name="_csrf" value="${token}"`)); // Envia requisição.
    const cookie = page.headers.getSetCookie()[0].split(";")[0]; // Define valor de cookie.
    const post = (url, headers = {}, body = {}) => // Inicializa variável post.
      fetch(base + url, { // Envia requisição HTTP.
        method: "POST", // Define propriedade method.
        headers: { cookie, "content-type": "application/json", ...headers }, // Define propriedade headers.
        body: JSON.stringify(body), // Converte objeto em JSON.
      }); // Envia requisição.
    assert.equal((await post("/teste-login")).status, 403); // Confere resultado.
    const login = await post("/teste-login", { "x-csrf-token": token }); // Inicializa variável login.
    assert.equal(login.status, 204); // Aguarda conclusão da operação.
    const sid = login.headers.getSetCookie()[0].split(";")[0]; // Define valor de sid.
    assert.equal( // Confere resultado do teste.
      ( // Completa instrução do bloco.
        await post("/admin", { // Aguarda conclusão da operação.
          cookie: cookie + "; " + sid, // Define propriedade cookie.
          "x-csrf-token": token, // Define valor textual.
        }) // Encerra estrutura de código.
      ).status, // Completa instrução do bloco.
      403, // Completa instrução do bloco.
    ); // Confere resultado.
    assert.equal( // Confere resultado do teste.
      ( // Completa instrução do bloco.
        await post("/logout", { // Aguarda conclusão da operação.
          cookie: cookie + "; " + sid, // Define propriedade cookie.
          "x-csrf-token": token, // Define valor textual.
        }) // Encerra estrutura de código.
      ).status, // Completa instrução do bloco.
      204, // Completa instrução do bloco.
    ); // Confere resultado.
  } finally { // Executa limpeza da operação.
    await new Promise((resolve) => server.close(resolve)); // Aguarda conclusão da operação.
  } // Finaliza operação.
}); // Encerra estrutura de código.
