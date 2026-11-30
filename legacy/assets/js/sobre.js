document.addEventListener("DOMContentLoaded", () => {
  // Registra evento.
  const botaoCardapio = document.querySelector(
    // Seleciona elemento.
    ".sobre-cta-card a[href='cardapio.html']", // Define texto.
  ); // Fecha estrutura.

  const cardsDiferenciais = document.querySelectorAll(".pillar-card"); // Seleciona elemento.
  const cardsSobre = document.querySelectorAll(".sobre-card"); // Seleciona elemento.

  cardsDiferenciais.forEach((card) => {
    // Define callback.
    card.style.cursor = "pointer"; // Atualiza valor.
    card.setAttribute("tabindex", "0"); // Continua instrução.
    card.setAttribute("role", "button"); // Continua instrução.
    card.setAttribute("aria-pressed", "false"); // Continua instrução.

    function alternarDestaque() {
      // Define alternarDestaque.
      const selecionado = card.classList.toggle("diferencial-selecionado"); // Altera classes.

      card.setAttribute("aria-pressed", String(selecionado)); // Continua instrução.
    } // Fecha estrutura.

    card.addEventListener("click", alternarDestaque); // Registra evento.

    card.addEventListener("keydown", (evento) => {
      // Registra evento.
      if (evento.key === "Enter" || evento.key === " ") {
        // Verifica condição.
        evento.preventDefault(); // Impede ação padrão.
        alternarDestaque(); // Continua instrução.
      } // Fecha estrutura.
    }); // Fecha estrutura.
  }); // Fecha estrutura.

  cardsSobre.forEach((card) => {
    // Define callback.
    const paragrafos = card.querySelectorAll("p"); // Seleciona elemento.

    if (paragrafos.length < 2) {
      // Verifica condição.
      return; // Retorna resultado.
    } // Fecha estrutura.

    const segundoParagrafo = paragrafos[1]; // Define segundoParagrafo.

    segundoParagrafo.hidden = true; // Controla visibilidade.

    const botao = document.createElement("button"); // Cria elemento.

    botao.type = "button"; // Atualiza valor.
    botao.textContent = "Ler mais"; // Atualiza texto.
    botao.className = "btn btn-primary"; // Atualiza valor.
    botao.style.marginTop = "10px"; // Atualiza valor.
    botao.setAttribute("aria-expanded", "false"); // Continua instrução.

    segundoParagrafo.insertAdjacentElement("afterend", botao); // Continua instrução.

    botao.addEventListener("click", () => {
      // Registra evento.
      const expandido = !segundoParagrafo.hidden; // Define expandido.

      segundoParagrafo.hidden = expandido; // Controla visibilidade.
      botao.textContent = expandido ? "Ler mais" : "Ler menos"; // Atualiza texto.
      botao.setAttribute("aria-expanded", String(!expandido)); // Continua instrução.
    }); // Fecha estrutura.
  }); // Fecha estrutura.

  if (botaoCardapio) {
    // Verifica condição.
    botaoCardapio.addEventListener("click", () => {
      // Registra evento.
      console.log("O usuário escolheu acessar o cardápio."); // Registra diagnóstico.
    }); // Fecha estrutura.
  } // Fecha estrutura.

  console.log("Página Sobre carregada com sucesso."); // Registra diagnóstico.
}); // Fecha estrutura.
