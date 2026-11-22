// Ativa modo estrito.
"use strict";
// Importa dependência necessária.
require("dotenv").config();
// Importa módulo necessário.
const express = require("express");
// Importa módulo necessário.
const path = require("node:path");
// Importa módulo necessário.
const { sessao } = require("./middlewares/sessao");
// Configura aplicação Express.
const app = express();
// Define porta servidor.
const porta = Number(process.env.PORT) || 3000;
// Desabilita cabeçalho informativo.
app.disable("x-powered-by");
// Registra middleware HTTP.
app.use(express.json({ limit: "100kb" }));
// Registra middleware HTTP.
app.use(express.urlencoded({ extended: false, limit: "100kb" }));
// Registra middleware HTTP.
app.use("/css", express.static(path.join(__dirname, "public", "css")));
// Registra middleware HTTP.
app.use("/js", express.static(path.join(__dirname, "public", "js")));
// Registra middleware HTTP.
app.use("/images", express.static(path.join(__dirname, "public", "images")));
// Registra middleware HTTP.
app.use(sessao);
// Registra middleware HTTP.
app.use((req, res, next) => {
  // Verifica condição lógica.
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  // Declara variável local.
  const origem = req.get("origin");
  // Verifica condição lógica.
  if (!origem) return next();
  // Declara variável local.
  const destino = `${req.protocol}://${req.get("host")}`;
  // Verifica condição lógica.
  if (origem !== destino)
    return res.status(403).json({ erro: "Origem não autorizada" });
  // Encaminha próxima etapa.
  next();
  // Finaliza estrutura atual.
});
// Registra rota GET.
app.get("/api/status", (req, res) =>
  res.json({
    mensagem: "API Pixel-Burguer funcionando!",
    status: "online",
    modoDados: process.env.DATA_MODE === "mysql" ? "mysql" : "memoria",
  }),
);
// Registra middleware HTTP.
app.use("/api/pedidos", require("./routes/pedidos"));
// Registra middleware HTTP.
app.use("/api/cardapio", require("./routes/cardapio"));
// Registra middleware HTTP.
app.use("/api/contato", require("./routes/contato"));
// Registra middleware HTTP.
app.use("/api/produtos", require("./routes/cardapio"));
// Registra middleware HTTP.
app.use("/", require("./routes/auth"));
// Registra middleware HTTP.
app.use("/", require("./routes/paginas"));
// Registra middleware HTTP.
app.use((req, res) => res.status(404).json({ erro: "Rota não encontrada" }));
// Registra middleware HTTP.
app.use((erro, req, res, next) => {
  // Registra falha técnica.
  console.error("Erro não tratado:", erro);
  // Converte dados JSON.
  res
    .status(erro.status || 500)
    .json({
      erro: erro.status === 400 ? "Requisição inválida" : "Erro interno",
    });
  // Finaliza estrutura atual.
});
// Verifica condição lógica.
if (require.main === module) {
  app.listen(porta, () =>
    console.log(
      `Pixel Burguer MVC online em http://localhost:${porta} (${process.env.DATA_MODE === "mysql" ? "mysql" : "memoria"})`,
    ),
  );
}
// Exporta funcionalidades disponíveis.
module.exports = app;
