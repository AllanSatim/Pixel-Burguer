document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.

  const formulario = document.querySelector(".contato-form-card form"); // Seleciona elemento.

  if (!formulario) {
    // Verifica condição.
    console.error("Formulário de contato não encontrado."); // Registra diagnóstico.
    return; // Retorna resultado.
  } // Fecha estrutura.

  const campoNome = document.querySelector("#contact-name"); // Seleciona elemento.
  const campoEmail = document.querySelector("#contact-email"); // Seleciona elemento.
  const campoTelefone = document.querySelector("#contact-phone"); // Seleciona elemento.
  const campoAssunto = document.querySelector("#contact-subject"); // Seleciona elemento.
  const campoMensagem = document.querySelector("#contact-message"); // Seleciona elemento.

  if (campoTelefone) {
    // Verifica condição.
    campoTelefone.addEventListener("input", () => {
      // Registra evento.
      let telefone = campoTelefone.value.replace(/\D/g, ""); // Define telefone.

      telefone = telefone.substring(0, 11); // Atualiza valor.

      if (telefone.length > 10) {
        // Verifica condição.
        telefone = telefone.replace(
          // Atualiza valor.
          /^(\d{2})(\d{5})(\d{4})$/, // Continua instrução.
          "($1) $2-$3", // Define texto.
        ); // Fecha estrutura.
      } else if (telefone.length > 6) {
        // Verifica alternativa.
        telefone = telefone.replace(
          // Atualiza valor.
          /^(\d{2})(\d{4})(\d{0,4})$/, // Continua instrução.
          "($1) $2-$3", // Define texto.
        ); // Fecha estrutura.
      } else if (telefone.length > 2) {
        // Verifica alternativa.
        telefone = telefone.replace(
          // Atualiza valor.
          /^(\d{2})(\d{0,5})$/, // Continua instrução.
          "($1) $2", // Define texto.
        ); // Fecha estrutura.
      } // Fecha estrutura.

      campoTelefone.value = telefone; // Atualiza valor.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  formulario.addEventListener("submit", (evento) => {
    // Envio do formulário.
    evento.preventDefault(); // Impede ação padrão.

    const nome = campoNome.value.trim(); // Define nome.
    const email = campoEmail.value.trim(); // Define email.
    const telefone = campoTelefone.value.trim(); // Define telefone.
    const assunto = campoAssunto.value; // Define assunto.
    const mensagem = campoMensagem.value.trim(); // Define mensagem.

    if (!nome || !email || !mensagem) {
      // Verifica condição.
      alert("Preencha todos os campos obrigatórios."); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (!campoEmail.checkValidity()) {
      // Verifica condição.
      alert("Informe um endereço de e-mail válido."); // Continua instrução.
      campoEmail.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (telefone) {
      // Verifica condição.
      const numerosTelefone = telefone.replace(/\D/g, ""); // Define numerosTelefone.

      if (
        // Verifica condição.
        numerosTelefone.length !== 10 && // Combina condições.
        numerosTelefone.length !== 11 // Continua instrução.
      ) {
        // Continua instrução.
        alert("Informe um telefone válido com DDD."); // Continua instrução.
        campoTelefone.focus(); // Continua instrução.
        return; // Retorna resultado.
      } // Fecha estrutura.
    } // Fecha estrutura.

    const mensagemEnviada = {
      // Define mensagemEnviada.
      nome: nome, // Define nome.
      email: email, // Define email.
      telefone: telefone, // Define telefone.
      assunto: assunto, // Define assunto.
      mensagem: mensagem, // Define mensagem.
      data: new Date().toLocaleString("pt-BR"), // Define data.
    }; // Fecha estrutura.

    console.log("Mensagem recebida - Pixel Burguer:"); // Registra diagnóstico.
    console.log(mensagemEnviada); // Registra diagnóstico.

    alert(
      // Continua instrução.
      "Mensagem enviada com sucesso!\n\n" + // Define texto.
        "Obrigado pelo contato, " +
        nome +
        "!\n" + // Define texto.
        "A equipe Pixel Burguer agradece sua mensagem.", // Define texto.
    ); // Fecha estrutura.

    formulario.reset(); // Continua instrução.
  }); // Fecha estrutura.
}); // Fecha estrutura.
