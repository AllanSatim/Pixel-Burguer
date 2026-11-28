// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const crypto = require("node:crypto");
// Declara variável local.
const sessoes = new Map();
// Declara variável local.
const DURACAO = 4 * 60 * 60 * 1000;
// Declara variável local.
const segredo =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");
// Declara variável local.
const producao = process.env.NODE_ENV === "production";
// Verifica condição lógica.
if (producao && !process.env.SESSION_SECRET)
  throw new Error("SESSION_SECRET obrigatório em produção");
// Define função executável.
function assinatura(id) {
  return crypto.createHmac("sha256", segredo).update(id).digest("hex");
}
// Define função executável.
function cookie(res, valor) {
  res.cookie("pixel.sid", valor, {
    httpOnly: true,
    secure: producao,
    sameSite: "lax",
    path: "/",
    maxAge: DURACAO,
  });
}
// Define função executável.
function lerCookie(req) {
  // Declara variável local.
  const cookies = String(req.headers.cookie || "").split(";");
  // Localiza elemento desejado.
  const p = cookies.find((x) => x.trim().startsWith("pixel.sid="));
  // Verifica condição lógica.
  if (!p) return null;
  // Declara variável local.
  const valor = decodeURIComponent(p.trim().substring("pixel.sid=".length));
  // Declara variável local.
  const [id, sig] = valor.split(".");
  // Verifica condição lógica.
  if (
    !id ||
    !sig ||
    !/^[-_a-f\d]{32,}$/i.test(id) ||
    !/^[a-f\d]{64}$/.test(sig)
  )
    return null;
  // Verifica condição lógica.
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(assinatura(id))))
    return null;
  // Retorna resultado calculado.
  return id;
  // Encerra bloco atual.
}
// Define função executável.
function sessao(req, res, next) {
  // Declara variável local.
  const id = lerCookie(req);
  // Declara variável local.
  const atual = id ? sessoes.get(id) : null;
  // Verifica condição lógica.
  if (atual && atual.expira > Date.now()) {
    // Atualiza valor existente.
    req.usuario = atual.usuario;
    req.sessaoId = id;
    // Trata alternativa lógica.
  } else if (id) sessoes.delete(id);
  // Atualiza valor existente.
  req.autenticar = (usuario) => {
    // Verifica condição lógica.
    if (req.sessaoId) sessoes.delete(req.sessaoId);
    // Declara variável local.
    const novoId = crypto.randomBytes(24).toString("hex");
    // Declara variável local.
    const sessao = { usuario, expira: Date.now() + DURACAO };
    // Executa instrução definida.
    sessoes.set(novoId, sessao);
    req.usuario = usuario;
    req.sessaoId = novoId;
    // Executa instrução definida.
    cookie(res, `${novoId}.${assinatura(novoId)}`);
    // Encerra bloco atual.
  };
  // Atualiza valor existente.
  req.encerrarSessao = () => {
    // Verifica condição lógica.
    if (req.sessaoId) sessoes.delete(req.sessaoId);
    // Atualiza valor existente.
    req.usuario = null;
    req.sessaoId = null;
    // Executa instrução definida.
    res.clearCookie("pixel.sid", {
      httpOnly: true,
      secure: producao,
      sameSite: "lax",
      path: "/",
    });
    // Encerra bloco atual.
  };
  // Encaminha próxima etapa.
  next();
  // Encerra bloco atual.
}
// Exporta funcionalidades disponíveis.
function invalidarSessoesAdmin() {
  for (const [id, sessaoAtual] of sessoes) {
    if (sessaoAtual.usuario?.tipo === "admin") {
      sessoes.delete(id);
    }
  }
}

module.exports = { sessao, invalidarSessoesAdmin };

