
"use strict";

const express = require("express");
const mysql = require("mysql2");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "Pixel123",
    database: "pixel_burguer"
});

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Arquivos CSS, JS e imagens
app.use("/assets", express.static(path.join(__dirname, "assets")));

// Páginas HTML
app.use(express.static(path.join(__dirname, "views")));

// Página inicial
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "views", "index.html")
    );
});

// Status da API
app.get("/api/status", (req, res) => {
    res.json({
        mensagem: "API Pixel Burguer funcionando!",
        status: "online"
    });
});

// Cardápio
app.get("/api/cardapio", (req, res) => {
    const sql = `
        SELECT *
        FROM categorias
        LEFT JOIN itens_cardapio
        ON categorias.id = itens_cardapio.id_categoria
    `;

    conexao.query(sql, (erro, resultado) => {
        if (erro) {
            console.error("Erro ao consultar cardápio:", erro.message);
            return res.status(500).json({
                erro: "Não foi possível carregar o cardápio."
            });
        }

        res.json(resultado);
    });
});

// Conexão e inicialização
conexao.connect((erro) => {
    if (erro) {
        console.error("Erro ao conectar ao MySQL:", erro.message);
    } else {
        console.log("Conectado ao banco Pixel Burguer!");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});