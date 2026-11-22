// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const crypto = require("node:crypto");
// Importa módulo necessário.
const Usuario = require("../models/Usuario");
// Importa módulo necessário.
const { gerarHash, conferirSenha } = require("../utils/senhas");
// Define função executável.
function limpa(v) {
  return typeof v === "string" ? v.trim() : "";
}
// Define código HTTP.
function voltar(res, url, msg, codigo = 400) {
  return res
    .status(codigo)
    .send(
      `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Pixel Burguer</title><link rel="stylesheet" href="/css/style.css"><main style="max-width:600px;margin:80px auto;padding:35px"><h1>Pixel Burguer</h1><p>${msg}</p><a href="${url}" class="btn btn-primary">Voltar</a></main></html>`,
    );
}
// Autentica usuário informado.
function loginCliente(req, res) {
  // Extrai dados recebidos.
  const nome = limpa(req.body.cliente_nome),
    mesa = limpa(req.body.numero_mesa);
  // Verifica condição lógica.
  if (!nome || !mesa || nome.length > 60 || mesa.length > 25)
    return voltar(res, "/login", "Informe seu nome e sua mesa.");
  // Executa instrução definida.
  req.autenticar({
    tipo: "cliente",
    nome,
    mesa,
    identificador: crypto.randomUUID(),
  });
  // Retorna resultado calculado.
  return res.redirect("/cardapio");
  // Encerra bloco atual.
}
// Autentica usuário informado.
async function loginAdmin(req, res) {
  // Extrai dados recebidos.
  const nome = limpa(req.body.admin_user),
    senha = req.body.admin_password;
  // Verifica condição lógica.
  if (!nome || typeof senha !== "string")
    return voltar(res, "/login?erro=admin", "Preencha usuário e senha.", 401);
  // Inicia execução protegida.
  try {
    // Verifica condição lógica.
    if (
      nome !== process.env.ADMIN_USER ||
      !(await conferirSenha(senha, process.env.ADMIN_SENHA_HASH || ""))
    )
      return voltar(
        res,
        "/login?erro=admin",
        "Usuário ou senha incorretos. Configure o admin usando node definir-admin.js.",
        401,
      );
    // Redireciona página solicitada.
    req.autenticar({
      tipo: "admin",
      nome: "Administrador",
      identificador: "admin",
    });
    return res.redirect("/admin");
    // Trata falha encontrada.
  } catch (err) {
    console.error("Falha no login admin:", err);
    return voltar(res, "/login", "Erro no login.", 500);
  }
  // Encerra bloco atual.
}
// Cria registro novo.
async function cadastrar(req, res) {
  // Extrai dados recebidos.
  const nome = limpa(req.body.fullname),
    email = limpa(req.body.email).toLowerCase(),
    telefone = limpa(req.body.phone);
  // Extrai dados recebidos.
  const senha = req.body.password,
    confirmacao = req.body.confirm_password;
  // Verifica condição lógica.
  if (
    !nome ||
    nome.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !telefone ||
    typeof senha !== "string" ||
    senha.length < 8 ||
    senha !== confirmacao ||
    !req.body.terms
  )
    // Retorna resultado calculado.
    return voltar(
      res,
      "/cadastro",
      "Preencha os campos corretamente e use uma senha de pelo menos 8 caracteres.",
    );
  // Inicia execução protegida.
  try {
    // Verifica condição lógica.
    if (await Usuario.buscarPorEmail(email))
      return voltar(res, "/cadastro", "Esse e-mail já está cadastrado.", 409);
    // Executa operação assíncrona.
    await Usuario.criar({
      nome,
      email,
      telefone,
      senhaHash: await gerarHash(senha),
    });
    // Retorna resultado calculado.
    return voltar(
      res,
      "/login",
      "Cadastro realizado! Para fazer pedidos na mesa, informe seu nome e o número da mesa.",
      201,
    );
    // Trata falha encontrada.
  } catch (e) {
    console.error("Falha no cadastro:", e);
    return voltar(
      res,
      "/cadastro",
      "Não foi possível realizar o cadastro.",
      500,
    );
  }
  // Encerra bloco atual.
}
// Define função executável.
async function recuperarSenha(req, res) {
  // Verifica condição lógica.
  if (process.env.DATA_MODE === "mysql")
    return voltar(
      res,
      "/recuperar-senha",
      "Redefinição de senha aguarda integração com o banco e o serviço de e-mail.",
      501,
    );
  // Extrai dados recebidos.
  const email = limpa(req.body.email).toLowerCase();
  // Verifica condição lógica.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return voltar(res, "/recuperar-senha", "Informe um e-mail válido.");
  // Aguarda resultado assíncrono.
  const usuario = await Usuario.buscarPorEmail(email);
  // Verifica condição lógica.
  if (usuario) {
    const token = crypto.randomBytes(24).toString("hex");
    await Usuario.salvarTokenRecuperacao(
      usuario.id,
      token,
      new Date(Date.now() + 60 * 60 * 1000),
    );
    console.log(
      `[DEMO] Link de redefinição (não enviado por e-mail): http://localhost:${process.env.PORT || 3000}/redefinir-senha/${token}`,
    );
  }
  // Retorna resultado calculado.
  return voltar(
    res,
    "/login",
    "Solicitação recebida. Em demonstração, a URL de redefinição é exibida no terminal do servidor. Nenhum e-mail foi enviado.",
    200,
  );
  // Encerra bloco atual.
}
// Define função executável.
async function redefinirSenha(req, res) {
  // Extrai dados recebidos.
  const token = req.params.token,
    usuario = await Usuario.buscarPorToken?.(token);
  // Verifica condição lógica.
  if (!usuario)
    return voltar(res, "/recuperar-senha", "Link inválido ou expirado.", 400);
  // Extrai dados recebidos.
  const senha = req.body.senha,
    confirmar = req.body.confirmar;
  // Verifica condição lógica.
  if (typeof senha !== "string" || senha.length < 8 || senha !== confirmar)
    return voltar(
      res,
      "/recuperar-senha",
      "Use senha de pelo menos 8 caracteres e confirme corretamente.",
    );
  // Executa operação assíncrona.
  await Usuario.atualizarSenha(usuario.id, await gerarHash(senha));
  // Retorna resultado calculado.
  return voltar(
    res,
    "/login",
    "Senha redefinida no modo de demonstração.",
    200,
  );
  // Encerra bloco atual.
}
// Define função executável.
async function paginaRedefinir(req, res) {
  // Extrai dados recebidos.
  const u = await Usuario.buscarPorToken?.(req.params.token);
  // Verifica condição lógica.
  if (!u)
    return voltar(res, "/recuperar-senha", "Link inválido ou expirado.", 400);
  // Retorna resultado calculado.
  return res.send(
    `<html lang="pt-BR"><meta charset="utf-8"><link rel="stylesheet" href="/css/style.css"><main style="max-width:520px;margin:90px auto"><h1>Redefinir senha</h1><form action="/redefinir-senha/${req.params.token}" method="post"><label>Nova senha<input type="password" name="senha" minlength="8" required></label><label>Confirmar senha<input type="password" name="confirmar" minlength="8" required></label><button class="btn btn-primary">Salvar senha</button></form></main></html>`,
  );
  // Encerra bloco atual.
}
// Redireciona página solicitada.
function logout(req, res) {
  req.encerrarSessao();
  res.redirect("/login");
}
// Converte dados JSON.
function sessaoAtual(req, res) {
  res.json({ usuario: req.usuario || null });
}
// Exporta funcionalidades disponíveis.
module.exports = {
  loginCliente,
  loginAdmin,
  cadastrar,
  recuperarSenha,
  redefinirSenha,
  paginaRedefinir,
  logout,
  sessaoAtual,
};
