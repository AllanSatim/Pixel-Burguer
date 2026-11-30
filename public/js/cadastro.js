"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", () => {
  // Registra evento interativo.
  const form = document.querySelector("form.auth-form"); // Seleciona elemento HTML.
  if (!form) return; // Verifica condição lógica.
  form.addEventListener("submit", (e) => {
    // Registra evento interativo.
    const senha = form.querySelector("[name=password]")?.value || ""; // Seleciona elemento HTML.
    const confirmar = // Seleciona elemento HTML.
      form.querySelector("[name=confirm_password]")?.value || ""; // Seleciona elemento.
    if (
      senha.length < 8 ||
      new TextEncoder().encode(senha).length > 72 ||
      senha !== confirmar
    ) {
      // Verifica condição lógica.
      e.preventDefault(); // Impede ação padrão.
      alert(
        "Use uma senha de 8 ou mais caracteres, até 72 bytes, e confirme corretamente.",
      ); // Continua instrução.
    } // Fecha estrutura.
  }); // Finaliza estrutura atual.
}); // Finaliza estrutura atual.
