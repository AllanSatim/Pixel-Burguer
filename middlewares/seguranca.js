
"use strict"; // Ativa modo estrito.

const crypto = require("node:crypto"); // Importa dependência.

const seguro = process.env.NODE_ENV === "production"; // Define seguro.
const NOME_CSRF = seguro ? "__Host-pixel.csrf" : "pixel.csrf"; // Define NOME_CSRF.

const chave =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"); // Define chave.

const seguros = new Set(["GET", "HEAD", "OPTIONS"]); // Define métodos seguros.

const assinar = (valor) =>
  crypto
    .createHmac("sha256", chave)
    .update("csrf:" + valor)
    .digest("hex"); // Assina o token.

function iguais(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;

  const x = Buffer.from(a);
  const y = Buffer.from(b);

  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function tokenValido(token) {
  if (
    typeof token !== "string" ||
    !/^[a-f0-9]{64}\.[a-f0-9]{64}$/.test(token)
  ) {
    return false;
  }

  const [valor, sig] = token.split(".");

  return iguais(sig, assinar(valor));
}

function csrf(req, res, next) {
  const cookie = String(req.headers.cookie || "")
    .split(";")
    .map((x) => x.trim())
    .find((x) => x.startsWith(NOME_CSRF + "="));

  let token = cookie?.slice(NOME_CSRF.length + 1);

  if (!seguros.has(req.method)) {
    const origem = req.get("origin");
    const destino =
      process.env.APP_ORIGIN || `${req.protocol}://${req.get("host")}`;

    if (
      (origem &&
        origem !== destino &&
        !(
          origem === "null" &&
          req.get("sec-fetch-site") === "same-origin"
        )) ||
      req.get("sec-fetch-site") === "cross-site" ||
      !tokenValido(token) ||
      !iguais(token, req.get("x-csrf-token") || req.body?._csrf)
    ) {
      return res.status(403).json({
        erro: "Requisição não autorizada. Atualize a página e tente novamente.",
      });
    }
  } else if (!tokenValido(token)) {
    const valor = crypto.randomBytes(32).toString("hex");

    token = `${valor}.${assinar(valor)}`;

    res.cookie(NOME_CSRF, token, {
      httpOnly: true,
      secure: seguro,
      sameSite: "lax",
      path: "/",
      maxAge: 4 * 60 * 60 * 1000,
    });
  }

  req.csrfToken = token;
  res.locals.csrfToken = token;

  res.set("Cache-Control", "no-store");

  next();
}

function cabecalhos(req, res, next) {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "same-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy":
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  });

  if (seguro) {
    res.set("Strict-Transport-Security", "max-age=31536000");
  }

  next();
}

function limitar({
  max = 10,
  janelaMs = 15 * 60 * 1000,
  capacidade = 10000,
  agora = Date.now,
} = {}) {
  const tentativas = new Map();

  return (req, res, next) => {
    const instante = agora();
    const ip = req.ip || req.socket?.remoteAddress || "desconhecido";

    let registro = tentativas.get(ip);

    if (!registro || registro.expira <= instante) {
      if (tentativas.size >= capacidade) {
        for (const [k, v] of tentativas) {
          if (v.expira <= instante) {
            tentativas.delete(k);
          }
        }

        if (tentativas.size >= capacidade && !tentativas.has(ip)) {
          return res.status(429).json({
            erro: "Muitas solicitações. Tente mais tarde.",
          });
        }
      }

      registro = {
        total: 0,
        expira: instante + janelaMs,
      };

      tentativas.set(ip, registro);
    }

    if (++registro.total > max) {
      res.set(
        "Retry-After",
        String(Math.ceil((registro.expira - instante) / 1000)),
      );

      return res.status(429).json({
        erro: "Muitas tentativas. Aguarde alguns minutos e tente novamente.",
      });
    }

    next();
  };
}

module.exports = {
  csrf,
  cabecalhos,
  limitar,
  tokenValido,
  iguais,
};
