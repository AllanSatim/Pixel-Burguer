"use strict"; // Ativa modo estrito.
window.mostrarAvisoCarrinho = (mensagem) => { // Define função de retorno.
  let container = document.getElementById("cart-notification-container"); // Localiza elemento da página.
  if (!container) { // Verifica condição antes de executar.
    container = document.createElement("div"); // Cria elemento na página.
    container.id = "cart-notification-container"; // Atribui valor à variável.
    container.className = "cart-notification-container"; // Atribui valor à variável.
    container.setAttribute("aria-live", "polite"); // Define atributo do elemento.
    document.body.appendChild(container); // Insere elemento na página.
  } // Encerra estrutura de código.

  const aviso = document.createElement("div"); // Cria elemento na página.
  aviso.className = "cart-added-notice"; // Atribui valor à variável.
  aviso.setAttribute("role", "status"); // Define atributo do elemento.
  aviso.textContent = mensagem; // Atualiza texto exibido.
  container.appendChild(aviso); // Insere elemento na página.

  setTimeout(() => { // Define função de retorno.
    aviso.classList.add("is-leaving"); // Atualiza classes do elemento.
    setTimeout(() => { // Define função de retorno.
      aviso.remove(); // Completa instrução do bloco.
      if (!container.children.length) container.remove(); // Verifica condição antes de executar.
    }, 180); // Completa instrução do bloco.
  }, 2000); // Completa instrução do bloco.
}; // Encerra estrutura de código.

document.addEventListener("submit", async (evento) => { // Registra manipulador de evento.
  const formulario = evento.target.closest("#customer-logout-form"); // Inicializa variável formulario.
  if (!formulario) return; // Verifica condição antes de executar.
  evento.preventDefault(); // Impede ação padrão do navegador.
  const botao = formulario.querySelector("button[type=submit]"); // Localiza elemento da página.
  if (botao) botao.disabled = true; // Controla disponibilidade do botão.
  try { // Inicia operação protegida.
    const resposta = await pixelFetch(formulario.action, { method: "POST" }); // Envia requisição HTTP.
    if (!resposta.ok) throw new Error("Não foi possível sair da conta. Tente novamente."); // Interrompe operação com erro.
    localStorage.removeItem("pixelBurguer_pedido"); // Acessa armazenamento do navegador.
    window.location.href = "/login"; // Atribui valor à variável.
  } catch (erro) { // Trata falha da operação.
    console.error("Erro ao encerrar a sessão do cliente:", erro); // Registra mensagem no terminal.
    alert(erro.message); // Completa instrução do bloco.
    if (botao) botao.disabled = false; // Controla disponibilidade do botão.
  } // Encerra estrutura de código.
}); // Encerra estrutura de código.

document.addEventListener("click", (evento) => { // Registra manipulador de evento.
  const botao = evento.target.closest("#page-refresh-button"); // Inicializa variável botao.
  if (botao) window.location.reload(); // Verifica condição antes de executar.
}); // Encerra estrutura de código.

document.addEventListener("DOMContentLoaded", async () => { // Registra manipulador de evento.
  // Registra evento interativo.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const resposta = await pixelFetch("/api/auth/me"); // Envia requisição HTTP.
    const { usuario } = await resposta.json(); // Converte dados JSON.
    const nome = document.querySelector("#client-name"); // Seleciona elemento HTML.
    const mesa = document.querySelector("#table-number"); // Seleciona elemento HTML.
    if (usuario?.tipo === "cliente") { // Verifica condição antes de executar.
      // Verifica condição lógica.
      if (nome) { // Verifica condição antes de executar.
        // Verifica condição lógica.
        nome.value = usuario.nome; // Atualiza valor da variável.
        nome.readOnly = true; // Atualiza valor da variável.
      } // Encerra estrutura de código.
      if (mesa) { // Verifica condição antes de executar.
        // Verifica condição lógica.
        mesa.value = usuario.mesa; // Atualiza valor da variável.
        mesa.readOnly = true; // Atualiza valor da variável.
      } // Encerra estrutura de código.
    } // Encerra bloco atual.
  } catch (e) { // Trata falha da operação.
    // Trata falha encontrada.
    console.warn("Sessão indisponível:", e); // Registra diagnóstico no terminal.
  } // Encerra estrutura de código.
  const cartoes = [ // Inicializa variável cartoes.
    // Seleciona elementos HTML.
    ...document.querySelectorAll( // Seleciona elementos da página.
      // Seleciona elemento da página.
      ".product-card[data-product-id], .kids-product[data-product-id]", // Define valor de texto.
    ), // Encerra estrutura de código.
  ]; // Encerra estrutura de código.
  if (!cartoes.length) return; // Verifica condição lógica.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const resposta = await pixelFetch("/api/cardapio"); // Envia requisição HTTP.
    if (!resposta.ok) return; // Verifica condição lógica.
    const catalogo = await resposta.json(); // Converte dados JSON.
    for (const card of cartoes) { // Percorre elementos da coleção.
      // Percorre valores repetidos.
      const produto = catalogo.find( // Inicializa variável produto.
        // Localiza elemento desejado.
        (p) => p.id === Number(card.dataset.productId), // Define função de retorno.
      ); // Encerra estrutura de código.
      if ( // Verifica condição antes de executar.
        !produto || // Continua avaliação da expressão.
        (!produto.disponivel && // Continua avaliação da expressão.
          location.pathname !== "/cardapio" && // Continua avaliação da expressão.
          location.pathname !== "/cardapio.html") // Atribui valor à variável.
      ) { // Completa instrução do bloco.
        // Verifica condição lógica.
        card.hidden = true; // Controla visibilidade visual.
        continue; // Pula para próxima iteração.
      } // Encerra bloco atual.
      card.hidden = false; // Mantém o produto visível.
      const preco = card.querySelector(".product-price"); // Seleciona elemento HTML.
      if (preco) // Verifica condição antes de executar.
        // Verifica condição lógica.
        preco.textContent = Number(produto.preco).toLocaleString("pt-BR", { // Atualiza texto exibido.
          // Atualiza texto do elemento.
          style: "currency", // Define valor de style.
          currency: "BRL", // Define valor de currency.
        }); // Encerra estrutura de código.
    } // Encerra bloco atual.
  } catch (e) { // Trata falha da operação.
    // Trata falha encontrada.
    console.warn("Não foi possível sincronizar o cardápio:", e); // Registra diagnóstico no terminal.
  } // Encerra estrutura de código.
}); // Finaliza estrutura atual.
