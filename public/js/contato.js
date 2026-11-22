// Registra evento interativo.
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona elemento HTML.
  const formulario = document.querySelector(".contato-form-card form");

  // Verifica condição lógica.
  if (!formulario) {
    // Registra falha técnica.
    console.error("Formulário de contato não encontrado.");
    // Retorna resultado calculado.
    return;
    // Encerra bloco atual.
  }

  // Seleciona elemento HTML.
  const campoNome = document.querySelector("#contact-name");
  // Seleciona elemento HTML.
  const campoEmail = document.querySelector("#contact-email");
  // Seleciona elemento HTML.
  const campoTelefone = document.querySelector("#contact-phone");
  // Seleciona elemento HTML.
  const campoAssunto = document.querySelector("#contact-subject");
  // Seleciona elemento HTML.
  const campoMensagem = document.querySelector("#contact-message");

  // Verifica condição lógica.
  if (campoTelefone) {
    // Registra evento interativo.
    campoTelefone.addEventListener("input", () => {
      // Consulta valor informado.
      let telefone = campoTelefone.value.replace(/\D/g, "");

      // Atualiza valor existente.
      telefone = telefone.substring(0, 11);

      // Verifica condição lógica.
      if (telefone.length > 10) {
        // Atualiza valor existente.
        telefone = telefone.replace(
          // Executa instrução definida.
          /^(\d{2})(\d{5})(\d{4})$/,
          // Define conteúdo textual.
          "($1) $2-$3",
          // Finaliza estrutura atual.
        );
        // Trata alternativa lógica.
      } else if (telefone.length > 6) {
        // Atualiza valor existente.
        telefone = telefone.replace(
          // Executa instrução definida.
          /^(\d{2})(\d{4})(\d{0,4})$/,
          // Define conteúdo textual.
          "($1) $2-$3",
          // Finaliza estrutura atual.
        );
        // Trata alternativa lógica.
      } else if (telefone.length > 2) {
        // Atualiza valor existente.
        telefone = telefone.replace(
          // Executa instrução definida.
          /^(\d{2})(\d{0,5})$/,
          // Define conteúdo textual.
          "($1) $2",
          // Finaliza estrutura atual.
        );
        // Encerra bloco atual.
      }

      // Consulta valor informado.
      campoTelefone.value = telefone;
      // Finaliza estrutura atual.
    });
    // Encerra bloco atual.
  }

  // Registra evento interativo.
  formulario.addEventListener("submit", async (evento) => {
    // Executa instrução definida.
    evento.preventDefault();

    // Consulta valor informado.
    const nome = campoNome.value.trim();
    // Consulta valor informado.
    const email = campoEmail.value.trim();
    // Consulta valor informado.
    const telefone = campoTelefone.value.trim();
    // Consulta valor informado.
    const assunto = campoAssunto.value;
    // Consulta valor informado.
    const mensagem = campoMensagem.value.trim();

    // Verifica condição lógica.
    if (!nome || !email || !mensagem) {
      // Executa instrução definida.
      alert("Preencha todos os campos obrigatórios.");
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }

    // Verifica condição lógica.
    if (!campoEmail.checkValidity()) {
      // Executa instrução definida.
      alert("Informe um endereço de e-mail válido.");
      // Executa instrução definida.
      campoEmail.focus();
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }

    // Verifica condição lógica.
    if (telefone) {
      // Declara variável local.
      const numerosTelefone = telefone.replace(/\D/g, "");

      // Verifica condição lógica.
      if (numerosTelefone.length !== 10 && numerosTelefone.length !== 11) {
        // Executa instrução definida.
        alert("Informe um telefone válido com DDD.");
        // Executa instrução definida.
        campoTelefone.focus();
        // Retorna resultado calculado.
        return;
        // Encerra bloco atual.
      }
      // Encerra bloco atual.
    }

    // Declara variável local.
    const mensagemEnviada = {
      // Define propriedade interna.
      nome: nome,
      // Define propriedade interna.
      email: email,
      // Define propriedade interna.
      telefone: telefone,
      // Define propriedade interna.
      assunto: assunto,
      // Define propriedade interna.
      mensagem: mensagem,
      // Define propriedade interna.
      data: new Date().toLocaleString("pt-BR"),
      // Encerra bloco atual.
    };

    // Inicia execução protegida.
    try {
      // Envia requisição HTTP.
      const resposta = await fetch("/api/contato", {
        // Define propriedade interna.
        method: "POST",
        // Define propriedade interna.
        headers: { "Content-Type": "application/json" },
        // Converte dados JSON.
        body: JSON.stringify(mensagemEnviada),
        // Finaliza estrutura atual.
      });
      // Converte dados JSON.
      const dados = await resposta.json();
      // Verifica condição lógica.
      if (!resposta.ok)
        throw new Error(dados.erro || "Não foi possível enviar a mensagem.");
      // Executa instrução definida.
      alert(
        "Mensagem registrada no servidor de demonstração! Não há envio de e-mail configurado.",
      );
      // Trata falha encontrada.
    } catch (erro) {
      // Executa instrução definida.
      alert(erro.message);
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }

    // Executa instrução definida.
    formulario.reset();
    // Finaliza estrutura atual.
  });
  // Finaliza estrutura atual.
});
