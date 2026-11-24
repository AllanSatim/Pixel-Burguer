// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const crypto = require("node:crypto");
// Importa módulo necessário.
const { promisify } = require("node:util");
// Declara variável local.
const scrypt = promisify(crypto.scrypt);
// Define função executável.
async function gerarHash(senha) {
  // Declara variável local.
  const salt = crypto.randomBytes(16).toString("hex");
  // Aguarda resultado assíncrono.
  const hash = await scrypt(senha, salt, 64);
  // Retorna resultado calculado.
  return `scrypt$${salt}$${hash.toString("hex")}`;
  // Encerra bloco atual.
}
// Define função executável.
async function conferirSenha(senha, armazenado) {
  // Verifica condição lógica.
  if (typeof senha !== "string" || typeof armazenado !== "string") return false;
  // Declara variável local.
  const [tipo, salt, hashHex] = armazenado.split("$");
  // Verifica condição lógica.
  if (
    tipo !== "scrypt" ||
    !/^[a-f\d]{32}$/i.test(salt || "") ||
    !/^[a-f\d]{128}$/i.test(hashHex || "")
  )
    return false;
  // Aguarda resultado assíncrono.
  const recebido = await scrypt(senha, salt, 64);
  // Retorna resultado calculado.
  return crypto.timingSafeEqual(recebido, Buffer.from(hashHex, "hex"));
  // Encerra bloco atual.
}
// Exporta funcionalidades disponíveis.
module.exports = { gerarHash, conferirSenha };
