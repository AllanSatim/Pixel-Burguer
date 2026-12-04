'use strict'; // Ativa modo estrito.
require('dotenv').config(); // Carrega variáveis de ambiente.
const { Sequelize } = require('sequelize'); // Importa módulo sequelize.
// Uma única conexão para todos os models; nunca sincroniza/apaga o schema automaticamente.
module.exports = new Sequelize(process.env.DB_NAME || 'pixel_burguer', process.env.DB_USER || 'root', process.env.DB_PASSWORD || '', { // Exporta funcionalidades do módulo.
  dialect: 'mysql', host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306), // Define propriedade dialect.
  timezone: process.env.DB_TIMEZONE || '-03:00', logging: process.env.DB_LOG_SQL === "1" ?  logging: false, // Registra mensagem no terminal. @@@ logging: console.log,
  // *@@@@* logging: console.log,
  pool: { max: 10, min: 0, idle: 10000 }, // Define propriedade pool.
}); // Encerra estrutura de código.
