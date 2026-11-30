"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência.
const assert = require("node:assert/strict"); // Importa dependência.
const { gerarHash, conferirSenha } = require("../utils/senhas"); // Importa dependência.
test("bcrypt: custo 12, salt diferente, senha correta e incorreta, limite de 72 bytes", async () => {
  // Define teste.
  const a = await gerarHash("SenhaForte123!"),
    b = await gerarHash("SenhaForte123!"); // Aguarda operação.
  assert.match(a, /^\$2[aby]\$12\$/);
  assert.notEqual(a, b);
  assert.equal(await conferirSenha("SenhaForte123!", a), true);
  assert.equal(await conferirSenha("errada", a), false);
  await assert.rejects(gerarHash("á".repeat(37))); // Confere resultado.
}); // Fecha estrutura.
