'use strict'; // Ativa modo estrito.
const { test } = require('node:test'); // Importa módulo node:test.
const assert = require('node:assert/strict'); // Importa módulo node:assert/strict.
const fs = require('node:fs/promises'); // Importa módulo node:fs/promises.
const os = require('node:os'); // Importa módulo node:os.
const path = require('node:path'); // Importa módulo node:path.
const express = require('express'); // Importa módulo express.
const { csrf } = require('../src/middlewares/seguranca'); // Importa módulo ../src/middlewares/seguranca.
const { criarRotasImagens } = require('../src/routes/imagens'); // Importa módulo ../src/routes/imagens.
const { formatoImagem, LIMITE } = require('../src/controllers/imagemController'); // Importa módulo ../src/controllers/imagemController.
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aA5sAAAAASUVORK5CYII=', 'base64'); // Inicializa variável png.

const jpeg = Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAACAAIDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDn6KKK8Y/ST//Z', 'base64'); // Carrega foto de teste JPEG.
const webp = Buffer.from('UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoCAAIAAoBCJaACdLoB+AADsAD+73bX/hVuGIZqv/vYL7sF92C/1sAA', 'base64'); // Carrega foto de teste WEBP.

test('assinatura aceita PNG e rejeita conteúdo não permitido', () => { // Declara cenário de teste.
  assert.equal(formatoImagem(png), 'png');
  assert.equal(formatoImagem(jpeg), 'jpg'); // Confere assinatura de JPEG.
  assert.equal(formatoImagem(webp), 'webp'); // Confere assinatura de WEBP. // Confere resultado do teste.
  assert.equal(formatoImagem(Buffer.from('<svg><script>alert(1)</script></svg>')), null); // Confere resultado do teste.
  assert.equal(formatoImagem(Buffer.alloc(LIMITE + 1)), null); // Confere resultado do teste.
}); // Encerra estrutura de código.

test('upload exige admin e CSRF, valida bytes e disponibiliza arquivo persistido', async () => { // Declara cenário de teste.
  const pasta = await fs.mkdtemp(path.join(os.tmpdir(), 'pixel-imagem-')); // Inicializa variável pasta.
  const app = express(); // Inicializa variável app.
  app.use('/images/uploads', express.static(pasta)); // Registra middleware ou rota.
  app.use((req, res, next) => { // Registra middleware ou rota.
    req.usuario = req.get('x-teste-admin') === '1' ? { tipo: 'admin' } : { tipo: 'cliente' }; // Atribui valor à variável.
    next(); // Completa instrução do bloco.
  }); // Encerra estrutura de código.
  app.use(csrf); // Registra middleware ou rota.
  app.get('/token', (req, res) => res.json({ token: req.csrfToken })); // Envia resposta em JSON.
  app.use('/api/imagens', criarRotasImagens(pasta)); // Registra middleware ou rota.
  app.use((err, req, res, next) => res.status(err.status || 500).json({ erro: err.type })); // Registra middleware ou rota.
  const servidor = await new Promise(resolve => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); }); // Inicializa variável servidor.
  const base = `http://127.0.0.1:${servidor.address().port}`; // Inicializa variável base.
  try { // Inicia operação protegida.
    const inicial = await fetch(base + '/token'); // Envia requisição HTTP.
    const cookie = inicial.headers.get('set-cookie').split(';')[0]; // Inicializa variável cookie.
    const { token } = await inicial.json(); // Processa dados em JSON.
    const enviar = (bytes, tipo = 'image/png', admin = true, autorizado = true) => fetch(base + '/api/imagens', { // Envia requisição HTTP.
      method: 'POST', headers: { cookie, 'content-type': tipo, ...(admin ? { 'x-teste-admin': '1' } : {}), ...(autorizado ? { 'x-csrf-token': token } : {}) }, body: bytes, // Define propriedade method.
    }); // Encerra estrutura de código.
    assert.equal((await enviar(png, 'image/png', false)).status, 403); // Confere resultado do teste.
    assert.equal((await enviar(png, 'image/png', true, false)).status, 403); // Confere resultado do teste.
    assert.equal((await enviar(Buffer.from('<script>alert(1)</script>'))).status, 415); // Confere resultado do teste.
    assert.equal((await enviar(png, 'image/jpeg')).status, 415); // Confere resultado do teste.
    assert.equal((await enviar(Buffer.alloc(LIMITE + 1))).status, 413); // Confere resultado do teste.
    assert.deepEqual(await fs.readdir(pasta), []); // Confere resultado do teste.
    const res = await enviar(png); // Inicializa variável res.
    assert.equal(res.status, 201); // Confere resultado do teste.
    const { imagem } = await res.json(); // Envia resposta em JSON.
    assert.match(imagem, /^\/images\/uploads\/[a-f0-9-]+\.png$/); // Confere resultado do teste.
    assert.deepEqual(await fs.readFile(path.join(pasta, path.basename(imagem))), png); // Confere resultado do teste.
    const foto = await fetch(base + imagem); // Envia requisição HTTP.
    assert.equal(foto.status, 200); // Confere resultado do teste.
    assert.deepEqual(Buffer.from(await foto.arrayBuffer()), png);
    for (const [bytes, tipo] of [[jpeg, 'image/jpeg'], [webp, 'image/webp']]) { // Percorre formatos de imagem.
      const upload = await enviar(bytes, tipo); // Envia foto ao servidor.
      assert.equal(upload.status, 201); // Confere sucesso do upload.
      const { imagem: caminho } = await upload.json(); // Obtém endereço da foto.
      const arquivo = await fetch(base + caminho); // Consulta foto armazenada.
      assert.equal(arquivo.status, 200); // Confere acesso à foto.
      assert.deepEqual(Buffer.from(await arquivo.arrayBuffer()), bytes); // Confere bytes originais preservados.
    } // Encerra laço de formatos. // Confere resultado do teste.
  } finally { // Executa limpeza da operação.
    await new Promise(resolve => servidor.close(resolve)); // Aguarda conclusão da operação.
    await fs.rm(pasta, { recursive: true, force: true }); // Aguarda conclusão da operação.
  } // Encerra estrutura de código.
}); // Encerra estrutura de código.
