"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência.
const assert = require("node:assert/strict"); // Importa dependência.
const express = require("express"); // Importa dependência.
const path = require("node:path"); // Importa dependência.
const { csrf, cabecalhos } = require("../middlewares/seguranca"); // Importa dependência.
const { sessao } = require("../middlewares/sessao"); // Importa dependência.
const { exigirAdminApi } = require("../middlewares/auth"); // Importa dependência.
test("Express/EJS: formulário CSRF, API, cookies e autorização HTTP", async () => {
  // Define teste.
  const app = express();
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "..", "views")); // Define configuração.
  app.use(
    cabecalhos,
    express.urlencoded({ extended: false }),
    express.json(),
    sessao,
    csrf,
  ); // Registra middleware.
  app.get("/login", (req, res) => res.render("login", { pagina: "login" })); // Registra GET.
  app.post("/teste-login", (req, res) => {
    req.autenticar({ tipo: "cliente", nome: "Teste" });
    res.sendStatus(204);
  }); // Registra POST.
  app.post("/admin", exigirAdminApi, (req, res) => res.sendStatus(204)); // Registra POST.
  app.post("/logout", (req, res) => {
    req.encerrarSessao();
    res.sendStatus(204);
  }); // Registra POST.
  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  }); // Inicia servidor.
  const base = `http://127.0.0.1:${server.address().port}`; // Define base.
  try {
    // Tenta operação.
    const page = await fetch(base + "/login");
    assert.equal(page.status, 200);
    const html = await page.text();
    const token = html.match(/name="csrf-token" content="([a-f0-9.]+)"/)[1];
    assert.ok(html.includes(`name="_csrf" value="${token}"`)); // Envia requisição.
    const cookie = page.headers.getSetCookie()[0].split(";")[0]; // Define cookie.
    const post = (url, headers = {}, body = {}) =>
      fetch(base + url, {
        method: "POST",
        headers: { cookie, "content-type": "application/json", ...headers },
        body: JSON.stringify(body),
      }); // Envia requisição.
    assert.equal((await post("/teste-login")).status, 403); // Confere resultado.
    const login = await post("/teste-login", { "x-csrf-token": token });
    assert.equal(login.status, 204); // Aguarda operação.
    const sid = login.headers.getSetCookie()[0].split(";")[0]; // Define sid.
    assert.equal(
      (
        await post("/admin", {
          cookie: cookie + "; " + sid,
          "x-csrf-token": token,
        })
      ).status,
      403,
    ); // Confere resultado.
    assert.equal(
      (
        await post("/logout", {
          cookie: cookie + "; " + sid,
          "x-csrf-token": token,
        })
      ).status,
      204,
    ); // Confere resultado.
  } finally {
    await new Promise((resolve) => server.close(resolve));
  } // Finaliza operação.
}); // Fecha estrutura.
