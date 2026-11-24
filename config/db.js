// Ativa modo estrito.
"use strict";

// Importa dependência necessária.
require("dotenv").config();

// Importa módulo necessário.
const mysql = require("mysql2/promise");

// Configura conexão dados.
const pool = mysql.createPool({
  // Define propriedade interna.
  host: process.env.DB_HOST || "localhost",

  // Define propriedade interna.
  port: Number(process.env.DB_PORT || 3306),

  // Define propriedade interna.
  user: process.env.DB_USER,

  // Define propriedade interna.
  password: process.env.DB_PASSWORD,

  // Define propriedade interna.
  database: process.env.DB_NAME,

  // Define propriedade interna.
  waitForConnections: true,

  // Define propriedade interna.
  connectionLimit: 10,
  // Finaliza estrutura atual.
});

// Exporta funcionalidades disponíveis.
module.exports = pool;
