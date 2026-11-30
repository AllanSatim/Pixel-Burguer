"use strict"; // Ativa modo estrito.

require("dotenv").config(); // Importa dependência necessária.

const mysql = require("mysql2/promise"); // Importa módulo necessário.

const pool = mysql.createPool({
  // Configura conexão dados.
  host: process.env.DB_HOST || "localhost", // Define propriedade interna.

  port: Number(process.env.DB_PORT || 3306), // Define propriedade interna.

  user: process.env.DB_USER, // Define propriedade interna.

  password: process.env.DB_PASSWORD, // Define propriedade interna.

  database: process.env.DB_NAME, // Define propriedade interna.

  waitForConnections: true, // Define propriedade interna.

  connectionLimit: 10, // Define propriedade interna.
}); // Finaliza estrutura atual.

module.exports = pool; // Exporta funcionalidades disponíveis.
