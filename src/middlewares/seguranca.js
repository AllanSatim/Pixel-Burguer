
"use strict"; // Ativa modo estrito.

const crypto = require("node:crypto"); // Importa dependência do módulo.

const seguro = process.env.NODE_ENV === "production"; // Define valor de seguro.
const NOME_CSRF = seguro ? "__Host-pixel.csrf" : "pixel.csrf"; // Define valor de NOME_CSRF.

const chave = // Inicializa variável chave.
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"); // Define valor de chave.

const seguros = new Set(["GET", "HEAD", "OPTIONS"]); // Define métodos seguros.

const assinar = (valor) => // Inicializa variável assinar.
  crypto // Completa instrução do bloco.
    .createHmac("sha256", chave) // Encadeia método da expressão.
    .update("csrf:" + valor) // Atualiza dados do registro.
    .digest("hex"); // Assina o token.

function iguais(a, b) { // Define função iguais.
  if (typeof a !== "string" || typeof b !== "string") return false; // Verifica condição antes de executar.

  const x = Buffer.from(a); // Inicializa variável x.
  const y = Buffer.from(b); // Inicializa variável y.

  return x.length === y.length && crypto.timingSafeEqual(x, y); // Retorna resultado da operação.
} // Encerra estrutura de código.

function tokenValido(token) { // Define função tokenValido.
  if ( // Verifica condição antes de executar.
    typeof token !== "string" || // Continua avaliação da expressão.
    !/^[a-f0-9]{64}\.[a-f0-9]{64}$/.test(token) // Completa instrução do bloco.
  ) { // Completa instrução do bloco.
    return false; // Retorna resultado da operação.
  } // Encerra estrutura de código.

  const [valor, sig] = token.split("."); // Extrai valores da estrutura.

  return iguais(sig, assinar(valor)); // Retorna resultado da operação.
} // Encerra estrutura de código.

