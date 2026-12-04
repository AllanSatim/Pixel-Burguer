'use strict'; // Ativa modo estrito.
const test = require('node:test'); // Importa módulo node:test.
const assert = require('node:assert/strict'); // Importa módulo node:assert/strict.
const { criarController } = require('../src/controllers/categoriaController'); // Importa módulo ../src/controllers/categoriaController.
function res() { return { codigo: 200, status(n){this.codigo=n;return this;},json(d){this.body=d;return this;},send(){return this;} }; } // Define função res.
test('categorias: CRUD e validação dos dados (repositório simulado)',async()=>{ // Declara cenário de teste.
  const dados=new Map(); let id=0; // Inicializa variável dados.
  const c=criarController({listar:async()=>[...dados.values()],buscar:async i=>dados.get(i),criar:async d=>{const r={id:++id,...d};dados.set(id,r);return r;},atualizar:async(i,d)=>{if(!dados.has(i))return null;const r={id:i,...d};dados.set(i,r);return r;},excluir:async i=>Number(dados.delete(i))}); // Inicializa variável c.
  let r=res(); await c.criar({body:{nome:' ' }},r); assert.equal(r.codigo,400); // Confere resultado do teste.
  r=res(); await c.criar({body:{nome:' Teste ',descricao:'demo'}},r);assert.equal(r.codigo,201);assert.equal(r.body.nome,'Teste'); // Confere resultado do teste.
  r=res(); await c.listar({},r);assert.equal(r.body.length,1); // Confere resultado do teste.
  r=res(); await c.buscar({params:{id:'1'}},r);assert.equal(r.body.id,1); // Confere resultado do teste.
  r=res(); await c.atualizar({params:{id:'1'},body:{nome:'Novo'}},r);assert.equal(r.body.nome,'Novo'); // Confere resultado do teste.
  r=res(); await c.excluir({params:{id:'1'}},r);assert.equal(r.codigo,204); // Confere resultado do teste.
  r=res(); await c.buscar({params:{id:'1'}},r);assert.equal(r.codigo,404); // Confere resultado do teste.
}); // Encerra estrutura de código.
test('categoria com vínculo não é excluída e responde 409',async()=>{ // Declara cenário de teste.
  const c=criarController({excluir:async()=>{const e=new Error();e.name='SequelizeForeignKeyConstraintError';throw e;}}); // Interrompe operação com erro.
  const r=res();await c.excluir({params:{id:'2'}},r);assert.equal(r.codigo,409); // Confere resultado do teste.
}); // Encerra estrutura de código.
