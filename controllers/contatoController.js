"use strict"; // Ativa modo estrito.

function criarContatoController(Contato) {
  // Define criarContatoController.

  async function enviar(req, res) {
    // Define enviar.
    const dados = req.body; // Define dados.

    if (
      // Verifica condição.
      !dados || // Combina condições.
      typeof dados.nome !== "string" || // Combina condições.
      !dados.nome.trim() || // Combina condições.
      typeof dados.email !== "string" || // Combina condições.
      !dados.email.trim() || // Combina condições.
      typeof dados.mensagem !== "string" || // Combina condições.
      !dados.mensagem.trim() // Continua instrução.
    ) {
      // Continua instrução.
      return res.status(400).json({
        // Envia resposta.
        erro: "Preencha os campos obrigatórios.", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim())) {
      // Verifica condição.
      return res.status(400).json({
        // Envia resposta.
        erro: "Informe um e-mail válido.", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.

    try {
      // Tenta operação.
      const mensagem = {
        // Define mensagem.
        nome: dados.nome.trim(), // Define nome.
        email: dados.email.trim(), // Define email.
        telefone:
          typeof dados.telefone === "string" ? dados.telefone.trim() : "", // Define telefone.
        assunto: typeof dados.assunto === "string" ? dados.assunto.trim() : "", // Define assunto.
        mensagem: dados.mensagem.trim(), // Define mensagem.
      }; // Fecha estrutura.

      const id = await Contato.enviar(mensagem); // Aguarda operação.

      return res.status(201).json({
        // Envia resposta.
        id, // Continua instrução.
        mensagem: "Mensagem enviada com sucesso!", // Define mensagem.
      }); // Fecha estrutura.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao receber contato:", erro?.code || erro?.name); // Registra diagnóstico.

      return res.status(500).json({
        // Envia resposta.
        erro: "Erro ao enviar mensagem.", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.
  } // Fecha estrutura.

  async function listar(req, res) {
    // Define listar.
    try {
      // Tenta operação.
      const mensagens = await Contato.listar(); // Aguarda operação.
      return res.status(200).json(mensagens); // Envia resposta.
    } catch (erro) {
      // Trata erro.
      console.error("Erro ao listar contatos:", erro?.code || erro?.name); // Registra diagnóstico.

      return res.status(500).json({
        // Envia resposta.
        erro: "Erro ao listar mensagens.", // Define erro.
      }); // Fecha estrutura.
    } // Fecha estrutura.
  } // Fecha estrutura.

  return { enviar, listar }; // Retorna resultado.
} // Fecha estrutura.

module.exports = { criarContatoController }; // Exporta módulo.