function csrf(req, res, next) { // Define função csrf.
  const cookie = String(req.headers.cookie || "") // Inicializa variável cookie.
    .split(";") // Encadeia método da expressão.
    .map((x) => x.trim()) // Transforma itens da coleção.
    .find((x) => x.startsWith(NOME_CSRF + "=")); // Localiza item correspondente.

  let token = cookie?.slice(NOME_CSRF.length + 1); // Inicializa variável token.

  if (!seguros.has(req.method)) { // Verifica condição antes de executar.
    const origem = req.get("origin"); // Inicializa variável origem.
    const destino = // Inicializa variável destino.
      process.env.APP_ORIGIN || `${req.protocol}://${req.get("host")}`; // Continua avaliação da expressão.

    if ( // Verifica condição antes de executar.
      (origem && // Continua avaliação da expressão.
        origem !== destino && // Continua avaliação da expressão.
        !( // Completa instrução do bloco.
          origem === "null" && // Continua avaliação da expressão.
          req.get("sec-fetch-site") === "same-origin" // Atribui valor à variável.
        )) || // Continua avaliação da expressão.
      req.get("sec-fetch-site") === "cross-site" || // Continua avaliação da expressão.
      !tokenValido(token) || // Continua avaliação da expressão.
      !iguais(token, req.get("x-csrf-token") || req.body?._csrf) // Continua avaliação da expressão.
    ) { // Completa instrução do bloco.
      return res.status(403).json({ // Envia resposta em JSON.
        erro: "Requisição não autorizada. Atualize a página e tente novamente.", // Define propriedade erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.
  } else if (!tokenValido(token)) { // Executa condição alternativa.
    const valor = crypto.randomBytes(32).toString("hex"); // Inicializa variável valor.

    token = `${valor}.${assinar(valor)}`; // Atribui valor à variável.

    res.cookie(NOME_CSRF, token, { // Completa instrução do bloco.
      httpOnly: true, // Define propriedade httpOnly.
      secure: seguro, // Define propriedade secure.
      sameSite: "lax", // Define propriedade sameSite.
      path: "/", // Define propriedade path.
      maxAge: 4 * 60 * 60 * 1000, // Define propriedade maxAge.
    }); // Encerra estrutura de código.
  } // Encerra estrutura de código.

  req.csrfToken = token; // Atribui valor à variável.
  res.locals.csrfToken = token; // Atribui valor à variável.

  res.set("Cache-Control", "no-store"); // Completa instrução do bloco.

  next(); // Completa instrução do bloco.
} // Encerra estrutura de código.

function cabecalhos(req, res, next) { // Define função cabecalhos.
  res.set({ // Completa instrução do bloco.
    "X-Content-Type-Options": "nosniff", // Define valor textual.
    "X-Frame-Options": "DENY", // Define valor textual.
    "Referrer-Policy": "same-origin", // Define valor textual.
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()", // Define valor textual.
    "Content-Security-Policy": // Define valor textual.
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'", // Define valor textual.
  }); // Encerra estrutura de código.

  if (seguro) { // Verifica condição antes de executar.
    res.set("Strict-Transport-Security", "max-age=31536000"); // Atribui valor à variável.
  } // Encerra estrutura de código.

  next(); // Completa instrução do bloco.
} // Encerra estrutura de código.

function limitar({ // Define função limitar.
  max = 10, // Atribui valor à variável.
  janelaMs = 15 * 60 * 1000, // Atribui valor à variável.
  capacidade = 10000, // Atribui valor à variável.
  agora = Date.now, // Atribui valor à variável.
} = {}) { // Atribui valor à variável.
  const tentativas = new Map(); // Inicializa variável tentativas.

  return (req, res, next) => { // Retorna resultado da operação.
    const instante = agora(); // Inicializa variável instante.
    const ip = req.ip || req.socket?.remoteAddress || "desconhecido"; // Inicializa variável ip.

    let registro = tentativas.get(ip); // Inicializa variável registro.

    if (!registro || registro.expira <= instante) { // Verifica condição antes de executar.
      if (tentativas.size >= capacidade) { // Verifica condição antes de executar.
        for (const [k, v] of tentativas) { // Percorre elementos da coleção.
          if (v.expira <= instante) { // Verifica condição antes de executar.
            tentativas.delete(k); // Completa instrução do bloco.
          } // Encerra estrutura de código.
        } // Encerra estrutura de código.

        if (tentativas.size >= capacidade && !tentativas.has(ip)) { // Verifica condição antes de executar.
          return res.status(429).json({ // Envia resposta em JSON.
            erro: "Muitas solicitações. Tente mais tarde.", // Define propriedade erro.
          }); // Encerra estrutura de código.
        } // Encerra estrutura de código.
      } // Encerra estrutura de código.

      registro = { // Atribui valor à variável.
        total: 0, // Define propriedade total.
        expira: instante + janelaMs, // Define propriedade expira.
      }; // Encerra estrutura de código.

      tentativas.set(ip, registro); // Completa instrução do bloco.
    } // Encerra estrutura de código.

    if (++registro.total > max) { // Verifica condição antes de executar.
      res.set( // Completa instrução do bloco.
        "Retry-After", // Define valor textual.
        String(Math.ceil((registro.expira - instante) / 1000)), // Completa instrução do bloco.
      ); // Encerra estrutura de código.

      return res.status(429).json({ // Envia resposta em JSON.
        erro: "Muitas tentativas. Aguarde alguns minutos e tente novamente.", // Define propriedade erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.

    next(); // Completa instrução do bloco.
  }; // Encerra estrutura de código.
} // Encerra estrutura de código.

module.exports = { // Exporta funcionalidades do módulo.
  csrf, // Completa instrução do bloco.
  cabecalhos, // Completa instrução do bloco.
  limitar, // Completa instrução do bloco.
  tokenValido, // Completa instrução do bloco.
  iguais, // Completa instrução do bloco.
}; // Encerra estrutura de código.
