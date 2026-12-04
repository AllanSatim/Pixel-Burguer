"use strict"; // Ativa modo estrito.
const test = require("node:test"); // Importa dependência do módulo.
const assert = require("node:assert/strict"); // Importa dependência do módulo.
const { gerarHash, conferirSenha } = require("../src/utils/senhas"); // Importa dependência do módulo.
test("bcrypt: custo 12, salt diferente, senha correta e incorreta, limite de 72 bytes", async () => { // Declara cenário de teste.
  // Define valor de teste.
  const a = await gerarHash("SenhaForte123!"), // Inicializa variável a.
    b = await gerarHash("SenhaForte123!"); // Aguarda conclusão da operação.
  assert.match(a, /^\$2[aby]\$12\$/); // Confere resultado do teste.
  assert.notEqual(a, b); // Confere resultado do teste.
  assert.equal(await conferirSenha("SenhaForte123!", a), true); // Confere resultado do teste.
  assert.equal(await conferirSenha("errada", a), false); // Confere resultado do teste.
  await assert.rejects(gerarHash("á".repeat(37))); // Confere resultado.
}); // Encerra estrutura de código.
