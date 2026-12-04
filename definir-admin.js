'use strict'; // Ativa modo estrito.
const fs = require('node:fs'); // Importa módulo node:fs.
const path = require('node:path'); // Importa módulo node:path.
const crypto = require('node:crypto'); // Importa módulo node:crypto.
const readline = require('node:readline/promises'); // Importa módulo node:readline/promises.
const { stdin, stdout } = require('node:process'); // Importa módulo node:process.
const { gerarHash, senhaNovaValida } = require('./src/utils/senhas'); // Importa módulo ./src/utils/senhas.
require('dotenv').config(); // Carrega variáveis de ambiente.
async function main() { // Define função main.
  const admin = process.env.ADMIN_USER || 'admin'; // Inicializa variável admin.
  if (admin.length > 80) throw new Error('Nome do administrador excede 80 caracteres'); // Interrompe operação com erro.
  const rl = readline.createInterface({ input: stdin, output: stdout }); // Inicializa variável rl.
  let senha, repetir; // Inicializa variável senha.
  try { senha = await rl.question('Nova senha admin (visível no terminal, use ambiente privado): '); repetir = await rl.question('Repita a senha: '); } finally { rl.close(); } // Inicia operação protegida.
  if (!senhaNovaValida(senha,12) || senha !== repetir) throw new Error('Senhas diferentes ou inválidas (mínimo 12 caracteres, até 72 bytes).'); // Interrompe operação com erro.
  const { sequelize, AdminCredencial } = require('./src/models/entities'); // Importa módulo ./src/models/entities.
  try { // Inicia operação protegida.
    const hash = await gerarHash(senha); // Inicializa variável hash.
    await AdminCredencial.upsert({ usuario_admin: admin, senha_hash: hash, atualizado_em: new Date() }); // Aguarda conclusão da operação.
    const arquivo=path.join(__dirname,'.env'); // Inicializa variável arquivo.
    let texto=fs.existsSync(arquivo)?fs.readFileSync(arquivo,'utf8'):fs.readFileSync(path.join(__dirname,'.env.example'),'utf8'); // Inicializa variável texto.
    const set=(k,v)=>{const re=new RegExp(`^${k}=.*$`,'m');texto=re.test(texto)?texto.replace(re,()=>`${k}=${v}`):texto.trimEnd()+`\n${k}=${v}\n`;}; // Inicializa variável set.
    set('ADMIN_USER',admin); set('ADMIN_SENHA_HASH',''); // Completa instrução do bloco.
    if(!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length<32)set('SESSION_SECRET',crypto.randomBytes(32).toString('hex')); // Verifica condição antes de executar.
    if(!process.env.ADMIN_RECUPERACAO_CHAVE || process.env.ADMIN_RECUPERACAO_CHAVE.length<32)set('ADMIN_RECUPERACAO_CHAVE',crypto.randomBytes(32).toString('base64url')); // Verifica condição antes de executar.
    fs.writeFileSync(arquivo,texto,{mode:0o600}); // Completa instrução do bloco.
    console.log('Administrador atualizado no banco. Reinicie a aplicação.'); // Registra mensagem no terminal.
  } finally { await sequelize.close(); } // Executa limpeza da operação.
} // Encerra estrutura de código.
main().catch(e=>{console.error('Falha ao configurar administrador:',e.name,e.parent?.code || (e.name==='Error'?e.message:''));process.exitCode=1;}); // Registra mensagem no terminal.
