"use strict"; // Ativa modo estrito.
const crypto = require("node:crypto"); // Importa módulo necessário.
const Usuario = require("../models/Usuario"); // Importa módulo necessário.
const {
  gerarHash,
  conferirSenha,
  senhaNovaValida,
} = require("../utils/senhas"); // Importa módulo necessário.
const { invalidarSessoesAdmin } = require("../middlewares/sessao"); // Importa dependência.
const { iguais } = require("../middlewares/seguranca"); // Importa dependência.
const autorizacoes = new Map(); // Define autorizacoes.
function limpa(v) {
  // Define função executável.
  return typeof v === "string" ? v.trim() : ""; // Retorna resultado.
} // Fecha estrutura.
function voltar(res, url, msg, codigo = 400) {
  // Define código HTTP.
  return res // Retorna resultado.
    .status(codigo) // Define status HTTP.
    .render("mensagem", { mensagem: msg, voltarUrl: url }); // Renderiza página.
} // Fecha estrutura.
function loginCliente(req, res) {
  // Autentica usuário informado.
  const nome = limpa(req.body.cliente_nome), // Extrai dados recebidos.
    mesa = limpa(req.body.numero_mesa); // Atualiza valor.
  if (!nome || !mesa || nome.length > 60 || mesa.length > 25)
    // Verifica condição lógica.
    return voltar(res, "/login", "Informe seu nome e sua mesa."); // Retorna resultado.
  req.autenticar({
    // Executa instrução definida.
    tipo: "cliente", // Define tipo.
    nome, // Continua instrução.
    mesa, // Continua instrução.
    identificador: crypto.randomUUID(), // Define identificador.
  }); // Fecha estrutura.
  return res.redirect("/cardapio"); // Retorna resultado calculado.
} // Encerra bloco atual.
async function loginAdmin(req, res) {
  // Autentica usuário informado.
  const nome = limpa(req.body.admin_user); // Define nome.
  const senha = req.body.admin_password; // Define senha.

  if (
    !nome ||
    nome.length > 254 ||
    typeof senha !== "string" ||
    Buffer.byteLength(senha, "utf8") > 512
  ) {
    // Verifica condição.
    return voltar(res, "/login?erro=admin", "Preencha usuário e senha.", 401); // Retorna resultado.
  } // Fecha estrutura.

  try {
    // Tenta operação.
    if (nome !== process.env.ADMIN_USER) {
      // Verifica condição.
      return voltar(
        res,
        "/login?erro=admin",
        "Usuário ou senha incorretos.",
        401,
      ); // Retorna resultado.
    } // Fecha estrutura.

    const db = req.app.locals.db; // Define db.

    const [registros] = await db.execute(
      // Consulta banco.
      `SELECT senha_hash
       FROM admin_credenciais
       WHERE usuario_admin = ?
       LIMIT 1`, // Continua instrução.
      [nome], // Continua instrução.
    ); // Fecha estrutura.

    const hashArmazenado = // Define hashArmazenado.
      registros.length > 0 // Continua instrução.
        ? registros[0].senha_hash // Seleciona valor.
        : process.env.ADMIN_SENHA_HASH || ""; // Seleciona valor.

    const senhaCorreta = await conferirSenha(senha, hashArmazenado); // Aguarda operação.

    if (!senhaCorreta) {
      // Verifica condição.
      return voltar(
        res,
        "/login?erro=admin",
        "Usuário ou senha incorretos.",
        401,
      ); // Retorna resultado.
    } // Fecha estrutura.

    req.autenticar({
      // Continua instrução.
      tipo: "admin", // Define tipo.
      nome: "Administrador", // Define nome.
      identificador: "admin", // Define identificador.
    }); // Fecha estrutura.

    return res.redirect("/admin"); // Envia resposta.
  } catch (err) {
    // Trata erro.
    console.error("Falha no login admin:", err.code || err.name); // Registra diagnóstico.
    return voltar(res, "/login", "Erro no login.", 500); // Retorna resultado.
  } // Fecha estrutura.
} // Fecha estrutura.

