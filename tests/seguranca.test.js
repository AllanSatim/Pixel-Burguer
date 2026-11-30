"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência.
const assert = require("node:assert/strict"); // Importa dependência.
const crypto = require("node:crypto"); // Importa dependência.
const { csrf, limitar, cabecalhos } = require("../middlewares/seguranca"); // Importa dependência.
const { sessao } = require("../middlewares/sessao"); // Importa dependência.
const { exigirAdminApi } = require("../middlewares/auth"); // Importa dependência.
const { conferirSenha, senhaNovaValida } = require("../utils/senhas"); // Importa dependência.
function resposta() {
  // Define resposta.
  return {
    locals: {},
    headers: {},
    statusCode: 200,
    set(k, v) {
      if (typeof k === "object") Object.assign(this.headers, k);
      else this.headers[k] = v;
      return this;
    },
    status(n) {
      this.statusCode = n;
      return this;
    },
    json(v) {
      this.body = v;
      return this;
    },
    cookie(n, v, o) {
      this.cookieData = { n, v, o };
    },
    clearCookie(n) {
      this.clear = n;
    },
  }; // Retorna resultado.
} // Fecha estrutura.
function pedido(method = "GET", cookie = "", headers = {}, body = {}) {
  // Define pedido.
  return {
    method,
    headers: { cookie, ...headers },
    body,
    protocol: "http",
    ip: "127.0.0.1",
    get(n) {
      return n.toLowerCase() === "host"
        ? "localhost:3000"
        : this.headers[n.toLowerCase()];
    },
  }; // Retorna resultado.
} // Fecha estrutura.
test("CSRF: token assinado, HttpOnly, formulário e API válidos; rejeita ausência, falsificação e origem externa", () => {
  // Define teste.
  const res = resposta();
  let passou = 0;
  csrf(pedido(), res, () => passou++);
  assert.equal(passou, 1);
  assert.equal(res.cookieData.o.httpOnly, true); // Define res.
  const { n, v } = res.cookieData;
  const cookie = `${n}=${v}`; // Extrai valores.
  for (const [h, b] of [
    [{ "x-csrf-token": v }, {}],
    [{}, { _csrf: v }],
  ]) {
    const r = resposta();
    csrf(pedido("POST", cookie, h, b), r, () => passou++);
    assert.equal(r.statusCode, 200);
  } // Percorre elementos.
  for (const [c, h, b] of [
    [cookie, {}, {}],
    [cookie, { "x-csrf-token": "falso" }, {}],
    [cookie, { "x-csrf-token": v, origin: "https://externo.example" }, {}],
    [
      `${n}=${"a".repeat(64)}.${"b".repeat(64)}`,
      { "x-csrf-token": `${"a".repeat(64)}.${"b".repeat(64)}` },
      {},
    ],
  ]) {
    const r = resposta();
    csrf(pedido("POST", c, h, b), r, () => assert.fail("CSRF aceito"));
    assert.equal(r.statusCode, 403);
  } // Percorre elementos.
  assert.equal(passou, 3); // Confere resultado.
}); // Fecha estrutura.
test("limite de tentativas: 10 passam, 11ª recebe 429 e janela expira", () => {
  // Define teste.
  let agora = 0;
  const mw = limitar({ max: 10, janelaMs: 900000, agora: () => agora });
  let passou = 0; // Define agora.
  for (let i = 0; i < 10; i++) mw(pedido(), resposta(), () => passou++); // Percorre elementos.
  const r = resposta();
  mw(pedido(), r, () => assert.fail());
  assert.equal(r.statusCode, 429);
  assert.equal(r.headers["Retry-After"], "900"); // Define r.
  agora = 900000;
  mw(pedido(), resposta(), () => passou++);
  assert.equal(passou, 11); // Atualiza valor.
}); // Fecha estrutura.
test("sessão: cookie malformado não causa 500; autenticação rotaciona e logout invalida", () => {
  // Define teste.
  const req = pedido("GET", "pixel.sid=%ZZ");
  const res = resposta();
  sessao(req, res, () => {});
  assert.equal(req.usuario, undefined); // Define req.
  req.autenticar({ tipo: "admin", nome: "Teste" });
  const primeiro = res.cookieData.v; // Continua instrução.
  assert.equal(res.cookieData.o.httpOnly, true);
  req.autenticar({ tipo: "admin", nome: "Teste" });
  const segundo = res.cookieData.v;
  assert.notEqual(primeiro, segundo); // Confere resultado.
  const a = pedido("GET", `pixel.sid=${primeiro}`);
  sessao(a, resposta(), () => {});
  assert.equal(a.usuario, undefined); // Define a.
  const b = pedido("GET", `pixel.sid=${segundo}`);
  sessao(b, resposta(), () => {});
  assert.equal(b.usuario.tipo, "admin");
  b.encerrarSessao(); // Define b.
  const c = pedido("GET", `pixel.sid=${segundo}`);
  sessao(c, resposta(), () => {});
  assert.equal(c.usuario, undefined); // Define c.
}); // Fecha estrutura.
test("API administrativa rejeita visitante e cliente e aceita admin", () => {
  // Define teste.
  for (const usuario of [undefined, { tipo: "cliente" }]) {
    const r = resposta();
    exigirAdminApi({ usuario }, r, () => assert.fail());
    assert.equal(r.statusCode, 403);
  } // Percorre elementos.
  let ok = false;
  exigirAdminApi({ usuario: { tipo: "admin" } }, resposta(), () => (ok = true));
  assert.ok(ok); // Define ok.
}); // Fecha estrutura.
test("cabeçalhos impedem framing e execução de scripts externos/inline", () => {
  const r = resposta();
  cabecalhos({}, r, () => {});
  assert.equal(r.headers["X-Frame-Options"], "DENY");
  assert.match(r.headers["Content-Security-Policy"], /script-src 'self';/);
}); // Define teste.
test("Scrypt legado continua válido; senha incorreta e hash inválido são rejeitados", async () => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync("SenhaAntiga123", salt, 64).toString("hex");
  const h = `scrypt$${salt}$${hash}`;
  assert.equal(await conferirSenha("SenhaAntiga123", h), true);
  assert.equal(await conferirSenha("Errada", h), false);
  assert.equal(await conferirSenha("x", "texto"), false);
  assert.equal(senhaNovaValida("á".repeat(37)), false);
}); // Define teste.
