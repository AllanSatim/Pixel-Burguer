"use strict"; // Ativa modo estrito.
const crypto = require("node:crypto"); // Importa módulo necessário.
const Usuario = require("../models/Usuario"); // Importa módulo necessário.
const { // Extrai valores da estrutura.
  gerarHash, // Completa instrução do bloco.
  conferirSenha, // Completa instrução do bloco.
  senhaNovaValida, // Completa instrução do bloco.
} = require("../utils/senhas"); // Importa módulo necessário.
const { invalidarSessoesAdmin } = require("../middlewares/sessao"); // Importa dependência do módulo.
const { iguais } = require("../middlewares/seguranca"); // Importa dependência do módulo.
const autorizacoes = new Map(); // Define valor de autorizacoes.
function limpa(v) { // Define função limpa.
  // Define função executável.
  return typeof v === "string" ? v.trim() : ""; // Retorna resultado da operação.
} // Encerra estrutura de código.
function voltar(res, url, msg, codigo = 400) { // Define função voltar.
  // Define código HTTP.
  return res // Retorna resultado da operação.
    .status(codigo) // Define status HTTP.
    .render("mensagem", { mensagem: msg, voltarUrl: url }); // Renderiza página.
} // Encerra estrutura de código.
function loginCliente(req, res) { // Define função loginCliente.
  // Autentica usuário informado.
  const nome = limpa(req.body.cliente_nome), // Extrai dados recebidos.
    mesa = limpa(req.body.numero_mesa); // Atualiza valor da variável.
  if (!nome || !mesa || nome.length > 60 || mesa.length > 25) // Verifica condição antes de executar.
    // Verifica condição lógica.
    return voltar(res, "/login", "Informe seu nome e sua mesa."); // Retorna resultado da operação.
  req.autenticar({ // Completa instrução do bloco.
    // Executa instrução definida.
    tipo: "cliente", // Define valor de tipo.
    nome, // Continua instrução em execução.
    mesa, // Continua instrução em execução.
    identificador: crypto.randomUUID(), // Define valor de identificador.
  }); // Encerra estrutura de código.
  return res.redirect("/cardapio"); // Retorna resultado calculado.
} // Encerra bloco atual.
async function loginAdmin(req, res) { // Define função loginAdmin.
  // Autentica usuário informado.
  const nome = limpa(req.body.admin_user); // Define valor de nome.
  const senha = req.body.admin_password; // Define valor de senha.

  if ( // Verifica condição antes de executar.
    !nome || // Continua avaliação da expressão.
    nome.length > 254 || // Continua avaliação da expressão.
    typeof senha !== "string" || // Continua avaliação da expressão.
    Buffer.byteLength(senha, "utf8") > 512 // Completa instrução do bloco.
  ) { // Completa instrução do bloco.
    // Verifica condição de execução.
    return voltar(res, "/login?erro=admin", "Preencha usuário e senha.", 401); // Retorna resultado da operação.
  } // Encerra estrutura de código.

  try { // Inicia operação protegida.
    // Tenta executar a operação.
    if (nome !== process.env.ADMIN_USER) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      return voltar( // Retorna resultado da operação.
        res, // Completa instrução do bloco.
        "/login?erro=admin", // Define valor textual.
        "Usuário ou senha incorretos.", // Define valor textual.
        401, // Completa instrução do bloco.
      ); // Retorna resultado da operação.
    } // Encerra estrutura de código.

    const { AdminCredencial } = require('../models/entities'); // Importa módulo ../models/entities.
    const registro = await AdminCredencial.findByPk(nome); // Consulta registro pela chave primária.
    const hashArmazenado = registro?.senha_hash || process.env.ADMIN_SENHA_HASH || ''; // Inicializa variável hashArmazenado.

    const senhaCorreta = await conferirSenha(senha, hashArmazenado); // Aguarda conclusão da operação.

    if (!senhaCorreta) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      return voltar( // Retorna resultado da operação.
        res, // Completa instrução do bloco.
        "/login?erro=admin", // Define valor textual.
        "Usuário ou senha incorretos.", // Define valor textual.
        401, // Completa instrução do bloco.
      ); // Retorna resultado da operação.
    } // Encerra estrutura de código.

    req.autenticar({ // Completa instrução do bloco.
      // Continua instrução em execução.
      tipo: "admin", // Define valor de tipo.
      nome: "Administrador", // Define valor de nome.
      identificador: "admin", // Define valor de identificador.
    }); // Encerra estrutura de código.

    return res.redirect("/admin"); // Envia resposta ao cliente.
  } catch (err) { // Trata falha da operação.
    // Trata erro da operação.
    console.error("Falha no login admin:", err.code || err.name); // Registra diagnóstico no terminal.
    return voltar(res, "/login", "Erro no login.", 500); // Retorna resultado da operação.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.

async function loginConta(req, res) { // Define função loginConta.
  // Define valor de loginConta.
  const email = limpa(req.body?.email).toLowerCase(); // Define valor de email.
  const senha = req.body?.password; // Define valor de senha.
  const mesa = limpa(req.body?.numero_mesa); // Define valor de mesa.
  const falha = () => // Inicializa variável falha.
    voltar(res, "/login", "E-mail, senha ou mesa inválidos.", 401); // Define valor de falha.
  if ( // Verifica condição antes de executar.
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || // Continua avaliação da expressão.
    email.length > 150 || // Continua avaliação da expressão.
    !mesa || // Continua avaliação da expressão.
    mesa.length > 25 || // Continua avaliação da expressão.
    typeof senha !== "string" || // Continua avaliação da expressão.
    Buffer.byteLength(senha, "utf8") > 512 // Completa instrução do bloco.
  ) // Encerra estrutura de código.
    return falha(); // Verifica condição de execução.
  try { // Inicia operação protegida.
    // Tenta executar a operação.
    const usuario = await Usuario.buscarPorEmail(email); // Aguarda conclusão da operação.
    if ( // Verifica condição antes de executar.
      !usuario || // Continua avaliação da expressão.
      !(await conferirSenha(senha, usuario.senhaHash ?? usuario.senha_hash)) // Completa instrução do bloco.
    ) // Encerra estrutura de código.
      return falha(); // Verifica condição de execução.
    if (!Number.isSafeInteger(Number(usuario.id)) || Number(usuario.id) <= 0) // Verifica condição antes de executar.
      return falha(); // Verifica condição de execução.
    req.autenticar({ // Completa instrução do bloco.
      tipo: "cliente", // Define propriedade tipo.
      id: Number(usuario.id), // Define propriedade id.
      nome: usuario.nome, // Define propriedade nome.
      mesa, // Completa instrução do bloco.
      identificador: `usuario:${usuario.id}`, // Define propriedade identificador.
    }); // Continua instrução em execução.
    return res.redirect("/cardapio"); // Envia resposta ao cliente.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    console.error("Falha no login da conta:", e.code || e.name); // Registra diagnóstico no terminal.
    return voltar(res, "/login", "Não foi possível entrar na conta.", 500); // Retorna resultado da operação.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.

async function cadastrar(req, res) { // Define função cadastrar.
  // Define valor de cadastrar.
  const nome = limpa(req.body.fullname), // Extrai dados recebidos.
    email = limpa(req.body.email).toLowerCase(), // Atualiza valor da variável.
    telefone = limpa(req.body.phone); // Atualiza valor da variável.
  const senha = req.body.password, // Extrai dados recebidos.
    confirmacao = req.body.confirm_password; // Atualiza valor da variável.
  if ( // Verifica condição antes de executar.
    // Verifica condição lógica.
    !nome || // Combina condições da expressão.
    nome.length > 100 || // Combina condições da expressão.
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || // Combina condições da expressão.
    !telefone || // Continua avaliação da expressão.
    telefone.length > 20 || // Continua avaliação da expressão.
    email.length > 150 || // Combina condições da expressão.
    !senhaNovaValida(senha) || // Combina condições da expressão.
    senha !== confirmacao || // Combina condições da expressão.
    !req.body.terms // Continua instrução em execução.
  ) // Encerra estrutura de código.
    // Encerra estrutura de código.
    return voltar( // Retorna resultado da operação.
      // Retorna resultado calculado.
      res, // Continua instrução em execução.
      "/cadastro", // Define valor de texto.
      "Preencha os campos corretamente e use uma senha de pelo menos 8 caracteres e até 72 bytes.", // Define valor de texto.
    ); // Encerra estrutura de código.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    if (await Usuario.buscarPorEmail(email)) // Verifica condição antes de executar.
      // Verifica condição lógica.
      return voltar(res, "/cadastro", "Esse e-mail já está cadastrado.", 409); // Retorna resultado da operação.
    await Usuario.criar({ // Aguarda conclusão da operação.
      // Executa operação assíncrona.
      nome, // Continua instrução em execução.
      email, // Continua instrução em execução.
      telefone, // Continua instrução em execução.
      senhaHash: await gerarHash(senha), // Aguarda conclusão da operação.
    }); // Encerra estrutura de código.
    return voltar( // Retorna resultado da operação.
      // Retorna resultado calculado.
      res, // Continua instrução em execução.
      "/login", // Define valor de texto.
      "Cadastro realizado! Entre com seu e-mail, senha e número da mesa na opção Conta cadastrada.", // Define valor de texto.
      201, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } catch (e) { // Trata falha da operação.
    // Trata falha encontrada.
    if (e.name === "SequelizeUniqueConstraintError") return voltar(res, "/cadastro", "Esse e-mail já está cadastrado.", 409); // Verifica condição antes de executar.
    console.error("Falha no cadastro:", e.code || e.name); // Registra diagnóstico no terminal.
    return voltar( // Retorna resultado da operação.
      // Retorna resultado da operação.
      res, // Continua instrução em execução.
      "/cadastro", // Define valor de texto.
      "Não foi possível realizar o cadastro.", // Define valor de texto.
      500, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
} // Encerra bloco atual.
async function recuperarSenha(req, res) { // Define função recuperarSenha.
  // Define função executável.
  const email = String(req.body.email || "") // Inicializa variável email.
    .trim() // Encadeia método da expressão.
    .toLowerCase(); // Define valor de email.
  const emailsPermitidos = (process.env.ADMIN_RECUPERACAO_EMAILS || "") // Define valor de emailsPermitidos.
    .split(",") // Encadeia método split.
    .map((item) => item.trim().toLowerCase()) // Transforma elementos.
    .filter(Boolean); // Filtra elementos.

  if ( // Verifica condição antes de executar.
    // Verifica condição de execução.
    !email || // Combina condições da expressão.
    email.length > 254 || // Combina condições da expressão.
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || // Combina condições da expressão.
    !emailsPermitidos.includes(email) || // Combina condições da expressão.
    !process.env.ADMIN_USER // Continua instrução em execução.
  ) { // Completa instrução do bloco.
    // Continua instrução em execução.
    return voltar( // Retorna resultado da operação.
      // Retorna resultado da operação.
      res, // Continua instrução em execução.
      "/recuperar-senha", // Define valor de texto.
      "Nao foi possivel registrar a solicitacao com os dados informados.", // Define valor de texto.
      400, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.

  try { // Inicia operação protegida.
    // Tenta executar a operação.
    const { Recuperacao } = require('../models/entities'); // Importa módulo ../models/entities.
    const protocolo = crypto.randomUUID(); // Inicializa variável protocolo.
    await Recuperacao.create({ protocolo, usuario_admin: process.env.ADMIN_USER, expira_em: new Date(Date.now() + 15 * 60 * 1000) }); // Cria registro ou objeto.

    res.set("Cache-Control", "no-store"); // Define valor de valor.

    return res.status(201).render("recuperacao-protocolo", { protocolo }); // Envia resposta ao cliente.
  } catch (err) { // Trata falha da operação.
    // Trata erro da operação.
    console.error( // Registra mensagem no terminal.
      "Falha ao registrar recuperacao administrativa:", // Define valor textual.
      err.code || err.name, // Continua avaliação da expressão.
    ); // Registra diagnóstico no terminal.
    return voltar( // Retorna resultado da operação.
      // Retorna resultado da operação.
      res, // Continua instrução em execução.
      "/recuperar-senha", // Define valor de texto.
      "Nao foi possivel registrar a solicitacao. Verifique o banco de dados.", // Define valor de texto.
      500, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.

async function autorizarRecuperacao(req, res) { // Define função autorizarRecuperacao.
  // Define valor de autorizarRecuperacao.
  const protocolo = limpa(req.body.protocolo); // Define valor de protocolo.
  const chave = req.body.chave; // Define valor de chave.
  const protocoloValido = // Inicializa variável protocoloValido.
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test( // Completa instrução do bloco.
      protocolo, // Completa instrução do bloco.
    ); // Define valor de protocoloValido.

  if ( // Verifica condição antes de executar.
    !protocoloValido || // Continua avaliação da expressão.
    typeof chave !== "string" || // Continua avaliação da expressão.
    !chave || // Continua avaliação da expressão.
    chave.length > 512 // Completa instrução do bloco.
  ) { // Completa instrução do bloco.
    // Verifica condição de execução.
    return voltar( // Retorna resultado da operação.
      res, // Completa instrução do bloco.
      "/recuperar-senha", // Define valor textual.
      "Informe o protocolo e a chave interna.", // Define valor textual.
    ); // Retorna resultado da operação.
  } // Encerra estrutura de código.

  const chaveConfigurada = process.env.ADMIN_RECUPERACAO_CHAVE || ""; // Define valor de chaveConfigurada.
  const chaveBuffer = Buffer.from(chave, "utf8"); // Define valor de chaveBuffer.
  const configuradaBuffer = Buffer.from(chaveConfigurada, "utf8"); // Define valor de configuradaBuffer.

  const chaveCorreta = // Define valor de chaveCorreta.
    configuradaBuffer.length >= 32 && // Combina condições da expressão.
    chaveBuffer.length === configuradaBuffer.length && // Atualiza valor da variável.
    crypto.timingSafeEqual(chaveBuffer, configuradaBuffer); // Continua instrução em execução.

  try { // Inicia operação protegida.
    const { sequelize, Recuperacao } = require('../models/entities'); // Importa módulo ../models/entities.
    const resultado = await sequelize.transaction(async transaction => { // Inicia transação do banco.
      const r = await Recuperacao.findOne({ where: { protocolo }, transaction, lock: transaction.LOCK.UPDATE }); // Consulta primeiro registro correspondente.
      if (!r || r.status !== 'pendente' || new Date(r.expira_em) <= new Date() || r.usuario_admin !== process.env.ADMIN_USER) return 'invalido'; // Verifica condição antes de executar.
      if (!chaveCorreta) { // Verifica condição antes de executar.
        const tentativas = r.tentativas + 1; // Inicializa variável tentativas.
        await r.update({ tentativas, status: tentativas >= 5 ? 'recusada' : 'pendente' }, { transaction }); // Atualiza dados do registro.
        return 'chave'; // Retorna resultado da operação.
      } // Encerra estrutura de código.
      await r.update({ status: 'aprovada' }, { transaction }); // Atualiza dados do registro.
      return 'ok'; // Retorna resultado da operação.
    }); // Encerra estrutura de código.
    if (resultado === 'invalido') return voltar(res, '/recuperar-senha', 'Protocolo inválido, expirado ou já utilizado.'); // Verifica condição antes de executar.
    if (resultado === 'chave') return voltar(res, '/recuperar-senha', 'Chave interna incorreta. Confira os dados e tente novamente.', 403); // Verifica condição antes de executar.

    res.set("Cache-Control", "no-store"); // Define valor de valor.

    for (const [id, item] of autorizacoes) // Percorre elementos da coleção.
      if (item.expira <= Date.now()) autorizacoes.delete(id); // Percorre elementos.
    if (autorizacoes.size >= 10000) // Verifica condição antes de executar.
      return voltar( // Retorna resultado da operação.
        res, // Completa instrução do bloco.
        "/recuperar-senha", // Define valor textual.
        "Muitas solicitações. Inicie novamente mais tarde.", // Define valor textual.
        503, // Completa instrução do bloco.
      ); // Verifica condição de execução.
    autorizacoes.set(protocolo, { // Completa instrução do bloco.
      token: req.csrfToken, // Define propriedade token.
      expira: Date.now() + 15 * 60 * 1000, // Define propriedade expira.
    }); // Define valor de valor.
    return res.render("recuperacao-autorizada", { protocolo }); // Envia resposta ao cliente.
  } catch (err) { // Trata falha da operação.
    // Trata erro da operação.
    console.error( // Registra mensagem no terminal.
      "Falha na autorizacao da recuperacao administrativa:", // Define valor textual.
      err.code || err.name, // Continua avaliação da expressão.
    ); // Registra diagnóstico no terminal.
    return voltar( // Retorna resultado da operação.
      // Retorna resultado da operação.
      res, // Continua instrução em execução.
      "/recuperar-senha", // Define valor de texto.
      "Nao foi possivel autorizar a recuperacao.", // Define valor de texto.
      500, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.

async function concluirRecuperacao(req, res) { // Define função concluirRecuperacao.
  // Define valor de concluirRecuperacao.
  const protocolo = limpa(req.body.protocolo); // Define valor de protocolo.
  const senha = req.body.senha; // Define valor de senha.
  const confirmar = req.body.confirmar; // Define valor de confirmar.

  if ( // Verifica condição antes de executar.
    // Verifica condição de execução.
    !/^[0-9a-f-]{36}$/i.test(protocolo) || // Combina condições da expressão.
    !senhaNovaValida(senha, 12) || // Combina condições da expressão.
    senha !== confirmar // Continua instrução em execução.
  ) { // Completa instrução do bloco.
    // Continua instrução em execução.
    return voltar( // Retorna resultado da operação.
      // Retorna resultado da operação.
      res, // Continua instrução em execução.
      "/recuperar-senha", // Define valor de texto.
      "Use uma senha de pelo menos 12 caracteres e até 72 bytes e confirme corretamente.", // Define valor de texto.
      400, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.

  const autorizacao = autorizacoes.get(protocolo); // Consulta valor.
  if ( // Verifica condição antes de executar.
    !autorizacao || // Continua avaliação da expressão.
    autorizacao.expira <= Date.now() || // Continua avaliação da expressão.
    !iguais(autorizacao.token, req.csrfToken) // Completa instrução do bloco.
  ) { // Completa instrução do bloco.
    // Verifica condição de execução.
    return voltar( // Retorna resultado da operação.
      res, // Completa instrução do bloco.
      "/recuperar-senha", // Define valor textual.
      "Autorização inválida neste navegador. Inicie novamente.", // Define valor textual.
      403, // Completa instrução do bloco.
    ); // Retorna resultado da operação.
  } // Encerra estrutura de código.

  try { // Inicia operação protegida.
    const { sequelize, Recuperacao, AdminCredencial } = require('../models/entities'); // Importa módulo ../models/entities.
    const hash = await gerarHash(senha); // Inicializa variável hash.
    const ok = await sequelize.transaction(async transaction => { // Inicia transação do banco.
      const r = await Recuperacao.findOne({ where: { protocolo }, transaction, lock: transaction.LOCK.UPDATE }); // Consulta primeiro registro correspondente.
      if (!r || r.status !== 'aprovada' || new Date(r.expira_em) <= new Date() || r.usuario_admin !== process.env.ADMIN_USER) return false; // Verifica condição antes de executar.
      await AdminCredencial.upsert({ usuario_admin: r.usuario_admin, senha_hash: hash, atualizado_em: new Date() }, { transaction }); // Aguarda conclusão da operação.
      await r.update({ status: 'concluida', concluido_em: new Date() }, { transaction }); // Atualiza dados do registro.
      return true; // Retorna resultado da operação.
    }); // Encerra estrutura de código.
    if (!ok) return voltar(res, '/recuperar-senha', 'Autorização inválida ou expirada. Inicie uma nova solicitação.'); // Verifica condição antes de executar.

    autorizacoes.delete(protocolo); // Continua instrução em execução.
    invalidarSessoesAdmin(); // Continua instrução em execução.

    return voltar( // Retorna resultado da operação.
      // Retorna resultado da operação.
      res, // Continua instrução em execução.
      "/login", // Define valor de texto.
      "Senha administrativa alterada com sucesso. Entre com a nova senha.", // Define valor de texto.
      200, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } catch (err) { // Trata falha da operação.
    // Trata erro da operação.
    console.error( // Registra mensagem no terminal.
      "Falha ao concluir recuperacao administrativa:", // Define valor textual.
      err.code || err.name, // Continua avaliação da expressão.
    ); // Registra diagnóstico no terminal.
    return voltar( // Retorna resultado da operação.
      // Retorna resultado da operação.
      res, // Continua instrução em execução.
      "/recuperar-senha", // Define valor de texto.
      "Nao foi possivel salvar a nova senha.", // Define valor de texto.
      500, // Continua instrução em execução.
    ); // Encerra estrutura de código.
  } // Encerra estrutura de código.
} // Encerra estrutura de código.
// Links legados de redefinição por token não são emitidos pelo sistema atual.
async function redefinirSenha(req, res) { // Define função redefinirSenha.
  return voltar(res, '/recuperar-senha', 'Link inválido ou expirado. Use o fluxo de recuperação atual.', 400); // Retorna resultado da operação.
} // Encerra estrutura de código.
async function paginaRedefinir(req, res) { // Define função paginaRedefinir.
  return voltar(res, '/recuperar-senha', 'Link inválido ou expirado. Use o fluxo de recuperação atual.', 400); // Retorna resultado da operação.
} // Encerra estrutura de código.
function logout(req, res) { // Define função logout.
  // Redireciona página solicitada.
  req.encerrarSessao(); // Continua instrução em execução.
  res.redirect("/login"); // Redireciona acesso.
} // Encerra estrutura de código.
function sessaoAtual(req, res) { // Define função sessaoAtual.
  // Converte dados JSON.
  const u = req.usuario; // Define valor de u.
  res.json({ // Envia resposta em JSON.
    usuario: u ? { tipo: u.tipo, nome: u.nome, mesa: u.mesa } : null, // Define propriedade usuario.
  }); // Processa dados em JSON.
} // Encerra estrutura de código.
module.exports = { // Exporta funcionalidades do módulo.
  // Exporta funcionalidades disponíveis.
  loginCliente, // Continua instrução em execução.
  loginConta, // Continua instrução em execução.
  loginAdmin, // Continua instrução em execução.
  cadastrar, // Continua instrução em execução.
  recuperarSenha, // Continua instrução em execução.
  autorizarRecuperacao, // Continua instrução em execução.
  concluirRecuperacao, // Continua instrução em execução.
  redefinirSenha, // Continua instrução em execução.
  paginaRedefinir, // Continua instrução em execução.
  logout, // Continua instrução em execução.
  sessaoAtual, // Continua instrução em execução.
}; // Encerra estrutura de código.