async function loginConta(req, res) {
  // Define loginConta.
  const email = limpa(req.body?.email).toLowerCase(); // Define email.
  const senha = req.body?.password; // Define senha.
  const mesa = limpa(req.body?.numero_mesa); // Define mesa.
  const falha = () =>
    voltar(res, "/login", "E-mail, senha ou mesa inválidos.", 401); // Define falha.
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !mesa ||
    mesa.length > 25 ||
    typeof senha !== "string" ||
    Buffer.byteLength(senha, "utf8") > 512
  )
    return falha(); // Verifica condição.
  try {
    // Tenta operação.
    const usuario = await Usuario.buscarPorEmail(email); // Aguarda operação.
    if (
      !usuario ||
      !(await conferirSenha(senha, usuario.senhaHash ?? usuario.senha_hash))
    )
      return falha(); // Verifica condição.
    if (!Number.isSafeInteger(Number(usuario.id)) || Number(usuario.id) <= 0)
      return falha(); // Verifica condição.
    req.autenticar({
      tipo: "cliente",
      id: Number(usuario.id),
      nome: usuario.nome,
      mesa,
      identificador: `usuario:${usuario.id}`,
    }); // Continua instrução.
    return res.redirect("/cardapio"); // Envia resposta.
  } catch (e) {
    // Trata erro.
    console.error("Falha no login da conta:", e.code || e.name); // Registra diagnóstico.
    return voltar(res, "/login", "Não foi possível entrar na conta.", 500); // Retorna resultado.
  } // Fecha estrutura.
} // Fecha estrutura.

async function cadastrar(req, res) {
  // Define cadastrar.
  const nome = limpa(req.body.fullname), // Extrai dados recebidos.
    email = limpa(req.body.email).toLowerCase(), // Atualiza valor.
    telefone = limpa(req.body.phone); // Atualiza valor.
  const senha = req.body.password, // Extrai dados recebidos.
    confirmacao = req.body.confirm_password; // Atualiza valor.
  if (
    // Verifica condição lógica.
    !nome || // Combina condições.
    nome.length > 100 || // Combina condições.
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || // Combina condições.
    !telefone ||
    telefone.length > 30 ||
    email.length > 254 || // Combina condições.
    !senhaNovaValida(senha) || // Combina condições.
    senha !== confirmacao || // Combina condições.
    !req.body.terms // Continua instrução.
  )
    // Fecha estrutura.
    return voltar(
      // Retorna resultado calculado.
      res, // Continua instrução.
      "/cadastro", // Define texto.
      "Preencha os campos corretamente e use uma senha de pelo menos 8 caracteres e até 72 bytes.", // Define texto.
    ); // Fecha estrutura.
  try {
    // Inicia execução protegida.
    if (await Usuario.buscarPorEmail(email))
      // Verifica condição lógica.
      return voltar(res, "/cadastro", "Esse e-mail já está cadastrado.", 409); // Retorna resultado.
    await Usuario.criar({
      // Executa operação assíncrona.
      nome, // Continua instrução.
      email, // Continua instrução.
      telefone, // Continua instrução.
      senhaHash: await gerarHash(senha), // Aguarda operação.
    }); // Fecha estrutura.
    return voltar(
      // Retorna resultado calculado.
      res, // Continua instrução.
      "/login", // Define texto.
      "Cadastro realizado! Entre com seu e-mail, senha e número da mesa na opção Conta cadastrada.", // Define texto.
      201, // Continua instrução.
    ); // Fecha estrutura.
  } catch (e) {
    // Trata falha encontrada.
    console.error("Falha no cadastro:", e.code || e.name); // Registra diagnóstico.
    return voltar(
      // Retorna resultado.
      res, // Continua instrução.
      "/cadastro", // Define texto.
      "Não foi possível realizar o cadastro.", // Define texto.
      500, // Continua instrução.
    ); // Fecha estrutura.
  } // Fecha estrutura.
} // Encerra bloco atual.
async function recuperarSenha(req, res) {
  // Define função executável.
  const email = String(req.body.email || "")
    .trim()
    .toLowerCase(); // Define email.
  const emailsPermitidos = (process.env.ADMIN_RECUPERACAO_EMAILS || "") // Define emailsPermitidos.
    .split(",") // Encadeia split.
    .map((item) => item.trim().toLowerCase()) // Transforma elementos.
    .filter(Boolean); // Filtra elementos.

  if (
    // Verifica condição.
    !email || // Combina condições.
    email.length > 254 || // Combina condições.
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || // Combina condições.
    !emailsPermitidos.includes(email) || // Combina condições.
    !process.env.ADMIN_USER // Continua instrução.
  ) {
    // Continua instrução.
    return voltar(
      // Retorna resultado.
      res, // Continua instrução.
      "/recuperar-senha", // Define texto.
      "Nao foi possivel registrar a solicitacao com os dados informados.", // Define texto.
      400, // Continua instrução.
    ); // Fecha estrutura.
  } // Fecha estrutura.

  try {
    // Tenta operação.
    const db = req.app.locals.db; // Define db.
    const protocolo = crypto.randomUUID(); // Define protocolo.

    await db.execute(
      // Consulta banco.
      `INSERT INTO recuperacao_senha_admin
        (protocolo, usuario_admin, status, expira_em)
       VALUES (?, ?, 'pendente', DATE_ADD(NOW(), INTERVAL 15 MINUTE))`, // Continua instrução.
      [protocolo, process.env.ADMIN_USER], // Continua instrução.
    ); // Fecha estrutura.

    res.set("Cache-Control", "no-store"); // Define valor.

    return res.status(201).render("recuperacao-protocolo", { protocolo }); // Envia resposta.
  } catch (err) {
    // Trata erro.
    console.error(
      "Falha ao registrar recuperacao administrativa:",
      err.code || err.name,
    ); // Registra diagnóstico.
    return voltar(
      // Retorna resultado.
      res, // Continua instrução.
      "/recuperar-senha", // Define texto.
      "Nao foi possivel registrar a solicitacao. Verifique o banco de dados.", // Define texto.
      500, // Continua instrução.
    ); // Fecha estrutura.
  } // Fecha estrutura.
} // Fecha estrutura.

