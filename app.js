"use strict";

require("dotenv").config();

const express = require("express");
const path = require("node:path");
const mysql = require("mysql2/promise");

const { sessao } = require("./middlewares/sessao");

const app = express();
const porta = Number(process.env.PORT) || 3000;

// Conexão com o banco de dados MySQL
const conexao = mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "pixel_burguer",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Disponibiliza o banco para as rotas do sistema
app.locals.db = conexao;

// Configurações de segurança
app.disable("x-powered-by");

// Middlewares
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));

// Arquivos estáticos dos colegas
app.use("/css", express.static(path.join(__dirname, "public", "css")));
app.use("/js", express.static(path.join(__dirname, "public", "js")));
app.use("/images", express.static(path.join(__dirname, "public", "images")));

// Seus arquivos de recursos
app.use("/assets", express.static(path.join(__dirname, "assets")));

// Mantém compatibilidade com as páginas HTML existentes
app.use(express.static(path.join(__dirname, "views")));

// Sessões
app.use(sessao);

// Verificação de origem das requisições
app.use((req, res, next) => {
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
        return next();
    }

    const origem = req.get("origin");

    if (!origem) return next();

    const destino = `${req.protocol}://${req.get("host")}`;

    if (origem !== destino) {
        return res.status(403).json({
            erro: "Origem não autorizada"
        });
    }

    next();
});

// Status da API
app.get("/api/status", async (req, res) => {
    let statusBanco = "offline";

    try {
        await conexao.query("SELECT 1");
        statusBanco = "online";
    } catch (erro) {
        console.error("Erro no MySQL:", erro.message);
    }

    // Mesma regra usada pelo models/Produto.js: só "mysql" vem do .env;
    // qualquer outro valor (ou ausência) usa o modelo de memória.
    const modoDados = process.env.DATA_MODE === "mysql" ? "mysql" : "memoria";

    res.json({
        mensagem: "API Pixel Burguer funcionando!",
        status: "online",
        banco: statusBanco,
        modoDados
    });
});

// Rotas do sistema MVC
app.use("/api/pedidos", require("./routes/pedidos"));
app.use("/api/cardapio", require("./routes/cardapio"));
app.use("/api/contato", require("./routes/contato"));
app.use("/api/produtos", require("./routes/cardapio"));

app.use("/", require("./routes/auth"));
app.use("/", require("./routes/paginas"));

// Rota para páginas não encontradas
app.use((req, res) => {
    res.status(404).json({
        erro: "Rota não encontrada"
    });
});

// Tratamento de erros
app.use((erro, req, res, next) => {
    console.error("Erro não tratado:", erro);

    res.status(erro.status || 500).json({
        erro: erro.status === 400
            ? "Requisição inválida"
            : "Erro interno"
    });
});

// Inicialização do servidor
if (require.main === module) {
    app.listen(porta, async () => {
        console.log(`Pixel Burguer online em http://localhost:${porta}`);

        try {
            await conexao.query("SELECT 1");
            console.log("Conectado ao banco Pixel Burguer!");
        } catch (erro) {
            console.error("Erro ao conectar ao MySQL:", erro.message);
        }
    });
}

// Exportação da aplicação
module.exports = app;
