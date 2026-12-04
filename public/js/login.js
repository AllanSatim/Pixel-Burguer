"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", () => { // Registra manipulador de evento.
  // Registra evento interativo.
  const query = new URLSearchParams(location.search); // Declara variável local.
  if (query.get("erro") === "admin") { // Verifica condição antes de executar.
    // Verifica condição lógica.
    const tab = document.querySelector("#auth-tab-admin"); // Seleciona elemento HTML.
    if (tab) tab.checked = true; // Verifica condição de execução.
  } // Encerra bloco atual.
  const campoSenha = document.querySelector("#admin-pass-input"); // Localiza elemento da página.
  const botaoVisibilidade = document.querySelector("#admin-pass-toggle"); // Localiza elemento da página.
  if (campoSenha && botaoVisibilidade) { // Verifica condição antes de executar.
    botaoVisibilidade.addEventListener("click", () => { // Registra manipulador de evento.
      const mostrar = campoSenha.type === "password"; // Inicializa variável mostrar.
      campoSenha.type = mostrar ? "text" : "password"; // Atribui valor à variável.
      botaoVisibilidade.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha"); // Define atributo do elemento.
      botaoVisibilidade.setAttribute("aria-pressed", String(mostrar)); // Define atributo do elemento.
      const icone = botaoVisibilidade.querySelector("i"); // Localiza elemento da página.
      if (icone) { // Verifica condição antes de executar.
        icone.classList.toggle("fa-eye", !mostrar); // Atualiza classes do elemento.
        icone.classList.toggle("fa-eye-slash", mostrar); // Atualiza classes do elemento.
      } // Encerra estrutura de código.
    }); // Encerra estrutura de código.
  } // Encerra estrutura de código.
}); // Finaliza estrutura atual.
