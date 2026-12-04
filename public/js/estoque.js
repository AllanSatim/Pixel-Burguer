"use strict"; // Ativa modo estrito.
document.addEventListener("DOMContentLoaded", async () => { // Registra manipulador de evento.
  // Registra evento interativo.
  let linhas = [...document.querySelectorAll(".stock-product-row")]; // Seleciona elementos HTML.
  const normalizar = ( // Inicializa variável normalizar.
    s, // Declara variável local.
  ) => // Define função de retorno.
    String(s || "") // Combina condições da expressão.
      .normalize("NFD") // Encadeia normalização do texto.
      .replace(/[\u0300-\u036f]/g, "") // Encadeia substituição de texto.
      .toLowerCase() // Converte texto em minúsculas.
      .trim(); // Remove espaços das extremidades.
  let catalogo = []; // Declara variável local.
  try { // Inicia operação protegida.
    // Inicia execução protegida.
    const r = await pixelFetch("/api/cardapio"); // Envia requisição.
    if (!r.ok) throw new Error("Falha na API"); // Verifica condição de execução.
    catalogo = await r.json(); // Processa dados em JSON.
  } catch (e) { // Trata falha da operação.
    // Trata erro da operação.
    console.error(e); // Trata falha encontrada.
    const areaErro = document.querySelector?.(".stock-categories"); if (areaErro) areaErro.hidden = true; // Controla visibilidade do elemento.
    alert("Não foi possível carregar a disponibilidade dos produtos."); // Continua instrução em execução.
    return; // Retorna resultado da operação.
  } // Encerra estrutura de código.
  // Recria as linhas a partir do catálogo, mantendo os estilos e os componentes originais.
  const area = document.querySelector?.('.stock-categories'); // Inicializa variável area.
  const modeloSecao = area?.querySelector('.stock-category')?.cloneNode(true); // Localiza elemento da página.
  const modeloLinha = area?.querySelector('.stock-product-row')?.cloneNode(true); // Localiza elemento da página.
  if (area && modeloSecao && modeloLinha) { // Verifica condição antes de executar.
    const grupos = new Map(); // Inicializa variável grupos.
    for (const p of catalogo) { // Percorre elementos da coleção.
      if (!grupos.has(p.categoria_id)) grupos.set(p.categoria_id, []); // Verifica condição antes de executar.
      grupos.get(p.categoria_id).push(p); // Completa instrução do bloco.
    } // Encerra estrutura de código.
    area.replaceChildren(); // Substitui conteúdo do elemento.
    linhas = []; // Atribui valor à variável.
    for (const [id, produtos] of grupos) { // Percorre elementos da coleção.
      const secao = modeloSecao.cloneNode(true); // Inicializa variável secao.
      const titulo = secao.querySelector('h3'); // Localiza elemento da página.
      titulo.id = `stock-categoria-${id}`; // Atribui valor à variável.
      titulo.textContent = produtos[0].categoria; // Atualiza texto exibido.
      secao.setAttribute('aria-labelledby', titulo.id); // Define atributo do elemento.
      secao.querySelector('.stock-category-heading span').textContent = `${produtos.length} produtos`; // Localiza elemento da página.
      const lista = secao.querySelector('.stock-product-list'); lista.replaceChildren(); // Localiza elemento da página.
      for (const p of produtos) { // Percorre elementos da coleção.
        const linha = modeloLinha.cloneNode(true); // Inicializa variável linha.
        linha.dataset.id = p.id; // Atribui valor à variável.
        linha.querySelector('.stock-product-name').textContent = p.nome; // Localiza elemento da página.
        linha.querySelector('.stock-actions')?.setAttribute('aria-label', `Disponibilidade de ${p.nome}`); // Localiza elemento da página.
        lista.append(linha); linhas.push(linha); // Insere elemento na página.
      } // Encerra estrutura de código.
      area.append(secao); // Insere elemento na página.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
  function resumo() { // Define função resumo.
    const valores = document.querySelectorAll('.stock-summary-card strong'); // Seleciona elementos da página.
    const disponiveis = catalogo.filter(p => p.disponivel).length; // Inicializa variável disponiveis.
    if (valores.length === 3) [catalogo.length, disponiveis, catalogo.length-disponiveis].forEach((n,i)=> valores[i].textContent = n); // Atualiza texto exibido.
  } // Encerra estrutura de código.
  resumo(); // Completa instrução do bloco.
  for (const linha of linhas) { // Percorre elementos da coleção.
    // Percorre valores repetidos.
    const nome = linha // Seleciona elemento HTML.
      .querySelector(".stock-product-name") // Seleciona elemento da página.
      ?.textContent?.trim(); // Seleciona elemento valor.
    const p = catalogo.find((x) => linha.dataset.id ? Number(linha.dataset.id) === Number(x.id) : normalizar(x.nome) === normalizar(nome)); // Localiza elemento desejado.
    if (!p) { // Verifica condição antes de executar.
      // Verifica condição lógica.
      linha.hidden = true; // Controla visibilidade do elemento.
      continue; // Pula para próxima iteração.
    } // Encerra estrutura de código.
    linha.dataset.id = p.id; // Executa instrução definida.
    function pintar() { // Define função pintar.
      // Define função executável.
      const esgotado = !Boolean(p.disponivel); // Inicializa variável esgotado.
      linha.classList.toggle("is-sold-out", esgotado); // Atualiza classes do elemento.
      const acoes = linha.querySelectorAll("button.stock-action"); // Seleciona elementos HTML.
      acoes.forEach((b, i) => { // Executa ação por elemento.
        // Atualiza classes visuais.
        const ativo = i === 0 ? Boolean(p.disponivel) : !Boolean(p.disponivel); // Define valor de ativo.
        b.classList.toggle("is-selected", ativo); // Altera classes do elemento.
        b.classList.toggle("is-unavailable", ativo && i === 1); // Atualiza classes do elemento.
        b.setAttribute("aria-pressed", String(ativo)); // Continua instrução em execução.
      }); // Encerra estrutura de código.
      const est = linha.querySelector(".stock-current-status"); // Seleciona elemento HTML.
      if (est) est.textContent = p.disponivel ? "Disponível" : "Esgotado"; // Verifica condição de execução.
    } // Encerra bloco atual.
    pintar(); // Executa instrução definida.
    const btns = linha.querySelectorAll("button.stock-action"); // Seleciona elementos HTML.
    btns.forEach( // Executa ação por elemento.
      ( // Completa instrução do bloco.
        botao, // Completa instrução do bloco.
        i, // Registra evento interativo.
      ) => // Define função de retorno.
        botao.addEventListener("click", async () => { // Registra manipulador de evento.
          // Registra evento da interface.
          if (btns[0].disabled) return; // Verifica condição antes de executar.
          btns.forEach(b => b.disabled = true); // Controla disponibilidade do botão.
          const anterior = p.disponivel; // Declara variável local.
          p.disponivel = i === 0; // Atualiza valor da variável.
          try { // Inicia operação protegida.
            // Inicia execução protegida.
            const resposta = await pixelFetch(`/api/cardapio/${p.id}`, { // Envia requisição HTTP.
              // Envia requisição HTTP.
              method: "PUT", // Define valor de method.
              headers: { "Content-Type": "application/json" }, // Define valor de headers.
              body: JSON.stringify({ // Converte objeto em JSON.
                // Serializa JSON.
                nome: p.nome, // Define valor de nome.
                preco: Number(p.preco), // Define valor de preco.
                disponivel: p.disponivel, // Define valor de disponivel.
              }), // Encerra estrutura de código.
            }); // Encerra estrutura de código.
            if (!resposta.ok) // Verifica condição antes de executar.
              // Verifica condição lógica.
              throw new Error((await resposta.json()).erro || "Falha na API"); // Lança erro.
            pintar(); resumo(); // Continua instrução em execução.
          } catch (e) { // Trata falha da operação.
            // Trata falha encontrada.
            p.disponivel = anterior; // Atualiza valor da variável.
            alert("Falha ao alterar disponibilidade: " + e.message); // Continua instrução em execução.
            pintar(); resumo(); // Continua instrução em execução.
          } finally { btns.forEach(b => b.disabled = false); } // Controla disponibilidade do botão.
        }), // Finaliza estrutura atual.
    ); // Encerra estrutura de código.
  } // Encerra bloco atual.
}); // Finaliza estrutura atual.
