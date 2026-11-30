# Guia de testes e diagnóstico

## Revalidação da versão 2.2.0

- Node.js v22.16.0; testes de cardápio e segurança sem dependências externas: **17 aprovados, 0 falhas**. O registro desta execução está em `RESULTADOS_TESTES.txt`.
- `node --check`: todos os arquivos JavaScript foram analisados sem erro.
- Comparação de AST com Acorn: instruções e literais dos JS preservados durante a inclusão de comentários. Alterações posteriores deliberadas: caminho de import do teste movido e aliases estáticos do Express.
- Comparação estrutural CSS com PostCSS: seletores, propriedades, valores e ordem preservados. Templates EJS: conteúdo original comparado excluindo comentários. SQL: comandos e dados iguais após retirar comentários. Imagens duplicadas: conteúdo idêntico confirmado; nomes Unicode preservados.
- Instalação `npm ci --offline`: bloqueada por pacote ausente no cache (wrappy). Testes que dependem de Express, EJS, bcryptjs e MySQL não foram executados. Não há validação de navegador ou deploy nesta revisão.

## Executar localmente

```sh
npm ci
npm test
npm start
```

Configure `.env` e o banco preparado pela equipe antes de iniciar. Se npm ci falhar, conferir rede e versão do Node; não apagar o lockfile automaticamente. Não executar o SQL original sobre dados importantes.

Para rodar somente os testes independentes de bibliotecas externas:

```sh
node --test tests/seguranca.test.js tests/auth-seguranca.test.js tests/cardapioController.test.js
```

| Arquivo | Objetivo |
|---|---|
| `tests/cardapioController.test.js` | CRUD, validação e respostas com Model falso. |
| `tests/auth-seguranca.test.js` | Conta, sessão, recuperação e privacidade com dependências simuladas. |
| `tests/seguranca.test.js` | CSRF, limite, sessão, permissões e Scrypt. |
| `tests/bcrypt.test.js` | Hash bcrypt e verificação real. |
| `tests/seguranca-http.test.js` | Proteção HTTP com Express. |
| `tests/views-ejs.test.js` | Renderização, escape, navegação e rotas protegidas. |
| `tests/financeiro.test.js` | Cálculos e operações financeiras. |

## Testes manuais a registrar

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Abrir `/admin` sem sessão | Redireciona para login | Print aba anônima |
| Login, logout e cadastro | Conta válida, sessão encerrada, hash no banco | Resultado sem expor senha |
| Cliente tenta abrir financeiro | Acesso negado | Status HTTP |
| Conta A consulta histórico após logout/login | Somente pedidos da conta A | Dois usuários fictícios |
| Criar, listar, editar e excluir duas entidades | Persistência no MySQL | Demonstração CRUD |
| Alterar status e disponibilidade | Sem recarregar | Dois prints Network |
| Servidor desligado | Erro tratado na interface | Print |
| Login repetidamente incorreto | Limite aplicado | Status 429 |
| POST sem CSRF | Acesso negado | Status 403 |
| Abrir páginas e recursos | Nenhum erro de CSS, JS ou imagens | Console e navegação |
| Comparar `/images/` e `/assets/images/` | Mesma imagem | Duas respostas HTTP |
| Deploy e usuário de teste | URL pública funciona em aba anônima | URL real |

Atualizar a auditoria, README e DER após Sequelize. Não incluir credenciais, cookies, dados pessoais ou prints fabricados.
