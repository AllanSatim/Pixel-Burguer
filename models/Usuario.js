// Ativa modo estrito.
"use strict";
// Exporta funcionalidades disponíveis.
module.exports =
  process.env.DATA_MODE === "mysql"
    ? require("./UsuarioMysql")
    : require("./UsuarioMemoria");
