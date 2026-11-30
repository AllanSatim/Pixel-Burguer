"use strict"; // Ativa modo estrito.
function exigirLogin(req, res, next) {
  // Redireciona página solicitada.
  if (req.usuario) return next(); // Verifica condição.
  return res.redirect("/login"); // Envia resposta.
} // Fecha estrutura.
function exigirAdmin(req, res, next) {
  // Redireciona página solicitada.
  if (req.usuario?.tipo === "admin") return next(); // Verifica condição.
  return res.redirect("/login?erro=admin"); // Envia resposta.
} // Fecha estrutura.
function exigirLoginApi(req, res, next) {
  // Converte dados JSON.
  if (req.usuario) return next(); // Verifica condição.
  return res.status(401).json({ erro: "Faça login para continuar" }); // Envia resposta.
} // Fecha estrutura.
function exigirAdminApi(req, res, next) {
  // Converte dados JSON.
  if (req.usuario?.tipo === "admin") return next(); // Verifica condição.
  return res.status(403).json({ erro: "Acesso restrito ao administrador" }); // Envia resposta.
} // Fecha estrutura.
module.exports = { exigirLogin, exigirAdmin, exigirLoginApi, exigirAdminApi }; // Exporta funcionalidades disponíveis.
