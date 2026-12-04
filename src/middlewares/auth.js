"use strict"; // Ativa modo estrito.
function exigirLogin(req, res, next) { // Define função exigirLogin.
  // Redireciona página solicitada.
  if (req.usuario) return next(); // Verifica condição de execução.
  return res.redirect("/login"); // Envia resposta ao cliente.
} // Encerra estrutura de código.
function exigirAdmin(req, res, next) { // Define função exigirAdmin.
  // Redireciona página solicitada.
  if (req.usuario?.tipo === "admin") return next(); // Verifica condição de execução.
  return res.redirect("/login?erro=admin"); // Envia resposta ao cliente.
} // Encerra estrutura de código.
function exigirLoginApi(req, res, next) { // Define função exigirLoginApi.
  // Converte dados JSON.
  if (req.usuario) return next(); // Verifica condição de execução.
  return res.status(401).json({ erro: "Faça login para continuar" }); // Envia resposta ao cliente.
} // Encerra estrutura de código.
function exigirAdminApi(req, res, next) { // Define função exigirAdminApi.
  // Converte dados JSON.
  if (req.usuario?.tipo === "admin") return next(); // Verifica condição de execução.
  return res.status(403).json({ erro: "Acesso restrito ao administrador" }); // Envia resposta ao cliente.
} // Encerra estrutura de código.
module.exports = { exigirLogin, exigirAdmin, exigirLoginApi, exigirAdminApi }; // Exporta funcionalidades disponíveis.
