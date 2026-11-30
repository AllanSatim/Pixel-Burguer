"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => {
  // Registra evento interativo.
  const linhas = [...document.querySelectorAll(".stock-product-row")]; // Seleciona elementos HTML.
  const normalizar = (
    s, // Declara variável local.
  ) =>
    String(s || "") // Combina condições.
      .normalize("NFD") // Encadeia normalize.
      .replace(/[\u0300-\u036f]/g, "") // Encadeia replace.
      .toLowerCase() // Encadeia toLowerCase.
      .trim(); // Encadeia trim.
  let catalogo = []; // Declara variável local.
  try {
    // Inicia execução protegida.
    const r = await pixelFetch("/api/cardapio"); // Envia requisição.
    if (!r.ok) throw new Error("Falha na API"); // Verifica condição.
    catalogo = await r.json(); // Processa JSON.
  } catch (e) {
    // Trata erro.
    console.error(e); // Trata falha encontrada.
    alert("Não foi possível carregar a disponibilidade dos produtos."); // Continua instrução.
    return; // Retorna resultado.
  } // Fecha estrutura.
  for (const linha of linhas) {
    // Percorre valores repetidos.
    const nome = linha // Seleciona elemento HTML.
      .querySelector(".stock-product-name") // Seleciona elemento.
      ?.textContent?.trim(); // Seleciona valor.
    const p = catalogo.find((x) => normalizar(x.nome) === normalizar(nome)); // Localiza elemento desejado.
    if (!p) {
      // Verifica condição lógica.
      linha.hidden = true; // Controla visibilidade.
      continue; // Pula iteração.
    } // Fecha estrutura.
    linha.dataset.id = p.id; // Executa instrução definida.
    function pintar() {
      // Define função executável.
      const acoes = linha.querySelectorAll("button.stock-action"); // Seleciona elementos HTML.
      acoes.forEach((b, i) => {
        // Atualiza classes visuais.
        const ativo = i === 0 ? Boolean(p.disponivel) : !Boolean(p.disponivel); // Define ativo.
        b.classList.toggle("is-selected", ativo); // Altera classes.
        b.setAttribute("aria-pressed", String(ativo)); // Continua instrução.
      }); // Fecha estrutura.
      const est = linha.querySelector(".stock-current-status"); // Seleciona elemento HTML.
      if (est) est.textContent = p.disponivel ? "Disponível" : "Esgotado"; // Verifica condição.
    } // Encerra bloco atual.
    pintar(); // Executa instrução definida.
    const btns = linha.querySelectorAll("button.stock-action"); // Seleciona elementos HTML.
    btns.forEach(
      (
        botao,
        i, // Registra evento interativo.
      ) =>
        botao.addEventListener("click", async () => {
          // Registra evento.
          const anterior = p.disponivel; // Declara variável local.
          p.disponivel = i === 0; // Atualiza valor.
          try {
            // Inicia execução protegida.
            const resposta = await pixelFetch(`/api/cardapio/${p.id}`, {
              // Envia requisição HTTP.
              method: "PUT", // Define method.
              headers: { "Content-Type": "application/json" }, // Define headers.
              body: JSON.stringify({
                // Serializa JSON.
                nome: p.nome, // Define nome.
                preco: Number(p.preco), // Define preco.
                disponivel: p.disponivel, // Define disponivel.
              }), // Fecha estrutura.
            }); // Fecha estrutura.
            if (!resposta.ok)
              // Verifica condição lógica.
              throw new Error((await resposta.json()).erro || "Falha na API"); // Lança erro.
            pintar(); // Continua instrução.
          } catch (e) {
            // Trata falha encontrada.
            p.disponivel = anterior; // Atualiza valor.
            alert("Falha ao alterar disponibilidade: " + e.message); // Continua instrução.
            pintar(); // Continua instrução.
          } // Fecha estrutura.
        }), // Finaliza estrutura atual.
    ); // Fecha estrutura.
  } // Encerra bloco atual.
}); // Finaliza estrutura atual.