async function autorizarRecuperacao(req, res) {
  // Define autorizarRecuperacao.
  const protocolo = limpa(req.body.protocolo); // Define protocolo.
  const chave = req.body.chave; // Define chave.
  const protocoloValido =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      protocolo,
    ); // Define protocoloValido.

  if (
    !protocoloValido ||
    typeof chave !== "string" ||
    !chave ||
    chave.length > 512
  ) {
    // Verifica condição.
    return voltar(
      res,
      "/recuperar-senha",
      "Informe o protocolo e a chave interna.",
    ); // Retorna resultado.
  } // Fecha estrutura.

  const chaveConfigurada = process.env.ADMIN_RECUPERACAO_CHAVE || ""; // Define chaveConfigurada.
  const chaveBuffer = Buffer.from(chave, "utf8"); // Define chaveBuffer.
  const configuradaBuffer = Buffer.from(chaveConfigurada, "utf8"); // Define configuradaBuffer.

  const chaveCorreta = // Define chaveCorreta.
    configuradaBuffer.length >= 32 && // Combina condições.
    chaveBuffer.length === configuradaBuffer.length && // Atualiza valor.
    crypto.timingSafeEqual(chaveBuffer, configuradaBuffer); // Continua instrução.

  const db = req.app.locals.db; // Define db.
  let conexao; // Define conexao.

  try {
    // Tenta operação.
    conexao = await db.getConnection(); // Aguarda operação.
    await conexao.beginTransaction(); // Inicia transação.

    const [linhas] = await conexao.execute(
      // Consulta banco.
      `SELECT usuario_admin, status, tentativas,
              (expira_em > NOW()) AS vigente
       FROM recuperacao_senha_admin
       WHERE protocolo = ?
       FOR UPDATE`, // Continua instrução.
      [protocolo], // Continua instrução.
    ); // Fecha estrutura.

    const solicitacao = linhas[0]; // Define solicitacao.

    if (
      // Verifica condição.
      !solicitacao || // Combina condições.
      solicitacao.status !== "pendente" || // Combina condições.
      Number(solicitacao.vigente) !== 1 || // Combina condições.
      solicitacao.usuario_admin !== process.env.ADMIN_USER // Continua instrução.
    ) {
      // Continua instrução.
      await conexao.rollback(); // Desfaz transação.
      return voltar(
        // Retorna resultado.
        res, // Continua instrução.
        "/recuperar-senha", // Define texto.
        "Protocolo inválido, expirado ou já utilizado.", // Define texto.
        400, // Continua instrução.
      ); // Fecha estrutura.
    } // Fecha estrutura.

    if (!chaveCorreta) {
      // Verifica condição.
      await conexao.execute(
        // Consulta banco.
        `UPDATE recuperacao_senha_admin
         SET status = CASE WHEN tentativas >= 4 THEN 'recusada' ELSE status END,
             tentativas = tentativas + 1
         WHERE protocolo = ? AND status = 'pendente'`, // Continua instrução.
        [protocolo], // Continua instrução.
      ); // Fecha estrutura.

      await conexao.commit(); // Confirma transação.

      return voltar(
        // Retorna resultado.
        res, // Continua instrução.
        "/recuperar-senha", // Define texto.
        "Chave interna incorreta. Confira os dados e tente novamente.", // Define texto.
        403, // Continua instrução.
      ); // Fecha estrutura.
    } // Fecha estrutura.

    await conexao.execute(
      // Consulta banco.
      `UPDATE recuperacao_senha_admin
       SET status = 'aprovada'
       WHERE protocolo = ? AND status = 'pendente'`, // Continua instrução.
      [protocolo], // Continua instrução.
    ); // Fecha estrutura.

    await conexao.commit(); // Confirma transação.

    res.set("Cache-Control", "no-store"); // Define valor.

    for (const [id, item] of autorizacoes)
      if (item.expira <= Date.now()) autorizacoes.delete(id); // Percorre elementos.
    if (autorizacoes.size >= 10000)
      return voltar(
        res,
        "/recuperar-senha",
        "Muitas solicitações. Inicie novamente mais tarde.",
        503,
      ); // Verifica condição.
    autorizacoes.set(protocolo, {
      token: req.csrfToken,
      expira: Date.now() + 15 * 60 * 1000,
    }); // Define valor.
    return res.render("recuperacao-autorizada", { protocolo }); // Envia resposta.
  } catch (err) {
    // Trata erro.
    if (conexao) await conexao.rollback(); // Verifica condição.
    console.error(
      "Falha na autorizacao da recuperacao administrativa:",
      err.code || err.name,
    ); // Registra diagnóstico.
    return voltar(
      // Retorna resultado.
      res, // Continua instrução.
      "/recuperar-senha", // Define texto.
      "Nao foi possivel autorizar a recuperacao.", // Define texto.
      500, // Continua instrução.
    ); // Fecha estrutura.
  } finally {
    // Finaliza operação.
    if (conexao) conexao.release(); // Verifica condição.
  } // Fecha estrutura.
} // Fecha estrutura.

