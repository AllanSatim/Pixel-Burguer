// Ativa modo estrito.
"use strict";
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", () => {
  // Declara variável local.
  const query = new URLSearchParams(location.search);
  // Verifica condição lógica.
  if (query.get("erro") === "admin") {
    // Seleciona elemento HTML.
    const tab = document.querySelector("#auth-tab-admin");
    if (tab) tab.checked = true;
    // Encerra bloco atual.
  }
  // Finaliza estrutura atual.
});
