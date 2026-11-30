"use strict"; // Ativa modo estrito.
const fs = require("node:fs"); // Importa módulo necessário.
const path = require("node:path"); // Importa dependência.
const crypto = require("node:crypto"); // Importa dependência.
const { gerarHash, conferirSenha, senhaNovaValida } = require("./utils/senhas"); // Importa módulo necessário.
(async () => {
  // Define função callback.
  const senha = process.argv[2], // Declara variável local.
    admin = process.argv[3] || "admin"; // Atualiza valor.
  if (!senhaNovaValida(senha, 12)) {
    // Verifica condição lógica.
    console.error("Use: node definir-admin.js SenhaCom12Caracteres [usuario]"); // Registra diagnóstico.
    process.exitCode = 1; // Atualiza valor.
    return; // Retorna resultado.
  } // Fecha estrutura.
  const arquivo = path.join(__dirname, ".env"); // Declara variável local.
  const origem = fs.existsSync(arquivo) // Declara variável local.
    ? fs.readFileSync(arquivo, "utf8") // Seleciona valor.
    : fs.readFileSync(path.join(__dirname, ".env.example"), "utf8"); // Seleciona valor.
  const variaveis = new Map( // Transforma elementos listados.
    origem // Continua instrução.
      .split(/\r?\n/) // Encadeia split.
      .filter((l) => /^\w+=/.test(l)) // Filtra elementos.
      .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]), // Transforma elementos.
  ); // Fecha estrutura.
  variaveis.set("ADMIN_USER", admin); // Executa instrução definida.
  variaveis.set("ADMIN_SENHA_HASH", await gerarHash(senha)); // Define valor.
  if (!variaveis.get("SESSION_SECRET"))
    // Verifica condição lógica.
    variaveis.set("SESSION_SECRET", crypto.randomBytes(32).toString("hex")); // Define valor.
  fs.writeFileSync(
    // Transforma elementos listados.
    arquivo, // Continua instrução.
    [...variaveis].map(([k, v]) => `${k}=${v}`).join("\n") + "\n", // Transforma elementos.
    { mode: 0o600 }, // Continua instrução.
  ); // Fecha estrutura.
  console.log(
    // Exibe mensagem diagnóstica.
    "Administrador configurado:", // Define texto.
    admin, // Continua instrução.
    "| Hash verificado:", // Define texto.
    await conferirSenha(senha, variaveis.get("ADMIN_SENHA_HASH")), // Consulta valor.
  ); // Fecha estrutura.
})().catch((e) => {
  // Finaliza estrutura atual.
  console.error(e); // Registra diagnóstico.
  process.exitCode = 1; // Atualiza valor.
}); // Fecha estrutura.
