document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.
  const formulario = document.querySelector(".auth-form"); // Seleciona elemento.
  const campoEmail = document.getElementById("recovery-email"); // Seleciona elemento.
  const areaFeedback = document.getElementById("recovery-feedback"); // Seleciona elemento.

  if (!formulario || !campoEmail || !areaFeedback) {
    // Verifica condição.
    console.error("Elementos da recuperação de senha não encontrados."); // Registra diagnóstico.
    return; // Retorna resultado.
  } // Fecha estrutura.

  function mostrarMensagem(mensagem, tipo) {
    // Define mostrarMensagem.
    const icone = // Define icone.
      tipo === "success" ? "fa-circle-check" : "fa-circle-exclamation"; // Atualiza valor.

    areaFeedback.innerHTML = `
            <div class="alert-box alert-${tipo}" role="status">
                <i class="fa-solid ${icone}" aria-hidden="true"></i>
                <span>${mensagem}</span>
            </div>
        `; // Atualiza marcação.
  } // Fecha estrutura.

  areaFeedback.innerHTML = ""; // Atualiza marcação.

  formulario.addEventListener("submit", (evento) => {
    // Processa o formulário.
    evento.preventDefault(); // Impede ação padrão.

    const email = campoEmail.value.trim(); // Define email.

    if (!email) {
      // Verifica condição.
      mostrarMensagem("Informe seu e-mail cadastrado.", "error"); // Continua instrução.
      campoEmail.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (!campoEmail.validity.valid) {
      // Verifica condição.
      mostrarMensagem("Digite um endereço de e-mail válido.", "error"); // Continua instrução.
      campoEmail.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    mostrarMensagem(
      // Continua instrução.
      "Solicitação recebida! Em um sistema real, as instruções seriam enviadas ao e-mail informado.", // Define texto.
      "success", // Define texto.
    ); // Fecha estrutura.

    formulario.reset(); // Continua instrução.
  }); // Fecha estrutura.
}); // Fecha estrutura.
