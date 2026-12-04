'use strict'; // Ativa modo estrito.
document.addEventListener('DOMContentLoaded', () => { // Registra manipulador de evento.
  const status = document.getElementById('catalogo-status'); // Localiza elemento da página.
  const cf = document.getElementById('categoria-form'); // Localiza elemento da página.
  const pf = document.getElementById('produto-form'); // Localiza elemento da página.
  const preview = document.getElementById('produto-preview'); // Localiza elemento da página.
  const busca = document.getElementById('catalogo-busca'); // Localiza elemento da página.
  const titulo = document.getElementById('produto-titulo'); // Localiza elemento da página.
  const campoFoto = pf.elements.arquivo; // Inicializa variável campoFoto.
  const tipos = ['image/jpeg', 'image/png', 'image/webp']; // Inicializa variável tipos.
  const limite = 5 * 1024 * 1024; // Inicializa variável limite.
  let produtos = []; // Inicializa variável produtos.
  const aviso = msg => { status.textContent = msg; }; // Atualiza texto exibido.
  async function resposta(r) { // Define função resposta.
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erro || `Falha HTTP ${r.status}`); // Processa dados em JSON.
    return r.status === 204 ? null : r.json(); // Processa dados em JSON.
  } // Encerra estrutura de código.
  async function api(url, method = 'GET', dados) { // Define função api.
    return resposta(await pixelFetch(url, { method, ...(dados ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) } : {}) })); // Envia requisição HTTP.
  } // Encerra estrutura de código.
  function fotoValida(file) { // Define função fotoValida.
    if (!tipos.includes(file.type) || !file.size || file.size > limite) throw new Error('Selecione JPG, PNG ou WEBP de até 5 MB.'); // Interrompe operação com erro.
  } // Encerra estrutura de código.
  function mostrarFoto(url) { // Define função mostrarFoto.
    preview.hidden = !url; // Controla visibilidade do elemento.
    if (url) preview.src = url; // Define endereço da imagem.
    else preview.removeAttribute('src'); // Executa condição alternativa.
  } // Encerra estrutura de código.
  campoFoto.addEventListener('change', () => { // Registra manipulador de evento.
    const file = campoFoto.files[0]; // Inicializa variável file.
    if (!file) return mostrarFoto(pf.elements.imagem.value); // Verifica condição antes de executar.
    try { // Inicia operação protegida.
      fotoValida(file); // Completa instrução do bloco.
      const leitor = new FileReader(); // Inicializa variável leitor.
      leitor.onload = () => { if (campoFoto.files[0] === file) mostrarFoto(leitor.result); }; // Define função de retorno.
      leitor.onerror = () => aviso('Não foi possível abrir a prévia.'); // Define função de retorno.
      leitor.readAsDataURL(file); // Completa instrução do bloco.
    } catch (e) { // Trata falha da operação.
      campoFoto.value = ''; // Atualiza valor do campo.
      mostrarFoto(pf.elements.imagem.value); // Completa instrução do bloco.
      aviso(e.message); // Completa instrução do bloco.
    } // Encerra estrutura de código.
  }); // Encerra estrutura de código.
  function preencher(form, item) { // Define função preencher.
    for (const [k, v] of Object.entries(item)) { // Percorre elementos da coleção.
      const e = form.elements.namedItem(k); // Inicializa variável e.
      if (!e || e.type === 'file') continue; // Verifica condição antes de executar.
      if (e.type === 'checkbox') e.checked = Boolean(v); // Atualiza seleção do campo.
      else e.value = v ?? ''; // Atualiza valor do campo.
    } // Encerra estrutura de código.
    if (form === pf) { // Verifica condição antes de executar.
      campoFoto.value = ''; // Atualiza valor do campo.
      mostrarFoto(item.imagem); // Completa instrução do bloco.
      titulo.textContent = 'Editar produto'; // Atualiza texto exibido.
    } // Encerra estrutura de código.
    form.scrollIntoView({ block: 'center', behavior: 'smooth' }); // Completa instrução do bloco.
  } // Encerra estrutura de código.
  pf.addEventListener('reset', () => { // Registra manipulador de evento.
    titulo.textContent = 'Adicionar produto'; // Atualiza texto exibido.
    mostrarFoto(''); // Completa instrução do bloco.
  }); // Encerra estrutura de código.
  function linha(lista, item, form, endpoint, label) { // Define função linha.
    const div = document.createElement('div'); // Cria elemento na página.
    div.className = 'catalogo-row'; // Atribui valor à variável.
    if (item.imagem?.startsWith('/images/')) { // Verifica condição antes de executar.
      const img = document.createElement('img'); // Cria elemento na página.
      img.src = item.imagem; // Define endereço da imagem.
      img.alt = ''; // Atribui valor à variável.
      img.loading = 'lazy'; // Atribui valor à variável.
      div.append(img); // Insere elemento na página.
    } // Encerra estrutura de código.
    const nome = document.createElement('span'); // Cria elemento na página.
    nome.textContent = label; // Atualiza texto exibido.
    div.append(nome); // Insere elemento na página.
    for (const [texto, acao] of [['Editar', () => preencher(form, item)], ['Excluir', async () => { // Percorre elementos da coleção.
      if (!confirm(`Excluir ${item.nome}?`)) return; // Verifica condição antes de executar.
      try { // Inicia operação protegida.
        await api(`${endpoint}/${item.id}`, 'DELETE'); // Aguarda conclusão da operação.
        if (String(form.elements.id.value) === String(item.id)) form.reset(); // Limpa campos do formulário.
        await carregar(); // Aguarda conclusão da operação.
        aviso('Registro excluído.'); // Completa instrução do bloco.
      } catch (e) { aviso(e.message); } // Trata falha da operação.
    }]]) { // Completa instrução do bloco.
      const b = document.createElement('button'); // Cria elemento na página.
      b.type = 'button'; // Atribui valor à variável.
      b.textContent = texto; // Atualiza texto exibido.
      b.addEventListener('click', acao); // Registra manipulador de evento.
      div.append(b); // Insere elemento na página.
    } // Encerra estrutura de código.
    lista.append(div); // Insere elemento na página.
  } // Encerra estrutura de código.
  function listarProdutos() { // Define função listarProdutos.
    const pl = document.getElementById('produtos-lista'); // Localiza elemento da página.
    pl.replaceChildren(); // Substitui conteúdo do elemento.
    const filtro = busca.value.trim().toLocaleLowerCase('pt-BR'); // Inicializa variável filtro.
    for (const p of produtos) { // Percorre elementos da coleção.
      if (!`${p.nome} ${p.categoria}`.toLocaleLowerCase('pt-BR').includes(filtro)) continue; // Verifica condição antes de executar.
      linha(pl, p, pf, '/api/produtos', `${p.nome} · ${p.categoria} · ${Number(p.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} · ${p.disponivel ? 'Disponível' : 'Esgotado'}`); // Completa instrução do bloco.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.
  busca.addEventListener('input', listarProdutos); // Registra manipulador de evento.
  async function carregar() { // Define função carregar.
    const [cats, prods] = await Promise.all([api('/api/categorias'), api('/api/produtos')]); // Extrai valores da estrutura.
    const cl = document.getElementById('categorias-lista'); // Localiza elemento da página.
    const select = pf.elements.categoria_id; // Inicializa variável select.
    const anterior = select.value; // Inicializa variável anterior.
    cl.replaceChildren(); // Substitui conteúdo do elemento.
    select.replaceChildren(); // Substitui conteúdo do elemento.
    for (const c of cats) { // Percorre elementos da coleção.
      const op = document.createElement('option'); // Cria elemento na página.
      op.value = c.id; // Atualiza valor do campo.
      op.textContent = c.nome; // Atualiza texto exibido.
      select.append(op); // Insere elemento na página.
      linha(cl, c, cf, '/api/categorias', c.nome); // Completa instrução do bloco.
    } // Encerra estrutura de código.
    if (cats.some(c => String(c.id) === anterior)) select.value = anterior; // Atualiza valor do campo.
    produtos = prods; // Atribui valor à variável.
    listarProdutos(); // Completa instrução do bloco.
  } // Encerra estrutura de código.
  async function salvarProduto(dados) { // Define função salvarProduto.
    const file = campoFoto.files[0]; // Inicializa variável file.
    if (file) { // Verifica condição antes de executar.
      fotoValida(file); // Completa instrução do bloco.
      const salvo = await resposta(await pixelFetch('/api/imagens', { method: 'POST', headers: { 'Content-Type': file.type }, body: file })); // Envia requisição HTTP.
      pf.elements.imagem.value = salvo.imagem; // Atualiza valor do campo.
      campoFoto.value = ''; // Atualiza valor do campo.
      mostrarFoto(salvo.imagem); // Completa instrução do bloco.
    } // Encerra estrutura de código.
    delete dados.arquivo; // Completa instrução do bloco.
    return { ...dados, imagem: pf.elements.imagem.value || null, preco: Number(dados.preco), categoria_id: Number(dados.categoria_id), disponivel: pf.elements.disponivel.checked }; // Retorna resultado da operação.
  } // Encerra estrutura de código.
  function ligar(form, endpoint, transform) { // Define função ligar.
    form.addEventListener('submit', async e => { // Registra manipulador de evento.
      e.preventDefault(); // Impede ação padrão do navegador.
      const dados = Object.fromEntries(new FormData(form)); // Inicializa variável dados.
      const id = dados.id; // Inicializa variável id.
      delete dados.id; // Completa instrução do bloco.
      const botoes = [...form.querySelectorAll('button')]; // Seleciona elementos da página.
      botoes.forEach(b => { b.disabled = true; }); // Controla disponibilidade do botão.
      try { // Inicia operação protegida.
        await api(id ? `${endpoint}/${id}` : endpoint, id ? 'PUT' : 'POST', await transform(dados)); // Aguarda conclusão da operação.
        form.reset(); // Limpa campos do formulário.
        await carregar(); // Aguarda conclusão da operação.
        aviso('Registro salvo com sucesso.'); // Completa instrução do bloco.
      } catch (e) { // Trata falha da operação.
        aviso(e.message); // Completa instrução do bloco.
      } finally { // Executa limpeza da operação.
        botoes.forEach(b => { b.disabled = false; }); // Controla disponibilidade do botão.
      } // Encerra estrutura de código.
    }); // Encerra estrutura de código.
  } // Encerra estrutura de código.
  ligar(cf, '/api/categorias', d => d); // Define função de retorno.
  ligar(pf, '/api/produtos', salvarProduto); // Completa instrução do bloco.
  carregar().catch(e => aviso(e.message)); // Define função de retorno.
}); // Encerra estrutura de código.
