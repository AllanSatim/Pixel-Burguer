'use strict'; // Ativa modo estrito.
function criarController(Categoria) { // Define função criarController.
  const id = req => /^[1-9]\d*$/.test(req.params.id) && Number(req.params.id) <= 2147483647 ? Number(req.params.id) : null; // Inicializa variável id.
  const validar = d => d && typeof d.nome === 'string' && d.nome.trim().length > 0 && d.nome.trim().length <= 60 && (d.descricao == null || (typeof d.descricao === 'string' && d.descricao.length <= 120)); // Inicializa variável validar.
  const dados = d => ({ nome: d.nome.trim(), descricao: d.descricao?.trim() || null }); // Inicializa variável dados.
  const erro = (res,e) => e.name === 'SequelizeForeignKeyConstraintError' ? res.status(409).json({ erro: 'Categoria vinculada a produtos; remova os vínculos antes de excluir.' }) : (console.error('Categoria:', e.name), res.status(500).json({ erro: 'Erro ao acessar categorias.' })); // Envia resposta em JSON.
  return { // Retorna resultado da operação.
    async listar(req,res) { try { return res.json(await Categoria.listar()); } catch(e) { return erro(res,e); } }, // Envia resposta em JSON.
    async buscar(req,res) { if (!id(req)) return res.status(400).json({erro:'ID inválido'}); try { const r = await Categoria.buscar(id(req)); return r ? res.json(r) : res.status(404).json({erro:'Categoria não encontrada'}); } catch(e) { return erro(res,e); } }, // Envia resposta em JSON.
    async criar(req,res) { if (!validar(req.body)) return res.status(400).json({erro:'Dados inválidos'}); try { return res.status(201).json(await Categoria.criar(dados(req.body))); } catch(e) { return erro(res,e); } }, // Envia resposta em JSON.
    async atualizar(req,res) { if (!id(req) || !validar(req.body)) return res.status(400).json({erro:'ID ou dados inválidos'}); try { const r = await Categoria.atualizar(id(req),dados(req.body)); return r ? res.json(r) : res.status(404).json({erro:'Categoria não encontrada'}); } catch(e) { return erro(res,e); } }, // Envia resposta em JSON.
    async excluir(req,res) { if (!id(req)) return res.status(400).json({erro:'ID inválido'}); try { return await Categoria.excluir(id(req)) ? res.status(204).send() : res.status(404).json({erro:'Categoria não encontrada'}); } catch(e) { return erro(res,e); } }, // Envia resposta em JSON.
  }; // Encerra estrutura de código.
} // Encerra estrutura de código.
module.exports = { criarController }; // Exporta funcionalidades do módulo.
