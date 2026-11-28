// Ativa modo estrito.
"use strict";
// Importa módulo necessário.
const crypto = require("node:crypto");
// Importa módulo necessário.
const Usuario = require("../models/Usuario");
// Importa módulo necessário.
const { gerarHash, conferirSenha } = require("../utils/senhas");
const { invalidarSessoesAdmin } = require('../middlewares/sessao');
// Define função executável.
function limpa(v) {
  return typeof v === "string" ? v.trim() : "";
}
// Define código HTTP.
function voltar(res, url, msg, codigo = 400) {
  return res
    .status(codigo)
    .send(
      `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Pixel Burguer</title><link rel="stylesheet" href="/css/style.css"><link rel="stylesheet" href="/css/pixel-ui.css"><main style="max-width:600px;margin:80px auto;padding:35px"><h1>Pixel Burguer</h1><p>${msg}</p><a href="${url}" class="btn btn-primary">Voltar</a></main></html>`,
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
  const nome = limpa(req.body.admin_user);
  const senha = req.body.admin_password;

  if (!nome || typeof senha !== "string") {
    return voltar(res, "/login?erro=admin", "Preencha usuário e senha.", 401);
  }

  try {
    if (nome !== process.env.ADMIN_USER) {
      return voltar(res, "/login?erro=admin", "Usuário ou senha incorretos.", 401);
    }

    const db = req.app.locals.db;

    const [registros] = await db.execute(
      `SELECT senha_hash
       FROM admin_credenciais
       WHERE usuario_admin = ?
       LIMIT 1`,
      [nome],
    );

    const hashArmazenado =
      registros.length > 0
        ? registros[0].senha_hash
        : process.env.ADMIN_SENHA_HASH || "";

    const senhaCorreta = await conferirSenha(senha, hashArmazenado);

    if (!senhaCorreta) {
      return voltar(res, "/login?erro=admin", "Usuário ou senha incorretos.", 401);
    }

    req.autenticar({
      tipo: "admin",
      nome: "Administrador",
      identificador: "admin",
    });

    return res.redirect("/admin");
  } catch (err) {
    console.error("Falha no login admin:", err);
    return voltar(res, "/login", "Erro no login.", 500);
  }
}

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
  const email = String(req.body.email || "").trim().toLowerCase();
  const emailsPermitidos = (process.env.ADMIN_RECUPERACAO_EMAILS || "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !emailsPermitidos.includes(email) ||
    !process.env.ADMIN_USER
  ) {
    return voltar(
      res,
      "/recuperar-senha",
      "Nao foi possivel registrar a solicitacao com os dados informados.",
      400,
    );
  }

  try {
    const db = req.app.locals.db;
    const protocolo = crypto.randomUUID();

    await db.execute(
      `INSERT INTO recuperacao_senha_admin
        (protocolo, usuario_admin, status, expira_em)
       VALUES (?, ?, 'pendente', DATE_ADD(NOW(), INTERVAL 15 MINUTE))`,
      [protocolo, process.env.ADMIN_USER],
    );

    res.set("Cache-Control", "no-store");

    return res.status(201).send(`
      <!doctype html>
      <html lang="pt-BR">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Protocolo de Recuperacao - Pixel Burguer</title>
        <link rel="stylesheet" href="/css/style.css">
        <link rel="stylesheet" href="/css/pixel-ui.css">
      </head>
      <body>
        <main class="auth-wrapper">
          <section class="auth-card-recovery">
            <h1 class="auth-title">Solicitacao registrada</h1>
            <p class="auth-subtitle">
              O e-mail informado foi aceito. Guarde o protocolo abaixo
              para continuar a recuperacao.
            </p>
            <p><strong>Protocolo:</strong></p>
            <p style="word-break:break-all;font-weight:bold">
              ${protocolo}
            </p>
            <p>Validade: 15 minutos.</p>
            <p>Informe a chave interna para autorizar a recuperacao:</p>
            <form action="/auth/recuperar-senha/autorizar" method="post">
              <input type="hidden" name="protocolo" value="${protocolo}">
              <label>Chave interna
                <input type="password" name="chave" autocomplete="off" required>
              </label>
              <button class="btn btn-primary" type="submit">Autorizar recuperação</button>
            </form>
            <a class="btn btn-primary" href="/recuperar-senha">
              Voltar
            </a>
          </section>
        </main>
      </body>
      </html>
    `);
  } catch (err) {
    console.error("Falha ao registrar recuperacao administrativa:", err);
    return voltar(
      res,
      "/recuperar-senha",
      "Nao foi possivel registrar a solicitacao. Verifique o banco de dados.",
      500,
    );
  }
}async function autorizarRecuperacao(req, res) {
  const protocolo = limpa(req.body.protocolo);
  const chave = req.body.chave;
  const protocoloValido = /^[0-9a-f-]{36}$/i.test(protocolo);

  if (!protocoloValido || typeof chave !== "string" || !chave) {
    return voltar(res, "/recuperar-senha", "Informe o protocolo e a chave interna.");
  }

  const chaveConfigurada = process.env.ADMIN_RECUPERACAO_CHAVE || "";
  const chaveBuffer = Buffer.from(chave, "utf8");
  const configuradaBuffer = Buffer.from(chaveConfigurada, "utf8");

  const chaveCorreta =
    configuradaBuffer.length > 0 &&
    chaveBuffer.length === configuradaBuffer.length &&
    crypto.timingSafeEqual(chaveBuffer, configuradaBuffer);

  const db = req.app.locals.db;
  let conexao;

  try {
    conexao = await db.getConnection();
    await conexao.beginTransaction();

    const [linhas] = await conexao.execute(
      `SELECT usuario_admin, status, tentativas,
              (expira_em > NOW()) AS vigente
       FROM recuperacao_senha_admin
       WHERE protocolo = ?
       FOR UPDATE`,
      [protocolo],
    );

    const solicitacao = linhas[0];

    if (
      !solicitacao ||
      solicitacao.status !== "pendente" ||
      Number(solicitacao.vigente) !== 1 ||
      solicitacao.usuario_admin !== process.env.ADMIN_USER
    ) {
      await conexao.rollback();
      return voltar(
        res,
        "/recuperar-senha",
        "Protocolo inválido, expirado ou já utilizado.",
        400,
      );
    }

    if (!chaveCorreta) {
      await conexao.execute(
        `UPDATE recuperacao_senha_admin
         SET status = CASE WHEN tentativas >= 4 THEN 'recusada' ELSE status END,
             tentativas = tentativas + 1
         WHERE protocolo = ? AND status = 'pendente'`,
        [protocolo],
      );

      await conexao.commit();

      return voltar(
        res,
        "/recuperar-senha",
        "Chave interna incorreta. Confira os dados e tente novamente.",
        403,
      );
    }

    await conexao.execute(
      `UPDATE recuperacao_senha_admin
       SET status = 'aprovada'
       WHERE protocolo = ? AND status = 'pendente'`,
      [protocolo],
    );

    await conexao.commit();

    res.set("Cache-Control", "no-store");

    return res.send(`
      <!doctype html>
      <html lang="pt-BR">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Nova senha - Pixel Burguer</title>
        <link rel="stylesheet" href="/css/style.css">
        <link rel="stylesheet" href="/css/pixel-ui.css">
      </head>
      <body>
        <main class="auth-wrapper">
          <section class="auth-card-recovery">
            <h1 class="auth-title">Autorização confirmada</h1>
            <p class="auth-subtitle">Cadastre sua nova senha administrativa.</p>
            <form action="/auth/recuperar-senha/redefinir" method="post">
              <input type="hidden" name="protocolo" value="${protocolo}">
              <label>Nova senha
                <input type="password" name="senha" minlength="12"
                  maxlength="128" autocomplete="new-password" required>
              </label>
              <label>Confirmar nova senha
                <input type="password" name="confirmar" minlength="12"
                  maxlength="128" autocomplete="new-password" required>
              </label>
              <button class="btn btn-primary" type="submit">
                Salvar nova senha
              </button>
            </form>
          </section>
        </main>
      </body>
      </html>
    `);
  } catch (err) {
    if (conexao) await conexao.rollback();
    console.error("Falha na autorizacao da recuperacao administrativa:", err);
    return voltar(
      res,
      "/recuperar-senha",
      "Nao foi possivel autorizar a recuperacao.",
      500,
    );
  } finally {
    if (conexao) conexao.release();
  }
}

