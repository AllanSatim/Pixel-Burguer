"use strict"; // Ativa modo estrito.
const crypto = require("node:crypto"); // Importa dependência.
const seguro = process.env.NODE_ENV === "production"; // Define seguro.
const NOME_CSRF = seguro ? "__Host-pixel.csrf" : "pixel.csrf"; // Define NOME_CSRF.
const chave =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"); // Define chave.
const seguros = new Set(["GET", "HEAD", "OPTIONS"]); // Define seguros.
const assinar = (valor) =>
  crypto
    .createHmac("sha256", chave)
    .update("csrf:" + valor)
    .digest("hex"); // Define assinar.
function iguais(a, b) {
  // Define iguais.
  if (typeof a !== "string" || typeof b !== "string") return false; // Verifica condição.
  const x = Buffer.from(a),
    y = Buffer.from(b); // Define x.
  return x.length === y.length && crypto.timingSafeEqual(x, y); // Retorna resultado.
} // Fecha estrutura.
function tokenValido(token) {
  // Define tokenValido.
  if (typeof token !== "string" || !/^[a-f0-9]{64}\.[a-f0-9]{64}$/.test(token))
    return false; // Verifica condição.
  const [valor, sig] = token.split("."); // Extrai valores.
  return iguais(sig, assinar(valor)); // Retorna resultado.
} // Fecha estrutura.
function csrf(req, res, next) {
  // Define csrf.
  const cookie = String(req.headers.cookie || "")
    .split(";")
    .map((x) => x.trim())
    .find((x) => x.startsWith(NOME_CSRF + "=")); // Transforma elementos.
  let token = cookie?.slice(NOME_CSRF.length + 1); // Define token.
  if (!seguros.has(req.method)) {
    // Verifica condição.
    const origem = req.get("origin"); // Consulta valor.
    const destino =
      process.env.APP_ORIGIN || `${req.protocol}://${req.get("host")}`; // Consulta valor.
    if (
      (origem && origem !== destino) ||
      req.get("sec-fetch-site") === "cross-site" ||
      !tokenValido(token) ||
      !iguais(token, req.get("x-csrf-token") || req.body?._csrf)
    ) {
      // Verifica condição.
      return res
        .status(403)
        .json({
          erro: "Requisição não autorizada. Atualize a página e tente novamente.",
        }); // Envia resposta.
    } // Fecha estrutura.
  } else if (!tokenValido(token)) {
    // Verifica alternativa.
    const valor = crypto.randomBytes(32).toString("hex"); // Define valor.
    token = `${valor}.${assinar(valor)}`; // Atualiza valor.
    res.cookie(NOME_CSRF, token, {
      httpOnly: true,
      secure: seguro,
      sameSite: "lax",
      path: "/",
      maxAge: 4 * 60 * 60 * 1000,
    }); // Continua instrução.
  } // Fecha estrutura.
  req.csrfToken = token; // Atualiza valor.
  res.locals.csrfToken = token; // Atualiza valor.
  res.set("Cache-Control", "no-store"); // Define valor.
  next(); // Continua instrução.
} // Fecha estrutura.
function cabecalhos(req, res, next) {
  // Define cabecalhos.
  res.set({
    // Define valor.
    "X-Content-Type-Options": "nosniff", // Define texto.
    "X-Frame-Options": "DENY", // Define texto.
    "Referrer-Policy": "no-referrer", // Define texto.
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()", // Define texto.
    "Content-Security-Policy":
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'", // Define texto.
  }); // Fecha estrutura.
  if (seguro) res.set("Strict-Transport-Security", "max-age=31536000"); // Verifica condição.
  next(); // Continua instrução.
} // Fecha estrutura.
function limitar({
  max = 10,
  janelaMs = 15 * 60 * 1000,
  capacidade = 10000,
  agora = Date.now,
} = {}) {
  // Define limitar.
  const tentativas = new Map(); // Define tentativas.
  return (req, res, next) => {
    // Retorna resultado.
    const instante = agora(),
      ip = req.ip || req.socket?.remoteAddress || "desconhecido"; // Define instante.
    let registro = tentativas.get(ip); // Consulta valor.
    if (!registro || registro.expira <= instante) {
      // Verifica condição.
      if (tentativas.size >= capacidade) {
        // Verifica condição.
        for (const [k, v] of tentativas)
          if (v.expira <= instante) tentativas.delete(k); // Percorre elementos.
        if (tentativas.size >= capacidade && !tentativas.has(ip))
          return res
            .status(429)
            .json({ erro: "Muitas solicitações. Tente mais tarde." }); // Verifica condição.
      } // Fecha estrutura.
      registro = { total: 0, expira: instante + janelaMs }; // Atualiza valor.
      tentativas.set(ip, registro); // Define valor.
    } // Fecha estrutura.
    if (++registro.total > max) {
      // Verifica condição.
      res.set(
        "Retry-After",
        String(Math.ceil((registro.expira - instante) / 1000)),
      ); // Define valor.
      return res
        .status(429)
        .json({
          erro: "Muitas tentativas. Aguarde alguns minutos e tente novamente.",
        }); // Envia resposta.
    } // Fecha estrutura.
    next(); // Continua instrução.
  }; // Fecha estrutura.
} // Fecha estrutura.
module.exports = { csrf, cabecalhos, limitar, tokenValido, iguais }; // Exporta módulo.
