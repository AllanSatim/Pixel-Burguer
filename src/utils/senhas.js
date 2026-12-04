"use strict"; // Ativa modo estrito.
const crypto = require("node:crypto"); // Importa dependência do módulo.
const { promisify } = require("node:util"); // Importa dependência do módulo.
const scrypt = promisify(crypto.scrypt); // Define valor de scrypt.
const CUSTO = 12; // Define valor de CUSTO.
function senhaNovaValida(senha, minimo = 8) { // Define função senhaNovaValida.
  // Define valor de senhaNovaValida.
  return ( // Retorna resultado da operação.
    typeof senha === "string" && // Continua avaliação da expressão.
    senha.length >= minimo && // Continua avaliação da expressão.
    Buffer.byteLength(senha, "utf8") <= 72 // Atribui valor à variável.
  ); // Retorna resultado da operação.
} // Encerra estrutura de código.
async function gerarHash(senha) { // Define função gerarHash.
  // Define valor de gerarHash.
  if (!senhaNovaValida(senha)) // Verifica condição antes de executar.
    throw new Error( // Interrompe operação com erro.
      "Senha deve ter pelo menos 8 caracteres e no máximo 72 bytes UTF-8.", // Define valor textual.
    ); // Verifica condição de execução.
  return require("bcryptjs").hash(senha, CUSTO); // Retorna resultado da operação.
} // Encerra estrutura de código.
async function conferirSenha(senha, armazenado) { // Define função conferirSenha.
  // Define valor de conferirSenha.
  if ( // Verifica condição antes de executar.
    typeof senha !== "string" || // Continua avaliação da expressão.
    typeof armazenado !== "string" || // Continua avaliação da expressão.
    Buffer.byteLength(senha, "utf8") > 512 // Completa instrução do bloco.
  ) // Encerra estrutura de código.
    return false; // Verifica condição de execução.
  if (/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(armazenado)) { // Verifica condição antes de executar.
    // Verifica condição de execução.
    if (Buffer.byteLength(senha, "utf8") > 72) return false; // Verifica condição de execução.
    return require("bcryptjs").compare(senha, armazenado); // Retorna resultado da operação.
  } // Encerra estrutura de código.
  const [tipo, salt, hashHex, extra] = armazenado.split("$"); // Extrai valores.
  if ( // Verifica condição antes de executar.
    extra !== undefined || // Continua avaliação da expressão.
    tipo !== "scrypt" || // Continua avaliação da expressão.
    !/^[a-f\d]{32}$/i.test(salt || "") || // Continua avaliação da expressão.
    !/^[a-f\d]{128}$/i.test(hashHex || "") // Continua avaliação da expressão.
  ) // Encerra estrutura de código.
    return false; // Verifica condição de execução.
  const recebido = await scrypt(senha, salt, 64); // Aguarda conclusão da operação.
  return crypto.timingSafeEqual(recebido, Buffer.from(hashHex, "hex")); // Retorna resultado da operação.
} // Encerra estrutura de código.
module.exports = { gerarHash, conferirSenha, senhaNovaValida }; // Exporta módulo.
