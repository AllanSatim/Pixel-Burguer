// Ativa modo estrito.
"use strict";
// Registra evento interativo.
document.addEventListener("DOMContentLoaded", async () => {
  // Seleciona elementos HTML.
  const linhas = [...document.querySelectorAll(".stock-product-row")];
  // Declara variável local.
  const normalizar = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  // Declara variável local.
  let catalogo = [];
  // Inicia execução protegida.
  try {
    const r = await fetch("/api/cardapio");
    if (!r.ok) throw new Error("Falha na API");
    catalogo = await r.json();
  } catch (e) {
    // Trata falha encontrada.
    console.error(e);
    alert("Não foi possível carregar a disponibilidade dos produtos.");
    return;
  }
  // Percorre valores repetidos.
  for (const linha of linhas) {
    // Seleciona elemento HTML.
    const nome = linha
      .querySelector(".stock-product-name")
      ?.textContent?.trim();
    // Localiza elemento desejado.
    const p = catalogo.find((x) => normalizar(x.nome) === normalizar(nome));
    // Verifica condição lógica.
    if (!p) {
      linha.hidden = true;
      continue;
    }
    // Executa instrução definida.
    linha.dataset.id = p.id;
    // Define função executável.
    function pintar() {
      // Seleciona elementos HTML.
      const acoes = linha.querySelectorAll("button.stock-action");
      // Atualiza classes visuais.
      acoes.forEach((b, i) => {
        const ativo = i === 0 ? Boolean(p.disponivel) : !Boolean(p.disponivel);
        b.classList.toggle("is-selected", ativo);
        b.setAttribute("aria-pressed", String(ativo));
      });
      // Seleciona elemento HTML.
      const est = linha.querySelector(".stock-current-status");
      if (est) est.textContent = p.disponivel ? "Disponível" : "Esgotado";
      // Encerra bloco atual.
    }
    // Executa instrução definida.
    pintar();
    // Seleciona elementos HTML.
    const btns = linha.querySelectorAll("button.stock-action");
    // Registra evento interativo.
    btns.forEach((botao, i) =>
      botao.addEventListener("click", async () => {
        // Declara variável local.
        const anterior = p.disponivel;
        p.disponivel = i === 0;
        // Inicia execução protegida.
        try {
          // Envia requisição HTTP.
          const resposta = await fetch(`/api/cardapio/${p.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              nome: p.nome,
              preco: Number(p.preco),
              disponivel: p.disponivel,
            }),
          });
          // Verifica condição lógica.
          if (!resposta.ok)
            throw new Error((await resposta.json()).erro || "Falha na API");
          pintar();
          // Trata falha encontrada.
        } catch (e) {
          p.disponivel = anterior;
          alert("Falha ao alterar disponibilidade: " + e.message);
          pintar();
        }
        // Finaliza estrutura atual.
      }),
    );
    // Encerra bloco atual.
  }
  // Finaliza estrutura atual.
});
