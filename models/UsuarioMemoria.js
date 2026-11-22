// Ativa modo estrito.
"use strict";
// Declara variável local.
const usuarios=[];
// Declara variável local.
let proximoId=1;
// Exporta funcionalidades disponíveis.
module.exports={
 // Localiza elemento desejado.
 async buscarPorEmail(email){return usuarios.find(u=>u.email===email)||null;},
 // Localiza elemento desejado.
 async buscarPorId(id){return usuarios.find(u=>u.id===Number(id))||null;},
 // Executa operação assíncrona.
 async criar({nome,email,telefone,senhaHash}){
  // Verifica condição lógica.
  if(usuarios.some(u=>u.email===email))throw new Error('EMAIL_DUPLICADO');
  // Adiciona elemento listado.
  const u={id:proximoId++,nome,email,telefone,senhaHash};usuarios.push(u);return {...u};
 // Encerra bloco atual.
 },
 // Localiza elemento desejado.
 async salvarTokenRecuperacao(id,token,expiraEm){const u=usuarios.find(u=>u.id===Number(id));if(u){u.token=token;u.expiraEm=+expiraEm;}},
 // Localiza elemento desejado.
 async buscarPorToken(token){return usuarios.find(u=>u.token===token&&u.expiraEm>Date.now())||null;},
 // Localiza elemento desejado.
 async atualizarSenha(id,senhaHash){const u=usuarios.find(u=>u.id===Number(id));if(!u)return 0;u.senhaHash=senhaHash;u.token=null;u.expiraEm=0;return 1;}
// Encerra bloco atual.
};
