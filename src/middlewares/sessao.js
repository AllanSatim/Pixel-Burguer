"use strict"; // Ativa modo estrito.
const crypto = require("node:crypto"); // Importa módulo necessário.
const sessoes = new Map(); // Declara variável local.
const DURACAO = 4 * 60 * 60 * 1000; // Declara variável local.
const segredo = // Declara variável local.
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"); // Combina condições da expressão.
const producao = process.env.NODE_ENV === "production"; // Declara variável local.
if (producao && (process.env.SESSION_SECRET || "").length < 32) // Verifica condição antes de executar.
  // Verifica condição lógica.
  throw new Error( // Interrompe operação com erro.
    "SESSION_SECRET de pelo menos 32 caracteres obrigatório em produção", // Define valor textual.
  ); // Lança erro.
function assinatura(id) { // Define função assinatura.
  // Define função executável.
  return crypto.createHmac("sha256", segredo).update(id).digest("hex"); // Retorna resultado da operação.
} // Encerra estrutura de código.
function cookie(res, valor) { // Define função cookie.
  // Define função executável.
  res.cookie("pixel.sid", valor, { // Completa instrução do bloco.
    // Continua instrução em execução.
    httpOnly: true, // Define valor de httpOnly.
    secure: producao, // Define valor de secure.
    sameSite: "lax", // Define valor de sameSite.
    path: "/", // Define valor de path.
    maxAge: DURACAO, // Define valor de maxAge.
  }); // Encerra estrutura de código.
} // Encerra estrutura de código.
function lerCookie(req) { // Define função lerCookie.
  // Define função executável.
  const cookies = String(req.headers.cookie || "").split(";"); // Declara variável local.
  const p = cookies.find((x) => x.trim().startsWith("pixel.sid=")); // Localiza elemento desejado.
  if (!p) return null; // Verifica condição lógica.
  let valor; // Declara variável local.
  try { // Inicia operação protegida.
    valor = decodeURIComponent(p.trim().substring("pixel.sid=".length)); // Atribui valor à variável.
  } catch { // Trata falha da operação.
    return null; // Retorna resultado da operação.
  } // Tenta executar a operação.
  const [id, sig, extra] = valor.split("."); // Declara variável local.
  if ( // Verifica condição antes de executar.
    // Verifica condição lógica.
    extra !== undefined || // Combina condições da expressão.
    !id || // Combina condições da expressão.
    !sig || // Combina condições da expressão.
    !/^[a-f\d]{48}$/.test(id) || // Combina condições da expressão.
    !/^[a-f\d]{64}$/.test(sig) // Continua instrução em execução.
  ) // Encerra estrutura de código.
    // Encerra estrutura de código.
    return null; // Retorna resultado da operação.
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(assinatura(id)))) // Verifica condição antes de executar.
    // Verifica condição lógica.
    return null; // Retorna resultado da operação.
  return id; // Retorna resultado calculado.
} // Encerra bloco atual.
function sessao(req, res, next) { // Define função sessao.
  // Define função executável.
  const id = lerCookie(req); // Declara variável local.
  const atual = id ? sessoes.get(id) : null; // Declara variável local.
  if (atual && atual.expira > Date.now()) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    req.usuario = atual.usuario; // Atualiza valor existente.
    req.sessaoId = id; // Atualiza valor da variável.
  } else if (id) sessoes.delete(id); // Trata alternativa lógica.
  req.autenticar = (usuario) => { // Define função de retorno.
    // Atualiza valor existente.
    if (req.sessaoId) sessoes.delete(req.sessaoId); // Verifica condição lógica.
    for (const [chave, item] of sessoes) // Percorre elementos da coleção.
      if (item.expira <= Date.now()) sessoes.delete(chave); // Declara variável local.
    if (sessoes.size >= 10000) { // Verifica condição antes de executar.
      const erro = new Error("Limite de sessões atingido"); // Inicializa variável erro.
      erro.status = 503; // Atribui valor à variável.
      throw erro; // Interrompe operação com erro.
    } // Verifica condição de execução.
    const novoId = crypto.randomBytes(24).toString("hex"); // Define valor de novoId.
    const sessao = { usuario, expira: Date.now() + DURACAO }; // Declara variável local.
    sessoes.set(novoId, sessao); // Executa instrução definida.
    req.usuario = usuario; // Atualiza valor da variável.
    req.sessaoId = novoId; // Atualiza valor da variável.
    cookie(res, `${novoId}.${assinatura(novoId)}`); // Executa instrução definida.
  }; // Encerra bloco atual.
  req.encerrarSessao = () => { // Define função de retorno.
    // Atualiza valor existente.
    if (req.sessaoId) sessoes.delete(req.sessaoId); // Verifica condição lógica.
    req.usuario = null; // Atualiza valor existente.
    req.sessaoId = null; // Atualiza valor da variável.
    res.clearCookie("pixel.sid", { // Completa instrução do bloco.
      // Executa instrução definida.
      httpOnly: true, // Define valor de httpOnly.
      secure: producao, // Define valor de secure.
      sameSite: "lax", // Define valor de sameSite.
      path: "/", // Define valor de path.
    }); // Encerra estrutura de código.
  }; // Encerra bloco atual.
  next(); // Encaminha próxima etapa.
} // Encerra bloco atual.
function invalidarSessoesAdmin() { // Define função invalidarSessoesAdmin.
  // Exporta funcionalidades disponíveis.
  for (const [id, sessaoAtual] of sessoes) { // Percorre elementos da coleção.
    // Percorre elementos.
    if (sessaoAtual.usuario?.tipo === "admin") { // Verifica condição antes de executar.
      // Verifica condição de execução.
      sessoes.delete(id); // Continua instrução em execução.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.

module.exports = { sessao, invalidarSessoesAdmin }; // Exporta módulo.
