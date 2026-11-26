
"use strict";

// Controller responsável pelas mensagens de contato.
function criarContatoController(Contato) {

  async function enviar(req, res) {
    const dados = req.body;

    if (
      !dados ||
      typeof dados.nome !== "string" ||
      !dados.nome.trim() ||
      typeof dados.email !== "string" ||
      !dados.email.trim() ||
      typeof dados.mensagem !== "string" ||
      !dados.mensagem.trim()
    ) {
      return res.status(400).json({
        erro: "Preencha os campos obrigatórios."
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim())) {
      return res.status(400).json({
        erro: "Informe um e-mail válido."
      });
    }

    try {
      const mensagem = {
        nome: dados.nome.trim(),
        email: dados.email.trim(),
        telefone: typeof dados.telefone === "string" ? dados.telefone.trim() : "",
        assunto: typeof dados.assunto === "string" ? dados.assunto.trim() : "",
        mensagem: dados.mensagem.trim()
      };

      const id = await Contato.enviar(mensagem);

      return res.status(201).json({
        id,
        mensagem: "Mensagem enviada com sucesso!"
      });

    } catch (erro) {
      console.error("Erro ao receber contato:", erro);

      return res.status(500).json({
        erro: "Erro ao enviar mensagem."
      });
    }
  }

  async function listar(req, res) {
    try {
      const mensagens = await Contato.listar();
      return res.status(200).json(mensagens);

    } catch (erro) {
      console.error("Erro ao listar contatos:", erro);

      return res.status(500).json({
        erro: "Erro ao listar mensagens."
      });
    }
  }

  return { enviar, listar };
}

module.exports = { criarContatoController };
