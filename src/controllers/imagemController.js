'use strict'; // Ativa modo estrito.
const { randomUUID } = require('node:crypto'); // Importa módulo node:crypto.
const fs = require('node:fs/promises'); // Importa módulo node:fs/promises.
const path = require('node:path'); // Importa módulo node:path.
const LIMITE = 5 * 1024 * 1024; // Inicializa variável LIMITE.
const PASTA = path.join(__dirname, '../../public/images/uploads'); // Inicializa variável PASTA.

// Confere o formato pelos bytes, não pelo nome enviado pelo navegador.
function formatoImagem(bytes) { // Define função formatoImagem.
  if (!Buffer.isBuffer(bytes) || bytes.length < 16 || bytes.length > LIMITE) return null; // Verifica condição antes de executar.
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) && // Verifica condição antes de executar.
      bytes.length >= 45 && bytes.toString('ascii', 12, 16) === 'IHDR' && // Continua avaliação da expressão.
      bytes.toString('ascii', bytes.length - 8, bytes.length - 4) === 'IEND' && // Continua avaliação da expressão.
      bytes.readUInt32BE(16) > 0 && bytes.readUInt32BE(20) > 0) return 'png'; // Continua avaliação da expressão.
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 && // Verifica condição antes de executar.
      bytes[bytes.length - 2] === 255 && bytes[bytes.length - 1] === 217) return 'jpg'; // Continua avaliação da expressão.
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP' && // Verifica condição antes de executar.
      bytes.readUInt32LE(4) + 8 === bytes.length && // Continua avaliação da expressão.
      ['VP8 ', 'VP8L', 'VP8X'].includes(bytes.toString('ascii', 12, 16))) return 'webp'; // Completa instrução do bloco.
  return null; // Retorna resultado da operação.
} // Encerra estrutura de código.

function criarImagemController(pasta = PASTA) { // Define função criarImagemController.
  return async function salvarImagem(req, res) { // Retorna resultado da operação.
    const bytes = req.body; // Inicializa variável bytes.
    const extensao = formatoImagem(bytes); // Inicializa variável extensao.
    const tipos = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' }; // Inicializa variável tipos.
    if (!extensao || req.get('content-type')?.split(';')[0].trim().toLowerCase() !== tipos[extensao]) { // Verifica condição antes de executar.
      return res.status(415).json({ erro: 'Envie uma imagem JPG, PNG ou WEBP válida (até 5 MB).' }); // Envia resposta em JSON.
    } // Encerra estrutura de código.
    try { // Inicia operação protegida.
      await fs.mkdir(pasta, { recursive: true }); // Aguarda conclusão da operação.
      const nome = `${randomUUID()}.${extensao}`; // Inicializa variável nome.
      await fs.writeFile(path.join(pasta, nome), bytes, { flag: 'wx' }); // Aguarda conclusão da operação.
      return res.status(201).json({ imagem: `/images/uploads/${nome}` }); // Envia resposta em JSON.
    } catch (erro) { // Trata falha da operação.
      console.error('Falha ao salvar imagem:', erro.code || erro.name); // Registra mensagem no terminal.
      return res.status(500).json({ erro: 'Não foi possível salvar a imagem.' }); // Envia resposta em JSON.
    } // Encerra estrutura de código.
  }; // Encerra estrutura de código.
} // Encerra estrutura de código.
module.exports = { criarImagemController, formatoImagem, LIMITE }; // Exporta funcionalidades do módulo.
