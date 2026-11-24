// Registra evento interativo.
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona elemento HTML.
  const botaoCardapio = document.querySelector(
    // Define conteúdo textual.
    ".sobre-cta-card a[href='cardapio.html']",
    // Finaliza estrutura atual.
  );

  // Seleciona elementos HTML.
  const cardsDiferenciais = document.querySelectorAll(".pillar-card");
  // Seleciona elementos HTML.
  const cardsSobre = document.querySelectorAll(".sobre-card");

  // Percorre coleção existente.
  cardsDiferenciais.forEach((card) => {
    // Altera estilo visual.
    card.style.cursor = "pointer";
    // Executa instrução definida.
    card.setAttribute("tabindex", "0");
    // Executa instrução definida.
    card.setAttribute("role", "button");
    // Executa instrução definida.
    card.setAttribute("aria-pressed", "false");

    // Define função executável.
    function alternarDestaque() {
      // Atualiza classes visuais.
      const selecionado = card.classList.toggle("diferencial-selecionado");

      // Executa instrução definida.
      card.setAttribute("aria-pressed", String(selecionado));
      // Encerra bloco atual.
    }

    // Registra evento interativo.
    card.addEventListener("click", alternarDestaque);

    // Registra evento interativo.
    card.addEventListener("keydown", (evento) => {
      // Verifica condição lógica.
      if (evento.key === "Enter" || evento.key === " ") {
        // Executa instrução definida.
        evento.preventDefault();
        // Executa instrução definida.
        alternarDestaque();
        // Encerra bloco atual.
      }
      // Finaliza estrutura atual.
    });
    // Finaliza estrutura atual.
  });

  // Percorre coleção existente.
  cardsSobre.forEach((card) => {
    // Seleciona elementos HTML.
    const paragrafos = card.querySelectorAll("p");

    // Verifica condição lógica.
    if (paragrafos.length < 2) {
      // Retorna resultado calculado.
      return;
      // Encerra bloco atual.
    }

    // Declara variável local.
    const segundoParagrafo = paragrafos[1];

    // Controla visibilidade visual.
    segundoParagrafo.hidden = true;

    // Declara variável local.
    const botao = document.createElement("button");

    // Atualiza valor existente.
    botao.type = "button";
    // Atualiza texto exibido.
    botao.textContent = "Ler mais";
    // Atualiza valor existente.
    botao.className = "btn btn-primary";
    // Altera estilo visual.
    botao.style.marginTop = "10px";
    // Executa instrução definida.
    botao.setAttribute("aria-expanded", "false");

    // Executa instrução definida.
    segundoParagrafo.insertAdjacentElement("afterend", botao);

    // Registra evento interativo.
    botao.addEventListener("click", () => {
      // Controla visibilidade visual.
      const expandido = !segundoParagrafo.hidden;

      // Controla visibilidade visual.
      segundoParagrafo.hidden = expandido;
      // Atualiza texto exibido.
      botao.textContent = expandido ? "Ler mais" : "Ler menos";
      // Executa instrução definida.
      botao.setAttribute("aria-expanded", String(!expandido));
      // Finaliza estrutura atual.
    });
    // Finaliza estrutura atual.
  });

  // Verifica condição lógica.
  if (botaoCardapio) {
    // Registra evento interativo.
    botaoCardapio.addEventListener("click", () => {
      // Exibe mensagem diagnóstica.
      console.log("O usuário escolheu acessar o cardápio.");
      // Finaliza estrutura atual.
    });
    // Encerra bloco atual.
  }

  // Exibe mensagem diagnóstica.
  console.log("Página Sobre carregada com sucesso.");
  // Finaliza estrutura atual.
});
