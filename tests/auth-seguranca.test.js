"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência do módulo.
const assert = require("node:assert/strict"); // Importa dependência do módulo.
const crypto = require("node:crypto"); // Importa dependência do módulo.
const salt = crypto.randomBytes(16).toString("hex"); // Define valor de salt.
const senhaHash = `scrypt$${salt}$${crypto.scryptSync("SenhaTeste123", salt, 64).toString("hex")}`; // Define valor de senhaHash.
const usuarioPath = require.resolve("../src/models/Usuario"); // Define valor de usuarioPath.
require.cache[usuarioPath] = { // Atribui valor à variável.
  id: usuarioPath, // Define propriedade id.
  filename: usuarioPath, // Define propriedade filename.
  loaded: true, // Define propriedade loaded.
  exports: { // Define propriedade exports.
    buscarPorEmail: async (email) => // Define propriedade buscarPorEmail.
      email === "teste@example.invalid" // Atribui valor à variável.
        ? { id: 42, nome: "Teste", senhaHash } // Continua avaliação da expressão.
        : null, // Continua avaliação da expressão.
  }, // Encerra estrutura de código.
}; // Atualiza valor da variável.
const auth = require("../src/controllers/authController"); // Importa dependência do módulo.
function resposta() { // Define função resposta.
  return { // Retorna resultado da operação.
    statusCode: 200, // Define propriedade statusCode.
    status(n) { // Completa instrução do bloco.
      this.statusCode = n; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    render(v, d) { // Completa instrução do bloco.
      this.view = v; // Atribui valor à variável.
      this.dados = d; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    redirect(v) { // Completa instrução do bloco.
      this.destino = v; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    set() { // Completa instrução do bloco.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
    json(v) { // Completa instrução do bloco.
      this.body = v; // Atribui valor à variável.
      return this; // Retorna resultado da operação.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
} // Define valor de resposta.
test("conta: senha válida usa ID persistente e não aceita ID enviado pelo cliente", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const req = { // Inicializa variável req.
    body: { // Define propriedade body.
      email: "teste@example.invalid", // Define propriedade email.
      password: "SenhaTeste123", // Define propriedade password.
      numero_mesa: "04", // Define propriedade numero_mesa.
      id: 99, // Define propriedade id.
      tipo: "admin", // Define propriedade tipo.
    }, // Encerra estrutura de código.
    autenticar(u) { // Completa instrução do bloco.
      this.usuario = u; // Atribui valor à variável.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const res = resposta(); // Define valor de req.
  await auth.loginConta(req, res); // Aguarda conclusão da operação.
  assert.equal(res.destino, "/cardapio"); // Confere resultado do teste.
  assert.equal(req.usuario.identificador, "usuario:42"); // Confere resultado do teste.
  assert.equal(req.usuario.tipo, "cliente"); // Confere resultado do teste.
  assert.equal(req.usuario.id, 42); // Aguarda conclusão da operação.
  const req2 = { // Inicializa variável req2.
    ...req, // Encadeia método da expressão.
    body: { ...req.body, password: "errada" }, // Define propriedade body.
    usuario: null, // Define propriedade usuario.
  }; // Encerra estrutura de código.
  const r = resposta(); // Inicializa variável r.
  await auth.loginConta(req2, r); // Aguarda conclusão da operação.
  assert.equal(r.statusCode, 401); // Confere resultado do teste.
  assert.equal(req2.usuario, null); // Aguarda conclusão da operação.
}); // Encerra estrutura de código.
test("recuperação administrativa não consulta banco sem autorização vinculada ao navegador", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const req = { // Inicializa variável req.
    body: { // Define propriedade body.
      protocolo: crypto.randomUUID(), // Define propriedade protocolo.
      senha: "SenhaForte123!", // Define propriedade senha.
      confirmar: "SenhaForte123!", // Define propriedade confirmar.
    }, // Encerra estrutura de código.
    csrfToken: "outro", // Define propriedade csrfToken.
    app: { // Define propriedade app.
      locals: { // Define propriedade locals.
        db: { // Define propriedade db.
          getConnection() { // Completa instrução do bloco.
            assert.fail("não deveria acessar o banco"); // Confere resultado do teste.
          }, // Encerra estrutura de código.
        }, // Encerra estrutura de código.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const res = resposta(); // Inicializa variável res.
  await auth.concluirRecuperacao(req, res); // Aguarda conclusão da operação.
  assert.equal(res.statusCode, 403); // Aguarda conclusão da operação.
}); // Encerra estrutura de código.
test("check-in visitante mantém identificador aleatório, sem permitir elevação de privilégio", () => { // Declara cenário de teste.
  // Define valor de teste.
  const req = { // Inicializa variável req.
    body: { cliente_nome: "Teste", numero_mesa: "02", tipo: "admin", id: 42 }, // Define propriedade body.
    autenticar(u) { // Completa instrução do bloco.
      this.usuario = u; // Atribui valor à variável.
    }, // Encerra estrutura de código.
  }; // Encerra estrutura de código.
  const res = resposta(); // Inicializa variável res.
  auth.loginCliente(req, res); // Completa instrução do bloco.
  const id = req.usuario.identificador; // Inicializa variável id.
  assert.equal(req.usuario.tipo, "cliente"); // Confere resultado do teste.
  assert.equal(req.usuario.id, undefined); // Confere resultado do teste.
  auth.loginCliente(req, res); // Completa instrução do bloco.
  assert.notEqual(req.usuario.identificador, id); // Define valor de req.
}); // Encerra estrutura de código.
test("API de sessão não expõe identificador interno nem hash", () => { // Declara cenário de teste.
  const r = resposta(); // Inicializa variável r.
  auth.sessaoAtual( // Completa instrução do bloco.
    { // Completa instrução do bloco.
      usuario: { // Define propriedade usuario.
        tipo: "cliente", // Define propriedade tipo.
        nome: "Teste", // Define propriedade nome.
        mesa: "01", // Define propriedade mesa.
        identificador: "privado", // Define propriedade identificador.
        senhaHash, // Completa instrução do bloco.
      }, // Encerra estrutura de código.
    }, // Encerra estrutura de código.
    r, // Completa instrução do bloco.
  ); // Encerra estrutura de código.
  assert.deepEqual(r.body, { // Confere resultado do teste.
    usuario: { tipo: "cliente", nome: "Teste", mesa: "01" }, // Define propriedade usuario.
  }); // Encerra estrutura de código.
}); // Define valor de teste.
