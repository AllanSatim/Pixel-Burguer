"use strict"; // Ativa modo estrito.

require("dotenv").config(); // Importa dependência.

const express = require("express"); // Importa dependência.
const path = require("node:path"); // Importa dependência.
const mysql = require("mysql2/promise"); // Importa dependência.

const { sessao } = require("./middlewares/sessao"); // Importa dependência.
const { csrf, cabecalhos } = require("./middlewares/seguranca"); // Importa dependência.

const app = express(); // Define app.
const porta = Number(process.env.PORT) || 3000; // Define porta.

app.engine("ejs", require("ejs").renderFile); // Configura EJS.
app.set("view engine", "ejs"); // Define configuração.
app.set("views", path.join(__dirname, "views")); // Define configuração.

const conexao = mysql.createPool({
  // Define conexao.
  host: process.env.DB_HOST || "127.0.0.1", // Define host.
  port: Number(process.env.DB_PORT) || 3306, // Define port.
  user: process.env.DB_USER || "root", // Define user.
  password: process.env.DB_PASSWORD || "", // Define password.
  database: process.env.DB_NAME || "pixel_burguer", // Define database.
  waitForConnections: true, // Define waitForConnections.
  connectionLimit: 10, // Define connectionLimit.
  queueLimit: 0, // Define queueLimit.
}); // Fecha estrutura.

app.locals.db = conexao; // Atualiza valor.

app.disable("x-powered-by"); // Configurações de segurança.
if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1); // Verifica condição.
app.use(cabecalhos); // Registra middleware.

app.use(express.json({ limit: "100kb" })); // Middlewares.
app.use(express.urlencoded({ extended: false, limit: "100kb" })); // Registra middleware.

app.use("/css", express.static(path.join(__dirname, "public", "css"))); // Registra middleware.
app.use("/js", express.static(path.join(__dirname, "public", "js"))); // Registra middleware.
app.use("/images", express.static(path.join(__dirname, "public", "images"))); // Registra middleware.

app.use(
  "/assets/images",
  express.static(path.join(__dirname, "public", "images")),
); // Registra middleware.
app.use("/assets", express.static(path.join(__dirname, "legacy", "assets"))); // Preserva URLs legadas.

app.use(sessao); // Sessões.

app.use(csrf); // Registra middleware.

app.get("/api/status", async (req, res) => {
  // Status da API.
  let statusBanco = "offline"; // Define statusBanco.

  try {
    // Tenta operação.
    await conexao.query("SELECT 1"); // Consulta banco.
    statusBanco = "online"; // Atualiza valor.
  } catch (erro) {
    // Trata erro.
    console.error("Erro no MySQL:", erro.code || erro.name); // Registra diagnóstico.
  } // Fecha estrutura.

  res.json({
    // Processa JSON.
    mensagem: "API Pixel Burguer funcionando!", // Define mensagem.
    status: "online", // Define status.
    banco: statusBanco, // Define banco.
    modoDados: "mysql", // Define modoDados.
  }); // Fecha estrutura.
}); // Fecha estrutura.

app.use("/api/financeiro", require("./routes/financeiro")); // Registra middleware.
app.use("/api/pedidos", require("./routes/pedidos")); // Registra middleware.
app.use("/api/cardapio", require("./routes/cardapio")); // Registra middleware.
app.use("/api/produtos", require("./routes/cardapio")); // Registra middleware.

app.use("/", require("./routes/auth")); // Registra middleware.
app.use("/", require("./routes/paginas")); // Registra middleware.

app.use((req, res) => {
  // Registra middleware.
  res.status(404).json({
    // Processa JSON.
    erro: "Rota não encontrada", // Define erro.
  }); // Fecha estrutura.
}); // Fecha estrutura.

app.use((erro, req, res, next) => {
  // Tratamento de erros.
  console.error("Erro não tratado:", erro.code || erro.name); // Registra diagnóstico.
  if (res.headersSent) return next(erro); // Verifica condição.

  res.status(erro.status || 500).json({
    // Processa JSON.
    erro: erro.status === 400 ? "Requisição inválida" : "Erro interno", // Define erro.
  }); // Fecha estrutura.
}); // Fecha estrutura.

if (require.main === module) {
  // Inicialização do servidor.
  app.listen(porta, async () => {
    // Inicia servidor.
    console.log(`Pixel Burguer online em http://localhost:${porta}`); // Registra diagnóstico.

    try {
      // Tenta operação.
      await conexao.query("SELECT 1"); // Consulta banco.
      console.log("Conectado ao banco Pixel Burguer!"); // Registra diagnóstico.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao conectar ao MySQL:", erro.code || erro.name); // Registra diagnóstico.
    } // Fecha estrutura.
  }); // Fecha estrutura.
} // Fecha estrutura.

module.exports = app; // Exportação da aplicação.