async function concluirRecuperacao(req, res) {
  const protocolo = limpa(req.body.protocolo);
  const senha = req.body.senha;
  const confirmar = req.body.confirmar;

  if (
    !/^[0-9a-f-]{36}$/i.test(protocolo) ||
    typeof senha !== "string" ||
    senha.length < 12 ||
    senha.length > 128 ||
    senha !== confirmar
  ) {
    return voltar(
      res,
      "/recuperar-senha",
      "Use uma senha de 12 a 128 caracteres e confirme corretamente.",
      400,
    );
  }

  const db = req.app.locals.db;
  let conexao;

  try {
    conexao = await db.getConnection();
    await conexao.beginTransaction();

    const [linhas] = await conexao.execute(
      `SELECT usuario_admin
       FROM recuperacao_senha_admin
       WHERE protocolo = ?
         AND status = 'aprovada'
         AND expira_em > NOW()
       FOR UPDATE`,
      [protocolo],
    );

    const solicitacao = linhas[0];

    if (
      !solicitacao ||
      solicitacao.usuario_admin !== process.env.ADMIN_USER
    ) {
      await conexao.rollback();
      return voltar(
        res,
        "/recuperar-senha",
        "Autorizacao invalida ou expirada. Inicie uma nova solicitacao.",
        400,
      );
    }

    const hash = await gerarHash(senha);

    await conexao.execute(
      `INSERT INTO admin_credenciais (usuario_admin, senha_hash)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE senha_hash = VALUES(senha_hash)`,
      [solicitacao.usuario_admin, hash],
    );

    await conexao.execute(
      `UPDATE recuperacao_senha_admin
       SET status = 'concluida', concluido_em = NOW()
       WHERE protocolo = ? AND status = 'aprovada'`,
      [protocolo],
    );

    await conexao.commit();

    invalidarSessoesAdmin();

    return voltar(
      res,
      "/login",
      "Senha administrativa alterada com sucesso. Entre com a nova senha.",
      200,
    );
  } catch (err) {
    if (conexao) await conexao.rollback();
    console.error("Falha ao concluir recuperacao administrativa:", err);
    return voltar(
      res,
      "/recuperar-senha",
      "Nao foi possivel salvar a nova senha.",
      500,
    );
  } finally {
    if (conexao) conexao.release();
  }
}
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
    `<html lang="pt-BR"><meta charset="utf-8"><link rel="stylesheet" href="/css/style.css"><link rel="stylesheet" href="/css/pixel-ui.css"><main style="max-width:520px;margin:90px auto"><h1>Redefinir senha</h1><form action="/redefinir-senha/${req.params.token}" method="post"><label>Nova senha<input type="password" name="senha" minlength="8" required></label><label>Confirmar senha<input type="password" name="confirmar" minlength="8" required></label><button class="btn btn-primary">Salvar senha</button></form></main></html>`,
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
  autorizarRecuperacao,
  concluirRecuperacao,
  redefinirSenha,
  paginaRedefinir,
  logout,
  sessaoAtual,
};




