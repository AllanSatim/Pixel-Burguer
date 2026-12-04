"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", () => { // Registra manipulador de evento.
  // Registra evento interativo.
  const form = document.querySelector("form.auth-form"); // Seleciona elemento HTML.
  if (!form) return; // Verifica condição lógica.
  form.addEventListener("submit", (e) => { // Registra manipulador de evento.
    // Registra evento interativo.
    const senha = form.querySelector("[name=password]")?.value || ""; // Seleciona elemento HTML.
    const confirmar = // Seleciona elemento HTML.
      form.querySelector("[name=confirm_password]")?.value || ""; // Seleciona elemento da página.
    if ( // Verifica condição antes de executar.
      senha.length < 8 || // Continua avaliação da expressão.
      new TextEncoder().encode(senha).length > 72 || // Continua avaliação da expressão.
      senha !== confirmar // Atribui valor à variável.
    ) { // Completa instrução do bloco.
      // Verifica condição lógica.
      e.preventDefault(); // Impede ação padrão.
      alert( // Completa instrução do bloco.
        "Use uma senha de 8 ou mais caracteres, até 72 bytes, e confirme corretamente.", // Define valor textual.
      ); // Continua instrução em execução.
    } // Encerra estrutura de código.
  }); // Finaliza estrutura atual.
}); // Finaliza estrutura atual.
