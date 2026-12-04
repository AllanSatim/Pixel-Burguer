"use strict"; // Ativa modo estrito.

require("dotenv").config(); // Importa dependência do módulo.

const express = require("express"); // Importa dependência do módulo.
const path = require("node:path"); // Importa dependência do módulo.
const conexao = require("./src/config/db"); // Importa módulo ./src/config/db.

const { sessao } = require("./src/middlewares/sessao"); // Importa dependência do módulo.
const { csrf, cabecalhos } = require("./src/middlewares/seguranca"); // Importa dependência do módulo.

const app = express(); // Define valor de app.
const porta = Number(process.env.PORT) || 3000; // Define valor de porta.

app.engine("ejs", require("ejs").renderFile); // Configura opção EJS.
app.set("view engine", "ejs"); // Define configuração do sistema.
app.set("views", path.join(__dirname, "src", "views")); // Define configuração do sistema.

app.locals.db = conexao; // Atualiza valor da variável.

app.disable("x-powered-by"); // Configurações de segurança.
if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1); // Verifica condição de execução.
app.use(cabecalhos); // Registra middleware do Express.

app.use(express.json({ limit: "100kb" })); // Middlewares.
app.use(express.urlencoded({ extended: false, limit: "100kb" })); // Registra middleware do Express.

app.use("/css", express.static(path.join(__dirname, "public", "css"))); // Registra middleware do Express.
app.use("/js", express.static(path.join(__dirname, "public", "js"))); // Registra middleware do Express.
app.use("/images", express.static(path.join(__dirname, "public", "images"))); // Registra middleware do Express.

app.use( // Registra middleware ou rota.
  "/assets/images", // Define valor textual.
  express.static(path.join(__dirname, "public", "images")), // Completa instrução do bloco.
); // Registra middleware do Express.
app.use("/assets", express.static(path.join(__dirname, "public"))); // Preserva URLs legadas.

app.use(sessao); // Sessões.

app.use(csrf); // Registra middleware do Express.

app.get("/api/status", async (req, res) => { // Define função de retorno.
  // Status da API.
  let statusBanco = "offline"; // Define valor de statusBanco.

  try { // Inicia operação protegida.
    // Tenta executar a operação.
    await conexao.authenticate(); // Consulta banco.
    statusBanco = "online"; // Atualiza valor da variável.
  } catch (erro) { // Trata falha da operação.
    // Trata erro da operação.
    console.error("Erro no MySQL:", erro.code || erro.name); // Registra diagnóstico no terminal.
  } // Encerra estrutura de código.

  res.json({ // Envia resposta em JSON.
    // Processa dados em JSON.
    mensagem: "API Pixel Burguer funcionando!", // Define valor de mensagem.
    status: "online", // Define valor de status.
    banco: statusBanco, // Define valor de banco.
    modoDados: "mysql", // Define valor de modoDados.
  }); // Encerra estrutura de código.
}); // Encerra estrutura de código.

app.use("/api/imagens", require("./src/routes/imagens").criarRotasImagens()); // Importa módulo ./src/routes/imagens.
app.use("/api/categorias", require("./src/routes/categorias")); // Importa módulo ./src/routes/categorias.
app.use("/api/contato", require("./src/routes/contato")); // Importa módulo ./src/routes/contato.
app.use("/api/financeiro", require("./src/routes/financeiro")); // Registra middleware do Express.
app.use("/api/pedidos", require("./src/routes/pedidos")); // Registra middleware do Express.
app.use("/api/cardapio", require("./src/routes/cardapio")); // Registra middleware do Express.
app.use("/api/produtos", require("./src/routes/cardapio")); // Registra middleware do Express.

app.use("/", require("./src/routes/auth")); // Registra middleware do Express.
app.use("/", require("./src/routes/paginas")); // Registra middleware do Express.

app.use((req, res) => { // Registra middleware ou rota.
  // Registra middleware do Express.
  res.status(404).json({ // Envia resposta em JSON.
    // Processa dados em JSON.
    erro: "Rota não encontrada", // Define valor de erro.
  }); // Encerra estrutura de código.
}); // Encerra estrutura de código.

app.use((erro, req, res, next) => { // Registra middleware ou rota.
  // Tratamento de erros.
  console.error("Erro não tratado:", erro.code || erro.name); // Registra diagnóstico no terminal.
  if (res.headersSent) return next(erro); // Verifica condição de execução.

  res.status(erro.status || 500).json({ // Envia resposta em JSON.
    // Processa dados em JSON.
    erro: erro.status === 413 ? "Imagem ou requisição acima do limite permitido" : erro.status === 415 ? "Formato de requisição não suportado" : erro.status === 400 ? "Requisição inválida" : "Erro interno", // Define valor de erro.
  }); // Encerra estrutura de código.
}); // Encerra estrutura de código.

if (require.main === module) { // Verifica condição antes de executar.
  // Inicialização do servidor.
  app.listen(porta, async () => { // Define função de retorno.
    // Inicia servidor.
    console.log(`Pixel Burguer online em http://localhost:${porta}`); // Registra diagnóstico no terminal.

    try { // Inicia operação protegida.
      // Tenta executar a operação.
      await conexao.authenticate(); // Consulta banco.
      console.log("Conectado ao banco Pixel Burguer!"); // Registra diagnóstico no terminal.
    } catch (erro) { // Trata falha da operação.
      // Trata erro da operação.
      console.error("Erro ao conectar ao MySQL:", erro.code || erro.name); // Registra diagnóstico no terminal.
    } // Encerra estrutura de código.
  }); // Encerra estrutura de código.
} // Encerra estrutura de código.

module.exports = app; // Exportação da aplicação.
