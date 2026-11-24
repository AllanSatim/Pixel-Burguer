// Ativa modo estrito.
"use strict";
// Redireciona página solicitada.
function exigirLogin(req, res, next) {
  if (req.usuario) return next();
  return res.redirect("/login");
}
// Redireciona página solicitada.
function exigirAdmin(req, res, next) {
  if (req.usuario?.tipo === "admin") return next();
  return res.redirect("/login?erro=admin");
}
// Converte dados JSON.
function exigirLoginApi(req, res, next) {
  if (req.usuario) return next();
  return res.status(401).json({ erro: "Faça login para continuar" });
}
// Converte dados JSON.
function exigirAdminApi(req, res, next) {
  if (req.usuario?.tipo === "admin") return next();
  return res.status(403).json({ erro: "Acesso restrito ao administrador" });
}
// Exporta funcionalidades disponíveis.
module.exports = { exigirLogin, exigirAdmin, exigirLoginApi, exigirAdminApi };
