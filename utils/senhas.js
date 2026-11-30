"use strict"; // Ativa modo estrito.
const crypto = require("node:crypto"); // Importa dependência.
const { promisify } = require("node:util"); // Importa dependência.
const scrypt = promisify(crypto.scrypt); // Define scrypt.
const CUSTO = 12; // Define CUSTO.
function senhaNovaValida(senha, minimo = 8) {
  // Define senhaNovaValida.
  return (
    typeof senha === "string" &&
    senha.length >= minimo &&
    Buffer.byteLength(senha, "utf8") <= 72
  ); // Retorna resultado.
} // Fecha estrutura.
async function gerarHash(senha) {
  // Define gerarHash.
  if (!senhaNovaValida(senha))
    throw new Error(
      "Senha deve ter pelo menos 8 caracteres e no máximo 72 bytes UTF-8.",
    ); // Verifica condição.
  return require("bcryptjs").hash(senha, CUSTO); // Retorna resultado.
} // Fecha estrutura.
async function conferirSenha(senha, armazenado) {
  // Define conferirSenha.
  if (
    typeof senha !== "string" ||
    typeof armazenado !== "string" ||
    Buffer.byteLength(senha, "utf8") > 512
  )
    return false; // Verifica condição.
  if (/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(armazenado)) {
    // Verifica condição.
    if (Buffer.byteLength(senha, "utf8") > 72) return false; // Verifica condição.
    return require("bcryptjs").compare(senha, armazenado); // Retorna resultado.
  } // Fecha estrutura.
  const [tipo, salt, hashHex, extra] = armazenado.split("$"); // Extrai valores.
  if (
    extra !== undefined ||
    tipo !== "scrypt" ||
    !/^[a-f\d]{32}$/i.test(salt || "") ||
    !/^[a-f\d]{128}$/i.test(hashHex || "")
  )
    return false; // Verifica condição.
  const recebido = await scrypt(senha, salt, 64); // Aguarda operação.
  return crypto.timingSafeEqual(recebido, Buffer.from(hashHex, "hex")); // Retorna resultado.
} // Fecha estrutura.
module.exports = { gerarHash, conferirSenha, senhaNovaValida }; // Exporta módulo.
