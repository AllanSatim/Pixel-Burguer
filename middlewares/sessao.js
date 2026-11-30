"use strict"; // Ativa modo estrito.
const crypto = require("node:crypto"); // Importa módulo necessário.
const sessoes = new Map(); // Declara variável local.
const DURACAO = 4 * 60 * 60 * 1000; // Declara variável local.
const segredo = // Declara variável local.
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"); // Combina condições.
const producao = process.env.NODE_ENV === "production"; // Declara variável local.
if (producao && (process.env.SESSION_SECRET || "").length < 32)
  // Verifica condição lógica.
  throw new Error(
    "SESSION_SECRET de pelo menos 32 caracteres obrigatório em produção",
  ); // Lança erro.
function assinatura(id) {
  // Define função executável.
  return crypto.createHmac("sha256", segredo).update(id).digest("hex"); // Retorna resultado.
} // Fecha estrutura.
function cookie(res, valor) {
  // Define função executável.
  res.cookie("pixel.sid", valor, {
    // Continua instrução.
    httpOnly: true, // Define httpOnly.
    secure: producao, // Define secure.
    sameSite: "lax", // Define sameSite.
    path: "/", // Define path.
    maxAge: DURACAO, // Define maxAge.
  }); // Fecha estrutura.
} // Fecha estrutura.
function lerCookie(req) {
  // Define função executável.
  const cookies = String(req.headers.cookie || "").split(";"); // Declara variável local.
  const p = cookies.find((x) => x.trim().startsWith("pixel.sid=")); // Localiza elemento desejado.
  if (!p) return null; // Verifica condição lógica.
  let valor; // Declara variável local.
  try {
    valor = decodeURIComponent(p.trim().substring("pixel.sid=".length));
  } catch {
    return null;
  } // Tenta operação.
  const [id, sig, extra] = valor.split("."); // Declara variável local.
  if (
    // Verifica condição lógica.
    extra !== undefined || // Combina condições.
    !id || // Combina condições.
    !sig || // Combina condições.
    !/^[a-f\d]{48}$/.test(id) || // Combina condições.
    !/^[a-f\d]{64}$/.test(sig) // Continua instrução.
  )
    // Fecha estrutura.
    return null; // Retorna resultado.
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(assinatura(id))))
    // Verifica condição lógica.
    return null; // Retorna resultado.
  return id; // Retorna resultado calculado.
} // Encerra bloco atual.
function sessao(req, res, next) {
  // Define função executável.
  const id = lerCookie(req); // Declara variável local.
  const atual = id ? sessoes.get(id) : null; // Declara variável local.
  if (atual && atual.expira > Date.now()) {
    // Verifica condição lógica.
    req.usuario = atual.usuario; // Atualiza valor existente.
    req.sessaoId = id; // Atualiza valor.
  } else if (id) sessoes.delete(id); // Trata alternativa lógica.
  req.autenticar = (usuario) => {
    // Atualiza valor existente.
    if (req.sessaoId) sessoes.delete(req.sessaoId); // Verifica condição lógica.
    for (const [chave, item] of sessoes)
      if (item.expira <= Date.now()) sessoes.delete(chave); // Declara variável local.
    if (sessoes.size >= 10000) {
      const erro = new Error("Limite de sessões atingido");
      erro.status = 503;
      throw erro;
    } // Verifica condição.
    const novoId = crypto.randomBytes(24).toString("hex"); // Define novoId.
    const sessao = { usuario, expira: Date.now() + DURACAO }; // Declara variável local.
    sessoes.set(novoId, sessao); // Executa instrução definida.
    req.usuario = usuario; // Atualiza valor.
    req.sessaoId = novoId; // Atualiza valor.
    cookie(res, `${novoId}.${assinatura(novoId)}`); // Executa instrução definida.
  }; // Encerra bloco atual.
  req.encerrarSessao = () => {
    // Atualiza valor existente.
    if (req.sessaoId) sessoes.delete(req.sessaoId); // Verifica condição lógica.
    req.usuario = null; // Atualiza valor existente.
    req.sessaoId = null; // Atualiza valor.
    res.clearCookie("pixel.sid", {
      // Executa instrução definida.
      httpOnly: true, // Define httpOnly.
      secure: producao, // Define secure.
      sameSite: "lax", // Define sameSite.
      path: "/", // Define path.
    }); // Fecha estrutura.
  }; // Encerra bloco atual.
  next(); // Encaminha próxima etapa.
} // Encerra bloco atual.
function invalidarSessoesAdmin() {
  // Exporta funcionalidades disponíveis.
  for (const [id, sessaoAtual] of sessoes) {
    // Percorre elementos.
    if (sessaoAtual.usuario?.tipo === "admin") {
      // Verifica condição.
      sessoes.delete(id); // Continua instrução.
    } // Fecha estrutura.
  } // Fecha estrutura.
} // Fecha estrutura.

module.exports = { sessao, invalidarSessoesAdmin }; // Exporta módulo.
