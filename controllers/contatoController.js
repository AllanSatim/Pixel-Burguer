// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const Contato = require("../models/ContatoMemoria");
// Define função executável.
async function enviar(req, res) {
  // Extrai dados recebidos.
  const { nome, email, telefone, assunto, mensagem } = req.body || {};
  // Verifica condição lógica.
  if (
    typeof nome !== "string" ||
    !nome.trim() ||
    nome.length > 100 ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof mensagem !== "string" ||
    !mensagem.trim() ||
    mensagem.length > 3000
  )
    return res.status(400).json({ erro: "Confira os dados de contato" });
  // Aguarda resultado assíncrono.
  const id = await Contato.enviar({
    nome: nome.trim(),
    email: email.trim(),
    telefone: String(telefone || "").slice(0, 30),
    assunto: String(assunto || "").slice(0, 100),
    mensagem: mensagem.trim(),
  });
  // Retorna resultado calculado.
  return res
    .status(201)
    .json({
      id,
      mensagem:
        "Mensagem recebida pelo servidor de demonstração. Não foi enviado e-mail.",
    });
  // Encerra bloco atual.
}
// Converte dados JSON.
async function listar(req, res) {
  return res.json(await Contato.listar());
}
// Exporta funcionalidades disponíveis.
module.exports = { enviar, listar };
