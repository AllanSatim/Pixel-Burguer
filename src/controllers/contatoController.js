"use strict"; // Ativa modo estrito.

function criarContatoController(Contato) { // Define função criarContatoController.
  // Define valor de criarContatoController.

  async function enviar(req, res) { // Define função enviar.
    // Define valor de enviar.
    const dados = req.body; // Define valor de dados.

    if ( // Verifica condição antes de executar.
      // Verifica condição de execução.
      !dados || // Combina condições da expressão.
      typeof dados.nome !== "string" || // Combina condições da expressão.
      !dados.nome.trim() || // Combina condições da expressão.
      typeof dados.email !== "string" || // Combina condições da expressão.
      !dados.email.trim() || // Combina condições da expressão.
      typeof dados.mensagem !== "string" || // Combina condições da expressão.
      !dados.mensagem.trim() || dados.nome.length > 100 || dados.email.length > 254 || dados.mensagem.length > 5000 || String(dados.assunto || "").length > 150 || String(dados.telefone || "").length > 30 // Continua instrução em execução.
    ) { // Completa instrução do bloco.
      // Continua instrução em execução.
      return res.status(400).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Preencha os campos obrigatórios.", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim())) { // Verifica condição antes de executar.
      // Verifica condição de execução.
      return res.status(400).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Informe um e-mail válido.", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.

    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const mensagem = { // Inicializa variável mensagem.
        // Define valor de mensagem.
        nome: dados.nome.trim(), // Define valor de nome.
        email: dados.email.trim(), // Define valor de email.
        telefone: // Define propriedade telefone.
          typeof dados.telefone === "string" ? dados.telefone.trim() : "", // Define valor de telefone.
        assunto: typeof dados.assunto === "string" ? dados.assunto.trim() : "", // Define valor de assunto.
        mensagem: dados.mensagem.trim(), // Define valor de mensagem.
      }; // Encerra estrutura de código.

      const id = await Contato.enviar(mensagem); // Aguarda conclusão da operação.

      return res.status(201).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        id, // Continua instrução em execução.
        mensagem: "Mensagem enviada com sucesso!", // Define valor de mensagem.
      }); // Encerra estrutura de código.
    } catch (erro) { // Trata falha da operação.
      // Trata erro da operação.
      console.error("Erro ao receber contato:", erro?.code || erro?.name); // Registra diagnóstico no terminal.

      return res.status(500).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Erro ao enviar mensagem.", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.

  async function listar(req, res) { // Define função listar.
    // Define valor de listar.
    try { // Inicia operação protegida.
      // Tenta executar a operação.
      const mensagens = await Contato.listar(); // Aguarda conclusão da operação.
      return res.status(200).json(mensagens); // Envia resposta ao cliente.
    } catch (erro) { // Trata falha da operação.
      // Trata erro da operação.
      console.error("Erro ao listar contatos:", erro?.code || erro?.name); // Registra diagnóstico no terminal.

      return res.status(500).json({ // Envia resposta em JSON.
        // Envia resposta ao cliente.
        erro: "Erro ao listar mensagens.", // Define valor de erro.
      }); // Encerra estrutura de código.
    } // Encerra estrutura de código.
  } // Encerra estrutura de código.

  return { enviar, listar }; // Retorna resultado da operação.
} // Encerra estrutura de código.

module.exports = { criarContatoController }; // Exporta módulo.