async function concluirRecuperacao(req, res) {
  // Define concluirRecuperacao.
  const protocolo = limpa(req.body.protocolo); // Define protocolo.
  const senha = req.body.senha; // Define senha.
  const confirmar = req.body.confirmar; // Define confirmar.

  if (
    // Verifica condição.
    !/^[0-9a-f-]{36}$/i.test(protocolo) || // Combina condições.
    !senhaNovaValida(senha, 12) || // Combina condições.
    senha !== confirmar // Continua instrução.
  ) {
    // Continua instrução.
    return voltar(
      // Retorna resultado.
      res, // Continua instrução.
      "/recuperar-senha", // Define texto.
      "Use uma senha de pelo menos 12 caracteres e até 72 bytes e confirme corretamente.", // Define texto.
      400, // Continua instrução.
    ); // Fecha estrutura.
  } // Fecha estrutura.

  const autorizacao = autorizacoes.get(protocolo); // Consulta valor.
  if (
    !autorizacao ||
    autorizacao.expira <= Date.now() ||
    !iguais(autorizacao.token, req.csrfToken)
  ) {
    // Verifica condição.
    return voltar(
      res,
      "/recuperar-senha",
      "Autorização inválida neste navegador. Inicie novamente.",
      403,
    ); // Retorna resultado.
  } // Fecha estrutura.

  const db = req.app.locals.db; // Define db.
  let conexao; // Define conexao.

  try {
    // Tenta operação.
    conexao = await db.getConnection(); // Aguarda operação.
    await conexao.beginTransaction(); // Inicia transação.

    const [linhas] = await conexao.execute(
      // Consulta banco.
      `SELECT usuario_admin
       FROM recuperacao_senha_admin
       WHERE protocolo = ?
         AND status = 'aprovada'
         AND expira_em > NOW()
       FOR UPDATE`, // Continua instrução.
      [protocolo], // Continua instrução.
    ); // Fecha estrutura.

    const solicitacao = linhas[0]; // Define solicitacao.

    if (
      // Verifica condição.
      !solicitacao || // Combina condições.
      solicitacao.usuario_admin !== process.env.ADMIN_USER // Continua instrução.
    ) {
      // Continua instrução.
      await conexao.rollback(); // Desfaz transação.
      return voltar(
        // Retorna resultado.
        res, // Continua instrução.
        "/recuperar-senha", // Define texto.
        "Autorizacao invalida ou expirada. Inicie uma nova solicitacao.", // Define texto.
        400, // Continua instrução.
      ); // Fecha estrutura.
    } // Fecha estrutura.

    const hash = await gerarHash(senha); // Aguarda operação.

    await conexao.execute(
      // Consulta banco.
      `INSERT INTO admin_credenciais (usuario_admin, senha_hash)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE senha_hash = VALUES(senha_hash)`, // Continua instrução.
      [solicitacao.usuario_admin, hash], // Continua instrução.
    ); // Fecha estrutura.

    await conexao.execute(
      // Consulta banco.
      `UPDATE recuperacao_senha_admin
       SET status = 'concluida', concluido_em = NOW()
       WHERE protocolo = ? AND status = 'aprovada'`, // Continua instrução.
      [protocolo], // Continua instrução.
    ); // Fecha estrutura.

    await conexao.commit(); // Confirma transação.

    autorizacoes.delete(protocolo); // Continua instrução.
    invalidarSessoesAdmin(); // Continua instrução.

    return voltar(
      // Retorna resultado.
      res, // Continua instrução.
      "/login", // Define texto.
      "Senha administrativa alterada com sucesso. Entre com a nova senha.", // Define texto.
      200, // Continua instrução.
    ); // Fecha estrutura.
  } catch (err) {
    // Trata erro.
    if (conexao) await conexao.rollback(); // Verifica condição.
    console.error(
      "Falha ao concluir recuperacao administrativa:",
      err.code || err.name,
    ); // Registra diagnóstico.
    return voltar(
      // Retorna resultado.
      res, // Continua instrução.
      "/recuperar-senha", // Define texto.
      "Nao foi possivel salvar a nova senha.", // Define texto.
      500, // Continua instrução.
    ); // Fecha estrutura.
  } finally {
    // Finaliza operação.
    if (conexao) conexao.release(); // Verifica condição.
  } // Fecha estrutura.
} // Fecha estrutura.
async function redefinirSenha(req, res) {
  // Define redefinirSenha.
  const token = req.params.token, // Extrai dados recebidos.
    usuario = await Usuario.buscarPorToken?.(token); // Aguarda operação.
  if (!usuario)
    // Verifica condição lógica.
    return voltar(res, "/recuperar-senha", "Link inválido ou expirado.", 400); // Retorna resultado.
  const senha = req.body.senha, // Extrai dados recebidos.
    confirmar = req.body.confirmar; // Atualiza valor.
  if (!senhaNovaValida(senha) || senha !== confirmar)
    // Verifica condição lógica.
    return voltar(
      // Retorna resultado.
      res, // Continua instrução.
      "/recuperar-senha", // Define texto.
      "Use senha de pelo menos 8 caracteres e confirme corretamente.", // Define texto.
    ); // Fecha estrutura.
  await Usuario.atualizarSenha(usuario.id, await gerarHash(senha)); // Executa operação assíncrona.
  return voltar(
    // Retorna resultado calculado.
    res, // Continua instrução.
    "/login", // Define texto.
    "Senha redefinida no modo de demonstração.", // Define texto.
    200, // Continua instrução.
  ); // Fecha estrutura.
} // Encerra bloco atual.
async function paginaRedefinir(req, res) {
  // Define função executável.
  const u = await Usuario.buscarPorToken?.(req.params.token); // Extrai dados recebidos.
  if (!u)
    // Verifica condição lógica.
    return voltar(res, "/recuperar-senha", "Link inválido ou expirado.", 400); // Retorna resultado.
  return res.render("redefinir-senha", { token: req.params.token }); // Retorna resultado calculado.
} // Encerra bloco atual.
function logout(req, res) {
  // Redireciona página solicitada.
  req.encerrarSessao(); // Continua instrução.
  res.redirect("/login"); // Redireciona acesso.
} // Fecha estrutura.
function sessaoAtual(req, res) {
  // Converte dados JSON.
  const u = req.usuario; // Define u.
  res.json({
    usuario: u ? { tipo: u.tipo, nome: u.nome, mesa: u.mesa } : null,
  }); // Processa JSON.
} // Fecha estrutura.
module.exports = {
  // Exporta funcionalidades disponíveis.
  loginCliente, // Continua instrução.
  loginConta, // Continua instrução.
  loginAdmin, // Continua instrução.
  cadastrar, // Continua instrução.
  recuperarSenha, // Continua instrução.
  autorizarRecuperacao, // Continua instrução.
  concluirRecuperacao, // Continua instrução.
  redefinirSenha, // Continua instrução.
  paginaRedefinir, // Continua instrução.
  logout, // Continua instrução.
  sessaoAtual, // Continua instrução.
}; // Fecha estrutura.
