"use strict"; // Ativa modo estrito.

document.addEventListener("DOMContentLoaded", function () {
  // Registra evento.

  const formularioCliente = document.querySelector(
    // Seleciona elemento.
    "#section-client-login form", // Define texto.
  ); // Fecha estrutura.

  const campoNome = document.getElementById("client-name"); // Seleciona elemento.
  const campoMesa = document.getElementById("client-table"); // Seleciona elemento.

  if (formularioCliente && campoNome && campoMesa) {
    // Verifica condição.
    formularioCliente.addEventListener("submit", function (event) {
      // Registra evento.
      const nome = campoNome.value.trim(); // Define nome.
      const mesa = campoMesa.value.trim(); // Define mesa.

      if (nome === "") {
        // Verifica condição.
        event.preventDefault(); // Impede ação padrão.
        alert("Digite seu nome ou Gamer Tag."); // Continua instrução.
        campoNome.focus(); // Continua instrução.
        return; // Retorna resultado.
      } // Fecha estrutura.

      if (mesa === "") {
        // Verifica condição.
        event.preventDefault(); // Impede ação padrão.
        alert("Digite o número da sua mesa ou balcão."); // Continua instrução.
        campoMesa.focus(); // Continua instrução.
        return; // Retorna resultado.
      } // Fecha estrutura.

      const cliente = {
        // Define cliente.
        nome: nome, // Define nome.
        mesa: mesa, // Define mesa.
        dataEntrada: new Date().toISOString(), // Define dataEntrada.
      }; // Fecha estrutura.

      try {
        // Tenta operação.
        sessionStorage.setItem("pixelBurguer_cliente", JSON.stringify(cliente)); // Serializa JSON.
      } catch (erro) {
        // Trata erro.
        console.error("Erro ao guardar os dados do cliente:", erro); // Registra diagnóstico.
      } // Fecha estrutura.

      campoNome.value = nome; // Atualiza valor.
      campoMesa.value = mesa; // Atualiza valor.

      console.log("Cliente validado:", cliente); // Registra diagnóstico.
    }); // Fecha estrutura.
  } else {
    // Executa alternativa.
    console.warn("Formulário de cliente não encontrado."); // Registra diagnóstico.
  } // Fecha estrutura.

  const formularioAdmin = document.querySelector("#section-admin-login form"); // Seleciona elemento.

  const campoUsuario = document.getElementById("admin-user-input"); // Seleciona elemento.
  const campoSenha = document.getElementById("admin-pass-input"); // Seleciona elemento.

  if (formularioAdmin && campoUsuario && campoSenha) {
    // Verifica condição.
    formularioAdmin.addEventListener("submit", function (event) {
      // Registra evento.
      const usuario = campoUsuario.value.trim(); // Define usuario.
      const senha = campoSenha.value; // Define senha.

      if (usuario === "") {
        // Verifica condição.
        event.preventDefault(); // Impede ação padrão.
        alert("Digite o usuário ou e-mail do administrador."); // Continua instrução.
        campoUsuario.focus(); // Continua instrução.
        return; // Retorna resultado.
      } // Fecha estrutura.

      if (senha.trim() === "") {
        // Verifica condição.
        event.preventDefault(); // Impede ação padrão.
        alert("Digite a senha do administrador."); // Continua instrução.
        campoSenha.focus(); // Continua instrução.
        return; // Retorna resultado.
      } // Fecha estrutura.

      event.preventDefault(); // Impede ação padrão.

      console.log("Campos do administrador preenchidos."); // Registra diagnóstico.

      alert(
        // Continua instrução.
        "Dados preenchidos! Este login ainda não possui " + // Define texto.
          "autenticação real. O acesso é apenas demonstrativo.", // Define texto.
      ); // Fecha estrutura.
    }); // Fecha estrutura.
  } else {
    // Executa alternativa.
    console.warn("Formulário de administrador não encontrado."); // Registra diagnóstico.
  } // Fecha estrutura.
}); // Fecha estrutura.
