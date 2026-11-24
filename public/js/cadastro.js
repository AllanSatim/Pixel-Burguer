// Ativa modo estrito.
"use strict";
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona elemento HTML.
  const form = document.querySelector("form.auth-form");
  // Verifica condição lógica.
  if (!form) return;
  // Registra evento interativo.
  form.addEventListener("submit", (e) => {
    // Seleciona elemento HTML.
    const senha = form.querySelector("[name=password]")?.value || "";
    // Seleciona elemento HTML.
    const confirmar =
      form.querySelector("[name=confirm_password]")?.value || "";
    // Verifica condição lógica.
    if (senha.length < 8 || senha !== confirmar) {
      e.preventDefault();
      alert("Use uma senha de 8 ou mais caracteres e confirme corretamente.");
    }
    // Finaliza estrutura atual.
  });
  // Finaliza estrutura atual.
});
