// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
// Importa módulo necessário.
const { gerarHash, conferirSenha } = require("./utils/senhas");
// Define função callback.
(async () => {
  // Declara variável local.
  const senha = process.argv[2],
    admin = process.argv[3] || "admin";
  // Verifica condição lógica.
  if (typeof senha !== "string" || senha.length < 8) {
    console.error("Use: node definir-admin.js SenhaCom8Caracteres [usuario]");
    process.exitCode = 1;
    return;
  }
  // Declara variável local.
  const arquivo = path.join(__dirname, ".env");
  // Declara variável local.
  const origem = fs.existsSync(arquivo)
    ? fs.readFileSync(arquivo, "utf8")
    : fs.readFileSync(path.join(__dirname, ".env.example"), "utf8");
  // Transforma elementos listados.
  const variaveis = new Map(
    origem
      .split(/\r?\n/)
      .filter((l) => /^\w+=/.test(l))
      .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]),
  );
  // Executa instrução definida.
  variaveis.set("ADMIN_USER", admin);
  variaveis.set("ADMIN_SENHA_HASH", await gerarHash(senha));
  // Verifica condição lógica.
  if (!variaveis.get("SESSION_SECRET"))
    variaveis.set("SESSION_SECRET", crypto.randomBytes(32).toString("hex"));
  // Verifica condição lógica.
  if (fs.existsSync(arquivo)) fs.copyFileSync(arquivo, arquivo + ".bak");
  // Transforma elementos listados.
  fs.writeFileSync(
    arquivo,
    [...variaveis].map(([k, v]) => `${k}=${v}`).join("\n") + "\n",
    { mode: 0o600 },
  );
  // Exibe mensagem diagnóstica.
  console.log(
    "Administrador configurado:",
    admin,
    "| Hash verificado:",
    await conferirSenha(senha, variaveis.get("ADMIN_SENHA_HASH")),
  );
  // Finaliza estrutura atual.
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
