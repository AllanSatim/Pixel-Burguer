"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência do módulo.
const assert = require("node:assert/strict"); // Importa dependência do módulo.
const crypto = require("node:crypto"); // Importa dependência do módulo.
const { csrf, limitar, cabecalhos } = require("../src/middlewares/seguranca"); // Importa dependência do módulo.
const { sessao } = require("../src/middlewares/sessao"); // Importa dependência do módulo.
const { exigirAdminApi } = require("../src/middlewares/auth"); // Importa dependência do módulo.
const { conferirSenha, senhaNovaValida } = require("../src/utils/senhas"); // Importa dependência do módulo.
function resposta() { // Define função resposta.
  // Define valor de resposta.
  return { // Retorna resultado da operação.
    locals: {}, // Define propriedade locals.
    headers: {}, // Define propriedade headers.
    statusCode: 200, // Define propriedade statusCode.
    set(k, v) { // Completa instrução do bloco.
      if (typeof k === "object") Object.assign(this.headers, k); // Verifica condição antes de executar.
      else this.headers[k] = v; // Executa condição alternativa.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    status(n) { // Completa instrução do bloco.
      this.statusCode = n; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    json(v) { // Completa instrução do bloco.
      this.body = v; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    cookie(n, v, o) { // Completa instrução do bloco.
      this.cookieData = { n, v, o }; // Atribui valor à variável.
    }, // Encerra estrutura de código.
    clearCookie(n) { // Completa instrução do bloco.
      this.clear = n; // Atribui valor à variável.
    }, // Encerra estrutura de código.
  }; // Retorna resultado da operação.
} // Encerra estrutura de código.
function pedido(method = "GET", cookie = "", headers = {}, body = {}) { // Define função pedido.
  // Define valor de pedido.
  return { // Retorna resultado da operação.
    method, // Completa instrução do bloco.
    headers: { cookie, ...headers }, // Define propriedade headers.
    body, // Completa instrução do bloco.
    protocol: "http", // Define propriedade protocol.
    ip: "127.0.0.1", // Define propriedade ip.
    get(n) { // Completa instrução do bloco.
      return n.toLowerCase() === "host" // Retorna resultado da operação.
        ? "localhost:3000" // Continua avaliação da expressão.
        : this.headers[n.toLowerCase()]; // Continua avaliação da expressão.
    }, // Encerra estrutura de código.
  }; // Retorna resultado da operação.
} // Encerra estrutura de código.
test("CSRF: token assinado, HttpOnly, formulário e API válidos; rejeita ausência, falsificação e origem externa", () => { // Declara cenário de teste.
  // Define valor de teste.
  const res = resposta(); // Inicializa variável res.
  let passou = 0; // Inicializa variável passou.
  csrf(pedido(), res, () => passou++); // Define função de retorno.
  assert.equal(passou, 1); // Confere resultado do teste.
  assert.equal(res.cookieData.o.httpOnly, true); // Define valor de res.
  const { n, v } = res.cookieData; // Extrai valores da estrutura.
  const cookie = `${n}=${v}`; // Extrai valores.
  for (const [h, b] of [ // Percorre elementos da coleção.
    [{ "x-csrf-token": v }, {}], // Completa instrução do bloco.
    [{}, { _csrf: v }], // Completa instrução do bloco.
  ]) { // Completa instrução do bloco.
    const r = resposta(); // Inicializa variável r.
    csrf(pedido("POST", cookie, h, b), r, () => passou++); // Define função de retorno.
    assert.equal(r.statusCode, 200); // Confere resultado do teste.
  } // Percorre elementos.
  for (const [c, h, b] of [ // Percorre elementos da coleção.
    [cookie, {}, {}], // Completa instrução do bloco.
    [cookie, { "x-csrf-token": "falso" }, {}], // Completa instrução do bloco.
    [cookie, { "x-csrf-token": v, origin: "https://externo.example" }, {}], // Completa instrução do bloco.
    [ // Completa instrução do bloco.
      `${n}=${"a".repeat(64)}.${"b".repeat(64)}`, // Define valor textual.
      { "x-csrf-token": `${"a".repeat(64)}.${"b".repeat(64)}` }, // Completa instrução do bloco.
      {}, // Completa instrução do bloco.
    ], // Encerra estrutura de código.
  ]) { // Completa instrução do bloco.
    const r = resposta(); // Inicializa variável r.
    csrf(pedido("POST", c, h, b), r, () => assert.fail("CSRF aceito")); // Confere resultado do teste.
    assert.equal(r.statusCode, 403); // Confere resultado do teste.
  } // Percorre elementos.
  assert.equal(passou, 3); // Confere resultado.
}); // Encerra estrutura de código.
test("limite de tentativas: 10 passam, 11ª recebe 429 e janela expira", () => { // Declara cenário de teste.
  // Define valor de teste.
  let agora = 0; // Inicializa variável agora.
  const mw = limitar({ max: 10, janelaMs: 900000, agora: () => agora }); // Inicializa variável mw.
  let passou = 0; // Define valor de agora.
  for (let i = 0; i < 10; i++) mw(pedido(), resposta(), () => passou++); // Percorre elementos.
  const r = resposta(); // Inicializa variável r.
  mw(pedido(), r, () => assert.fail()); // Confere resultado do teste.
  assert.equal(r.statusCode, 429); // Confere resultado do teste.
  assert.equal(r.headers["Retry-After"], "900"); // Define valor de r.
  agora = 900000; // Atribui valor à variável.
  mw(pedido(), resposta(), () => passou++); // Define função de retorno.
  assert.equal(passou, 11); // Atualiza valor da variável.
}); // Encerra estrutura de código.
test("sessão: cookie malformado não causa 500; autenticação rotaciona e logout invalida", () => { // Declara cenário de teste.
  // Define valor de teste.
  const req = pedido("GET", "pixel.sid=%ZZ"); // Inicializa variável req.
  const res = resposta(); // Inicializa variável res.
  sessao(req, res, () => {}); // Define função de retorno.
  assert.equal(req.usuario, undefined); // Define valor de req.
  req.autenticar({ tipo: "admin", nome: "Teste" }); // Completa instrução do bloco.
  const primeiro = res.cookieData.v; // Continua instrução em execução.
  assert.equal(res.cookieData.o.httpOnly, true); // Confere resultado do teste.
  req.autenticar({ tipo: "admin", nome: "Teste" }); // Completa instrução do bloco.
  const segundo = res.cookieData.v; // Inicializa variável segundo.
  assert.notEqual(primeiro, segundo); // Confere resultado.
  const a = pedido("GET", `pixel.sid=${primeiro}`); // Inicializa variável a.
  sessao(a, resposta(), () => {}); // Define função de retorno.
  assert.equal(a.usuario, undefined); // Define valor de a.
  const b = pedido("GET", `pixel.sid=${segundo}`); // Inicializa variável b.
  sessao(b, resposta(), () => {}); // Define função de retorno.
  assert.equal(b.usuario.tipo, "admin"); // Confere resultado do teste.
  b.encerrarSessao(); // Define valor de b.
  const c = pedido("GET", `pixel.sid=${segundo}`); // Inicializa variável c.
  sessao(c, resposta(), () => {}); // Define função de retorno.
  assert.equal(c.usuario, undefined); // Define valor de c.
}); // Encerra estrutura de código.
test("API administrativa rejeita visitante e cliente e aceita admin", () => { // Declara cenário de teste.
  // Define valor de teste.
  for (const usuario of [undefined, { tipo: "cliente" }]) { // Percorre elementos da coleção.
    const r = resposta(); // Inicializa variável r.
    exigirAdminApi({ usuario }, r, () => assert.fail()); // Confere resultado do teste.
    assert.equal(r.statusCode, 403); // Confere resultado do teste.
  } // Percorre elementos.
  let ok = false; // Inicializa variável ok.
  exigirAdminApi({ usuario: { tipo: "admin" } }, resposta(), () => (ok = true)); // Define função de retorno.
  assert.ok(ok); // Define valor de ok.
}); // Encerra estrutura de código.
test("cabeçalhos impedem framing e execução de scripts externos/inline", () => { // Declara cenário de teste.
  const r = resposta(); // Inicializa variável r.
  cabecalhos({}, r, () => {}); // Define função de retorno.
  assert.equal(r.headers["X-Frame-Options"], "DENY"); // Confere resultado do teste.
  assert.match(r.headers["Content-Security-Policy"], /script-src 'self';/); // Confere resultado do teste.
}); // Define valor de teste.
test("Scrypt legado continua válido; senha incorreta e hash inválido são rejeitados", async () => { // Declara cenário de teste.
  const salt = crypto.randomBytes(16).toString("hex"); // Inicializa variável salt.
  const hash = crypto.scryptSync("SenhaAntiga123", salt, 64).toString("hex"); // Inicializa variável hash.
  const h = `scrypt$${salt}$${hash}`; // Inicializa variável h.
  assert.equal(await conferirSenha("SenhaAntiga123", h), true); // Confere resultado do teste.
  assert.equal(await conferirSenha("Errada", h), false); // Confere resultado do teste.
  assert.equal(await conferirSenha("x", "texto"), false); // Confere resultado do teste.
  assert.equal(senhaNovaValida("á".repeat(37)), false); // Confere resultado do teste.
}); // Define valor de teste.
