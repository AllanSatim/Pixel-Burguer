"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência.
const assert = require("node:assert/strict"); // Importa dependência.
const crypto = require("node:crypto"); // Importa dependência.
const salt = crypto.randomBytes(16).toString("hex"); // Define salt.
const senhaHash = `scrypt$${salt}$${crypto.scryptSync("SenhaTeste123", salt, 64).toString("hex")}`; // Define senhaHash.
const usuarioPath = require.resolve("../models/Usuario"); // Define usuarioPath.
require.cache[usuarioPath] = {
  id: usuarioPath,
  filename: usuarioPath,
  loaded: true,
  exports: {
    buscarPorEmail: async (email) =>
      email === "teste@example.invalid"
        ? { id: 42, nome: "Teste", senhaHash }
        : null,
  },
}; // Atualiza valor.
const auth = require("../controllers/authController"); // Importa dependência.
function resposta() {
  return {
    statusCode: 200,
    status(n) {
      this.statusCode = n;
      return this;
    },
    render(v, d) {
      this.view = v;
      this.dados = d;
      return this;
    },
    redirect(v) {
      this.destino = v;
      return this;
    },
    set() {
      return this;
    },
    json(v) {
      this.body = v;
      return this;
    },
  };
} // Define resposta.
test("conta: senha válida usa ID persistente e não aceita ID enviado pelo cliente", async () => {
  // Define teste.
  const req = {
    body: {
      email: "teste@example.invalid",
      password: "SenhaTeste123",
      numero_mesa: "04",
      id: 99,
      tipo: "admin",
    },
    autenticar(u) {
      this.usuario = u;
    },
  };
  const res = resposta(); // Define req.
  await auth.loginConta(req, res);
  assert.equal(res.destino, "/cardapio");
  assert.equal(req.usuario.identificador, "usuario:42");
  assert.equal(req.usuario.tipo, "cliente");
  assert.equal(req.usuario.id, 42); // Aguarda operação.
  const req2 = {
    ...req,
    body: { ...req.body, password: "errada" },
    usuario: null,
  };
  const r = resposta();
  await auth.loginConta(req2, r);
  assert.equal(r.statusCode, 401);
  assert.equal(req2.usuario, null); // Aguarda operação.
}); // Fecha estrutura.
test("recuperação administrativa não consulta banco sem autorização vinculada ao navegador", async () => {
  // Define teste.
  const req = {
    body: {
      protocolo: crypto.randomUUID(),
      senha: "SenhaForte123!",
      confirmar: "SenhaForte123!",
    },
    csrfToken: "outro",
    app: {
      locals: {
        db: {
          getConnection() {
            assert.fail("não deveria acessar o banco");
          },
        },
      },
    },
  };
  const res = resposta();
  await auth.concluirRecuperacao(req, res);
  assert.equal(res.statusCode, 403); // Aguarda operação.
}); // Fecha estrutura.
test("check-in visitante mantém identificador aleatório, sem permitir elevação de privilégio", () => {
  // Define teste.
  const req = {
    body: { cliente_nome: "Teste", numero_mesa: "02", tipo: "admin", id: 42 },
    autenticar(u) {
      this.usuario = u;
    },
  };
  const res = resposta();
  auth.loginCliente(req, res);
  const id = req.usuario.identificador;
  assert.equal(req.usuario.tipo, "cliente");
  assert.equal(req.usuario.id, undefined);
  auth.loginCliente(req, res);
  assert.notEqual(req.usuario.identificador, id); // Define req.
}); // Fecha estrutura.
test("API de sessão não expõe identificador interno nem hash", () => {
  const r = resposta();
  auth.sessaoAtual(
    {
      usuario: {
        tipo: "cliente",
        nome: "Teste",
        mesa: "01",
        identificador: "privado",
        senhaHash,
      },
    },
    r,
  );
  assert.deepEqual(r.body, {
    usuario: { tipo: "cliente", nome: "Teste", mesa: "01" },
  });
}); // Define teste.
