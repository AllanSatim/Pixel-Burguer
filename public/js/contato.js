document.addEventListener("DOMContentLoaded", () => { // Registra manipulador de evento.
  // Registra evento interativo.
  const formulario = document.querySelector(".contato-form-card form"); // Seleciona elemento HTML.

  if (!formulario) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    console.error("Formulário de contato não encontrado."); // Registra falha técnica.
    return; // Retorna resultado calculado.
  } // Encerra bloco atual.

  const campoNome = document.querySelector("#contact-name"); // Seleciona elemento HTML.
  const campoEmail = document.querySelector("#contact-email"); // Seleciona elemento HTML.
  const campoTelefone = document.querySelector("#contact-phone"); // Seleciona elemento HTML.
  const campoAssunto = document.querySelector("#contact-subject"); // Seleciona elemento HTML.
  const campoMensagem = document.querySelector("#contact-message"); // Seleciona elemento HTML.

  if (campoTelefone) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    campoTelefone.addEventListener("input", () => { // Registra manipulador de evento.
      // Registra evento interativo.
      let telefone = campoTelefone.value.replace(/\D/g, ""); // Consulta valor informado.

      telefone = telefone.substring(0, 11); // Atualiza valor existente.

      if (telefone.length > 10) { // Verifica condição antes de executar.
        // Verifica condição lógica.
        telefone = telefone.replace( // Atribui valor à variável.
          // Atualiza valor existente.
          /^(\d{2})(\d{5})(\d{4})$/, // Executa instrução definida.
          "($1) $2-$3", // Define conteúdo textual.
        ); // Finaliza estrutura atual.
      } else if (telefone.length > 6) { // Executa condição alternativa.
        // Trata alternativa lógica.
        telefone = telefone.replace( // Atribui valor à variável.
          // Atualiza valor existente.
          /^(\d{2})(\d{4})(\d{0,4})$/, // Executa instrução definida.
          "($1) $2-$3", // Define conteúdo textual.
        ); // Finaliza estrutura atual.
      } else if (telefone.length > 2) { // Executa condição alternativa.
        // Trata alternativa lógica.
        telefone = telefone.replace( // Atribui valor à variável.
          // Atualiza valor existente.
          /^(\d{2})(\d{0,5})$/, // Executa instrução definida.
          "($1) $2", // Define conteúdo textual.
        ); // Finaliza estrutura atual.
      } // Encerra bloco atual.

      campoTelefone.value = telefone; // Consulta valor informado.
    }); // Finaliza estrutura atual.
  } // Encerra bloco atual.

  formulario.addEventListener("submit", async (evento) => { // Registra manipulador de evento.
    // Registra evento interativo.
    evento.preventDefault(); // Executa instrução definida.

    const nome = campoNome.value.trim(); // Consulta valor informado.
    const email = campoEmail.value.trim(); // Consulta valor informado.
    const telefone = campoTelefone.value.trim(); // Consulta valor informado.
    const assunto = campoAssunto.value; // Consulta valor informado.
    const mensagem = campoMensagem.value.trim(); // Consulta valor informado.

    if (!nome || !email || !mensagem) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      alert("Preencha todos os campos obrigatórios."); // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.

    if (!campoEmail.checkValidity()) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      alert("Informe um endereço de e-mail válido."); // Executa instrução definida.
      campoEmail.focus(); // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.

    if (telefone) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      const numerosTelefone = telefone.replace(/\D/g, ""); // Declara variável local.

      if (numerosTelefone.length !== 10 && numerosTelefone.length !== 11) { // Verifica condição antes de executar.
        // Verifica condição lógica.
        alert("Informe um telefone válido com DDD."); // Executa instrução definida.
        campoTelefone.focus(); // Executa instrução definida.
        return; // Retorna resultado calculado.
      } // Encerra bloco atual.
    } // Encerra bloco atual.

    const mensagemEnviada = { // Inicializa variável mensagemEnviada.
      // Declara variável local.
      nome: nome, // Define propriedade interna.
      email: email, // Define propriedade interna.
      telefone: telefone, // Define propriedade interna.
      assunto: assunto, // Define propriedade interna.
      mensagem: mensagem, // Define propriedade interna.
      data: new Date().toLocaleString("pt-BR"), // Define propriedade interna.
    }; // Encerra bloco atual.

    try { // Inicia operação protegida.
      // Inicia execução protegida.
      const resposta = await pixelFetch("/api/contato", { // Envia requisição HTTP.
        // Envia requisição HTTP.
        method: "POST", // Define propriedade interna.
        headers: { "Content-Type": "application/json" }, // Define propriedade interna.
        body: JSON.stringify(mensagemEnviada), // Converte dados JSON.
      }); // Finaliza estrutura atual.
      const dados = await resposta.json(); // Converte dados JSON.
      if (!resposta.ok) // Verifica condição antes de executar.
        // Verifica condição lógica.
        throw new Error(dados.erro || "Não foi possível enviar a mensagem."); // Lança erro.
      alert( // Completa instrução do bloco.
        // Executa instrução definida.
        "Mensagem registrada no servidor de demonstração! Não há envio de e-mail configurado.", // Define valor de texto.
      ); // Encerra estrutura de código.
    } catch (erro) { // Trata falha da operação.
      // Trata falha encontrada.
      alert(erro.message); // Executa instrução definida.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.

    formulario.reset(); // Executa instrução definida.
  }); // Finaliza estrutura atual.
}); // Finaliza estrutura atual.
