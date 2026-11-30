"use strict"; // Ativa modo estrito.

document.addEventListener("DOMContentLoaded", function () {
  // Registra evento.
  const formulario = document.querySelector(".auth-form"); // Seleciona elemento.

  const campoNome = document.getElementById("signup-name"); // Seleciona elemento.
  const campoEmail = document.getElementById("signup-email"); // Seleciona elemento.
  const campoTelefone = document.getElementById("signup-phone"); // Seleciona elemento.
  const campoSenha = document.getElementById("signup-password"); // Seleciona elemento.
  const campoConfirmacao = document.getElementById("signup-confirm-password"); // Seleciona elemento.
  const termos = document.getElementById("terms-agree"); // Seleciona elemento.

  if (!formulario) {
    // Verifica condição.
    console.warn("Formulário de cadastro não encontrado."); // Registra diagnóstico.
    return; // Retorna resultado.
  } // Fecha estrutura.

  formulario.addEventListener("submit", function (event) {
    // Registra evento.
    event.preventDefault(); // Impede ação padrão.

    const nome = campoNome.value.trim(); // Define nome.
    const email = campoEmail.value.trim(); // Define email.
    const telefone = campoTelefone.value.trim(); // Define telefone.
    const senha = campoSenha.value; // Define senha.
    const confirmacao = campoConfirmacao.value; // Define confirmacao.

    if (nome === "") {
      // Verifica condição.
      alert("Digite seu nome completo."); // Continua instrução.
      campoNome.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (email === "") {
      // Verifica condição.
      alert("Digite seu e-mail."); // Continua instrução.
      campoEmail.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (telefone === "") {
      // Verifica condição.
      alert("Digite seu telefone ou WhatsApp."); // Continua instrução.
      campoTelefone.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (senha.length < 6) {
      // Verifica condição.
      alert("A senha precisa ter pelo menos 6 caracteres."); // Continua instrução.
      campoSenha.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (senha !== confirmacao) {
      // Verifica condição.
      alert("As senhas não são iguais."); // Continua instrução.
      campoConfirmacao.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    if (!termos.checked) {
      // Verifica condição.
      alert("Você precisa aceitar os Termos de Uso."); // Continua instrução.
      termos.focus(); // Continua instrução.
      return; // Retorna resultado.
    } // Fecha estrutura.

    console.log("Cadastro validado:", {
      // Registra diagnóstico.
      nome: nome, // Define nome.
      email: email, // Define email.
      telefone: telefone, // Define telefone.
    }); // Fecha estrutura.

    alert(
      // Continua instrução.
      "Cadastro validado com sucesso! " + // Define texto.
        "A criação de uma conta real ainda precisa ser implementada.", // Define texto.
    ); // Fecha estrutura.

    formulario.reset(); // Continua instrução.
  }); // Fecha estrutura.

  console.log("JavaScript do cadastro carregado!"); // Registra diagnóstico.
}); // Fecha estrutura.
