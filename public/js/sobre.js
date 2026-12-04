document.addEventListener("DOMContentLoaded", () => { // Registra manipulador de evento.
  // Registra evento interativo.
  const botaoCardapio = document.querySelector( // Localiza elemento da página.
    // Seleciona elemento HTML.
    ".sobre-cta-card a[href='cardapio.html']", // Define conteúdo textual.
  ); // Finaliza estrutura atual.

  const cardsDiferenciais = document.querySelectorAll(".pillar-card"); // Seleciona elementos HTML.
  const cardsSobre = document.querySelectorAll(".sobre-card"); // Seleciona elementos HTML.

  cardsDiferenciais.forEach((card) => { // Executa ação por elemento.
    // Percorre coleção existente.
    card.style.cursor = "pointer"; // Altera estilo visual.
    card.setAttribute("tabindex", "0"); // Executa instrução definida.
    card.setAttribute("role", "button"); // Executa instrução definida.
    card.setAttribute("aria-pressed", "false"); // Executa instrução definida.

    function alternarDestaque() { // Define função alternarDestaque.
      // Define função executável.
      const selecionado = card.classList.toggle("diferencial-selecionado"); // Atualiza classes visuais.

      card.setAttribute("aria-pressed", String(selecionado)); // Executa instrução definida.
    } // Encerra bloco atual.

    card.addEventListener("click", alternarDestaque); // Registra evento interativo.

    card.addEventListener("keydown", (evento) => { // Registra manipulador de evento.
      // Registra evento interativo.
      if (evento.key === "Enter" || evento.key === " ") { // Verifica condição antes de executar.
        // Verifica condição lógica.
        evento.preventDefault(); // Executa instrução definida.
        alternarDestaque(); // Executa instrução definida.
      } // Encerra bloco atual.
    }); // Finaliza estrutura atual.
  }); // Finaliza estrutura atual.

  cardsSobre.forEach((card) => { // Executa ação por elemento.
    // Percorre coleção existente.
    const paragrafos = card.querySelectorAll("p"); // Seleciona elementos HTML.

    if (paragrafos.length < 2) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      return; // Retorna resultado calculado.
    } // Encerra bloco atual.

    const segundoParagrafo = paragrafos[1]; // Declara variável local.

    segundoParagrafo.hidden = true; // Controla visibilidade visual.

    const botao = document.createElement("button"); // Declara variável local.

    botao.type = "button"; // Atualiza valor existente.
    botao.textContent = "Ler mais"; // Atualiza texto exibido.
    botao.className = "btn btn-primary"; // Atualiza valor existente.
    botao.style.marginTop = "10px"; // Altera estilo visual.
    botao.setAttribute("aria-expanded", "false"); // Executa instrução definida.

    segundoParagrafo.insertAdjacentElement("afterend", botao); // Executa instrução definida.

    botao.addEventListener("click", () => { // Registra manipulador de evento.
      // Registra evento interativo.
      const expandido = !segundoParagrafo.hidden; // Controla visibilidade visual.

      segundoParagrafo.hidden = expandido; // Controla visibilidade visual.
      botao.textContent = expandido ? "Ler mais" : "Ler menos"; // Atualiza texto exibido.
      botao.setAttribute("aria-expanded", String(!expandido)); // Executa instrução definida.
    }); // Finaliza estrutura atual.
  }); // Finaliza estrutura atual.

  if (botaoCardapio) { // Verifica condição antes de executar.
    // Verifica condição lógica.
    botaoCardapio.addEventListener("click", () => { // Registra manipulador de evento.
      // Registra evento interativo.
      console.log("O usuário escolheu acessar o cardápio."); // Exibe mensagem diagnóstica.
    }); // Finaliza estrutura atual.
  } // Encerra bloco atual.

  console.log("Página Sobre carregada com sucesso."); // Exibe mensagem diagnóstica.
}); // Finaliza estrutura atual.
