"use strict"; // Ativa modo estrito.

function criarCardapioController(Produto) { // Define função criarCardapioController.
  // Define valor de criarCardapioController.
  function idValido(id) { // Define função idValido.
    // Define valor de idValido.
    return ( // Retorna resultado da operação.
      /^[1-9]\d*$/.test(String(id)) && // Retorna resultado da operação.
      Number.isSafeInteger(Number(id)) && Number(id) <= 2147483647 // Continua avaliação da expressão.
    ); // Continua instrução em execução.
  } // Encerra estrutura de código.

  function validarProduto(dados, parcial = false) { // Define função validarProduto.
    // Define valor de validarProduto.
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      return false; // Retorna resultado da operação.
    } // Encerra estrutura de código.

    if (!parcial || dados.nome !== undefined) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      if ( // Verifica condição antes de executar.
        // Verifica condição de execução.
        typeof dados.nome !== "string" || // Combina condições da expressão.
        dados.nome.trim() === "" || // Combina condições da expressão.
        dados.nome.trim().length > 100 // Continua instrução em execução.
      ) // Encerra estrutura de código.
        return false; // Continua instrução em execução.
    } // Encerra estrutura de código.

    if (!parcial || dados.preco !== undefined) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      if ( // Verifica condição antes de executar.
        // Verifica condição de execução.
        dados.preco === null || // Atualiza valor da variável.
        dados.preco === undefined || // Atualiza valor da variável.
        dados.preco === "" || // Atualiza valor da variável.
        !Number.isFinite(Number(dados.preco)) || // Combina condições da expressão.
        Number(dados.preco) < 0 || Number(dados.preco) > 99999999.99 // Continua instrução em execução.
      ) // Encerra estrutura de código.
        return false; // Continua instrução em execução.
    } // Encerra estrutura de código.

    if (!parcial || dados.categoria_id !== undefined) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      if ( // Verifica condição antes de executar.
        // Verifica condição de execução.
        !Number.isInteger(Number(dados.categoria_id)) || // Combina condições da expressão.
        Number(dados.categoria_id) <= 0 || Number(dados.categoria_id) > 2147483647 // Continua instrução em execução.
      ) // Encerra estrutura de código.
        return false; // Continua instrução em execução.
    } // Encerra estrutura de código.

    if ( // Verifica condição antes de executar.
      // Verifica condição de execução.
      dados.descricao !== undefined && // Combina condições da expressão.
      dados.descricao !== null && typeof dados.descricao !== "string" // Continua instrução em execução.
    ) // Encerra estrutura de código.
      return false; // Continua instrução em execução.

    if ( // Verifica condição antes de executar.
      // Verifica condição de execução.
      dados.imagem !== undefined && // Combina condições da expressão.
      dados.imagem !== null && (typeof dados.imagem !== "string" || dados.imagem.length > 255) // Continua instrução em execução.
    ) // Encerra estrutura de código.
      return false; // Continua instrução em execução.

    if ( // Verifica condição antes de executar.
      // Verifica condição de execução.
      dados.disponivel !== undefined && // Combina condições da expressão.
      typeof dados.disponivel !== "boolean" // Continua instrução em execução.
    ) // Encerra estrutura de código.
      return false; // Continua instrução em execução.

    return true; // Retorna resultado da operação.
  } // Encerra estrutura de código.

  function prepararDados(dados) { // Define função prepararDados.
    // Define valor de prepararDados.
    return { // Retorna resultado da operação.
      // Retorna resultado da operação.
      nome: dados.nome.trim(), // Define valor de nome.
      descricao: dados.descricao ?? null, // Define valor de descricao.
      preco: Number(dados.preco), // Define valor de preco.
      categoria_id: Number(dados.categoria_id), // Define valor de categoria_id.
      imagem: dados.imagem ?? null, // Define valor de imagem.
      disponivel: dados.disponivel ?? true, // Define valor de disponivel.
    }; // Encerra estrutura de código.
  } // Encerra estrutura de código.

  async function listar(req, res) { // Define função listar.
    // Define valor de listar.
    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const produtos = await Produto.listar(); // Aguarda conclusão da operação.
      return res.status(200).json(produtos); // Envia resposta ao cliente.
    } catch (erro) { // Trata falha da operação.
      // Trata erro da operação.
      console.error("Erro ao listar o cardápio:", erro?.code || erro?.name); // Registra diagnóstico no terminal.
      return res.status(500).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Erro ao listar o cardápio", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.

  async function buscar(req, res) { // Define função buscar.
    // Define valor de buscar.
    if (!idValido(req.params.id)) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      return res.status(400).json({ erro: "ID inválido" }); // Envia resposta ao cliente.
    } // Encerra estrutura de código.

    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const produto = await Produto.buscarPorId(Number(req.params.id)); // Aguarda conclusão da operação.

      if (!produto) { // Verifica condição antes de executar.
        // Verifica condição de execução.
        return res.status(404).json({ // Envia resposta em JSON.
          // Envia resposta ao cliente.
          erro: "Produto não encontrado", // Define valor de erro.
        }); // Encerra estrutura de código.
      } // Encerra estrutura de código.

      return res.status(200).json(produto); // Envia resposta ao cliente.
    } catch (erro) { // Trata falha da operação.
      // Trata erro da operação.
      console.error("Erro ao buscar produto:", erro?.code || erro?.name); // Registra diagnóstico no terminal.
      return res.status(500).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Erro ao buscar produto", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.

  async function criar(req, res) { // Define função criar.
    // Define valor de criar.
    if (!validarProduto(req.body)) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      return res.status(400).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Dados inválidos", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.

    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const dados = prepararDados(req.body); // Define valor de dados.
      const id = await Produto.criar(dados); // Aguarda conclusão da operação.

      return res.status(201).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        id, // Continua instrução em execução.
        mensagem: "Produto cadastrado", // Define valor de mensagem.
      }); // Encerra estrutura de código.
    } catch (erro) { // Trata falha da operação.
      // Trata erro da operação.
      if (erro.name === "SequelizeForeignKeyConstraintError") return res.status(409).json({ erro: "Categoria inexistente." }); // Envia resposta em JSON.
      console.error("Erro ao cadastrar produto:", erro?.code || erro?.name); // Registra diagnóstico no terminal.
      return res.status(500).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Erro ao cadastrar produto", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.

  async function atualizar(req, res) { // Define função atualizar.
    // Define valor de atualizar.
    if (!idValido(req.params.id) || !validarProduto(req.body, true)) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      return res.status(400).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "ID ou dados inválidos", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.

    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const id = Number(req.params.id); // Define valor de id.
      const atual = await Produto.buscarPorId(id); // Aguarda conclusão da operação.

      if (!atual) { // Verifica condição antes de executar.
        // Verifica condição de execução.
        return res.status(404).json({ // Envia resposta em JSON.
          // Envia resposta ao cliente.
          erro: "Produto não encontrado", // Define valor de erro.
        }); // Encerra estrutura de código.
      } // Encerra estrutura de código.

      const dados = prepararDados({ // Inicializa variável dados.
        // Define valor de dados.
        nome: req.body.nome ?? atual.nome, // Define valor de nome.
        descricao: req.body.descricao === undefined ? atual.descricao : req.body.descricao, // Define valor de descricao.
        preco: req.body.preco ?? atual.preco, // Define valor de preco.
        categoria_id: req.body.categoria_id ?? atual.categoria_id, // Define valor de categoria_id.
        imagem: req.body.imagem === undefined ? atual.imagem : req.body.imagem, // Define valor de imagem.
        disponivel: req.body.disponivel ?? atual.disponivel, // Define valor de disponivel.
      }); // Encerra estrutura de código.

      const alterados = await Produto.atualizar(id, dados); // Aguarda conclusão da operação.

      if (!alterados) { // Verifica condição antes de executar.
        // Verifica condição de execução.
        return res.status(200).json({ // Envia resposta em JSON.
          // Envia resposta ao cliente.
          mensagem: "Nenhuma alteração necessária", // Define valor de mensagem.
        }); // Encerra estrutura de código.
      } // Encerra estrutura de código.

      return res.status(200).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        mensagem: "Produto atualizado", // Define valor de mensagem.
      }); // Encerra estrutura de código.
    } catch (erro) { // Trata falha da operação.
      // Trata erro da operação.
      if (erro.name === "SequelizeForeignKeyConstraintError") return res.status(409).json({ erro: "Categoria inexistente." }); // Envia resposta em JSON.
      console.error("Erro ao atualizar produto:", erro?.code || erro?.name); // Registra diagnóstico no terminal.
      return res.status(500).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Erro ao atualizar produto", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.

  async function excluir(req, res) { // Define função excluir.
    // Define valor de excluir.
    if (!idValido(req.params.id)) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      return res.status(400).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "ID inválido", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.

    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const removidos = await Produto.excluir(Number(req.params.id)); // Aguarda conclusão da operação.

      if (!removidos) { // Verifica condição antes de executar.
        // Verifica condição de execução.
        return res.status(404).json({ // Envia resposta em JSON.
          // Envia resposta ao cliente.
          erro: "Produto não encontrado", // Define valor de erro.
        }); // Encerra estrutura de código.
      } // Encerra estrutura de código.

      return res.status(204).send(); // Envia resposta ao cliente.
    } catch (erro) { // Trata falha da operação.
      // Trata erro da operação.
      if (erro.name === "SequelizeForeignKeyConstraintError") return res.status(409).json({ erro: "Produto vinculado a pedidos; não pode ser excluído. Use Esgotado." }); // Envia resposta em JSON.
      console.error("Erro ao excluir produto:", erro?.code || erro?.name); // Registra diagnóstico no terminal.
      return res.status(500).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Erro ao excluir produto", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.

  return { // Retorna resultado da operação.
    // Retorna resultado da operação.
    listar, // Continua instrução em execução.
    buscar, // Continua instrução em execução.
    criar, // Continua instrução em execução.
    atualizar, // Continua instrução em execução.
    excluir, // Continua instrução em execução.
  }; // Encerra estrutura de código.
} // Encerra estrutura de código.

module.exports = { criarCardapioController }; // Exporta módulo.
