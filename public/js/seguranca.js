"use strict"; // Ativa modo estrito.
window.pixelFetch = (url, op = {}) => { // Define função de retorno.
  // Atualiza valor da variável.
  const destino = new URL(url, location.href); // Define valor de destino.
  const metodo = String(op.method || "GET").toUpperCase(); // Define valor de metodo.
  if ( // Verifica condição antes de executar.
    destino.origin === location.origin && // Continua avaliação da expressão.
    !["GET", "HEAD", "OPTIONS"].includes(metodo) // Completa instrução do bloco.
  ) { // Completa instrução do bloco.
    // Verifica condição de execução.
    const headers = new Headers(op.headers || {}); // Define valor de headers.
    headers.set( // Completa instrução do bloco.
      "X-CSRF-Token", // Define valor textual.
      document.querySelector('meta[name="csrf-token"]')?.content || "", // Localiza elemento da página.
    ); // Seleciona elemento da página.
    return fetch(url, { ...op, headers }); // Retorna resultado da operação.
  } // Encerra estrutura de código.
  return fetch(url, op); // Retorna resultado da operação.
}; // Encerra estrutura de código.

window.addEventListener("pageshow", (evento) => { // Registra manipulador de evento.
  if (evento.persisted) location.reload(); // Verifica condição antes de executar.
}); // Registra evento da interface.
