"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", () => {
  // Registra evento interativo.
  const query = new URLSearchParams(location.search); // Declara variável local.
  if (query.get("erro") === "admin") {
    // Verifica condição lógica.
    const tab = document.querySelector("#auth-tab-admin"); // Seleciona elemento HTML.
    if (tab) tab.checked = true; // Verifica condição.
  } // Encerra bloco atual.
}); // Finaliza estrutura atual.
