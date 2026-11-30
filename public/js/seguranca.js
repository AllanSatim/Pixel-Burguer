"use strict"; // Ativa modo estrito.
window.pixelFetch = (url, op = {}) => {
  // Atualiza valor.
  const destino = new URL(url, location.href); // Define destino.
  const metodo = String(op.method || "GET").toUpperCase(); // Define metodo.
  if (
    destino.origin === location.origin &&
    !["GET", "HEAD", "OPTIONS"].includes(metodo)
  ) {
    // Verifica condição.
    const headers = new Headers(op.headers || {}); // Define headers.
    headers.set(
      "X-CSRF-Token",
      document.querySelector('meta[name="csrf-token"]')?.content || "",
    ); // Seleciona elemento.
    return fetch(url, { ...op, headers }); // Retorna resultado.
  } // Fecha estrutura.
  return fetch(url, op); // Retorna resultado.
}; // Fecha estrutura.

window.addEventListener("pageshow", (evento) => {
  if (evento.persisted) location.reload();
}); // Registra evento.
