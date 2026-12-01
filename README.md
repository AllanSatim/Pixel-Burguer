# Pixel Burguer — Projeto Experiência Aplicada

Sistema web de hamburgueria gamer para pedidos na mesa, gerenciamento administrativo, disponibilidade de produtos e acompanhamento financeiro. Versão 2.2.0: EJS, segurança, comentários curtos, organização e documentação.

## Entrega acadêmica

- Integrantes e papéis: **preencher pelo grupo com os nomes reais**.
- URL pública: **pendente de publicação**.
- Usuário de teste: **criar após a integração do banco**. Enviar a senha ao professor por canal privado, nunca no README.
- Documento de visão e prazos dos checkpoints: confirmar com o grupo/AVA.

## Tecnologias e estrutura

Node.js (20+), Express, EJS, HTML/CSS/JavaScript, fetch, MySQL/MySQL2 e bcryptjs. O Sequelize será integrado pelo responsável por dados; esta versão não afirma cumprir o requisito de ORM.

```text
app.js                 # servidor e middlewares globais
routes/                # rotas de páginas, autenticação e APIs
controllers/           # regras de negócio e validação
models/                # acesso ao banco (preservado)
config/                # conexão MySQL
middlewares/           # autenticação, sessão, CSRF, limites, cabeçalhos
utils/senhas.js        # bcrypt e leitura de hashes Scrypt legados
views/                 # 18 views EJS
views/partials/        # 9 componentes compartilhados
public/                # JavaScript, CSS, imagens
legacy/                # código legado, fora do MVC ativo
migrations/            # migração financeira original
tests/                 # todos os testes automatizados
docs/                  # guias, auditoria e evidências
public/images/         # imagens únicas; URLs antigas compatíveis
```

## Instalação local

1. Instale Node.js 20 ou superior e MySQL. Abra no VS Code a pasta que contém `package.json`.
2. Execute `npm ci` (ou `npm install` se precisar atualizar o lockfile com o registro npm). O pacote bcryptjs é novo nesta versão.
3. Copie `.env.example` para `.env` (PowerShell: `Copy-Item .env.example .env`). Configure o banco **com suas próprias credenciais**. Se já possui um `.env` funcional, preserve-o e acrescente as variáveis necessárias. Não compartilhe esse arquivo.
4. Use o banco já preparado pela equipe. **Não execute `database.sql` em um banco com dados importantes:** o script original contém DROP DATABASE e não cria todas as tabelas utilizadas pelos Models. O responsável por dados deverá entregar as migrations/schema completos.
5. Configure o admin e o segredo de sessão. Para gerar um segredo aleatório: `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Copie o resultado para `SESSION_SECRET` no `.env`. Para recuperação, gere outro segredo independente com pelo menos 32 caracteres para `ADMIN_RECUPERACAO_CHAVE`, e configure `ADMIN_RECUPERACAO_EMAILS` (lista de e-mails autorizados separados por vírgula). Não há envio automático de e-mail; trata-se de recuperação interna.
6. O comando `node definir-admin.js` configura o hash no `.env`; consulte as instruções exibidas pelo próprio script. A senha administrativa cadastrada no banco, se existente, tem prioridade. Não cole uma senha real em um terminal compartilhado. A coluna `senha_hash` deve acomodar hashes atuais e legados (recomendado VARCHAR(255)).
7. Execute `npm start`. Abra http://localhost:3000. Consulte `/api/status` para verificar a conexão.
8. Execute `npm test` para testar a aplicação. Para a parte que não depende de bibliotecas externas: `node --test tests/seguranca.test.js tests/auth-seguranca.test.js tests/cardapioController.test.js`.

### Variáveis

Consulte `.env.example` para os nomes. `NODE_ENV=production` exige um `SESSION_SECRET` com no mínimo 32 caracteres e HTTPS para os cookies seguros. `APP_ORIGIN` deve ser a origem HTTPS exata, sem barra final (por exemplo, `https://seu-dominio.example`). `TRUST_PROXY=1` somente quando existir exatamente um proxy confiável à frente do servidor que sobrescreva os cabeçalhos encaminhados. Não use essa opção em um servidor diretamente exposto.

## Funcionalidades e demonstração

- Cliente: cardápio, Kids, carrinho, check-in por mesa, cadastro, login com conta, pedidos e histórico individual.
- Admin: fila de pedidos, mudanças de status, exclusão, estoque (disponibilidade) e financeiro.
- CRUD de produtos: GET/POST/PUT/DELETE em `/api/cardapio` (escritas administrativas). CRUD de pedidos: POST, GET, PATCH de status e DELETE. O cadastro/edição/exclusão de produtos pela interface completa ainda precisa ser demonstrado ou complementado. As operações dependem de um schema MySQL compatível.
- Pix demonstrativo, não constitui pagamento real. O formulário de contato não está integrado à API no app original; não é apresentado como funcionalidade validada.

### Duas funções AJAX (C4)

1. Painel administrativo: mudar o status de um pedido sem recarregar (`PATCH /api/pedidos/:id/status`, `public/js/admin.js`).
2. Estoque: alterar disponibilidade sem recarregar (`PUT /api/cardapio/:id`, `public/js/estoque.js`).

As chamadas usam `pixelFetch`, um wrapper do `fetch` nativo que acrescenta o token CSRF nas escritas. Na apresentação, abrir DevTools → Network → Fetch/XHR, executar as duas ações e capturar prints mostrando método, status e ausência de nova navegação. Também testar servidor desligado e mensagem de erro. **Prints reais pendentes**: não foram fabricados sem a aplicação rodando.

## Modelo de dados

Consulte [modelo de dados de referência](docs/MODELO_DADOS.md). O diagrama é uma proposta baseada nos contratos atuais, não um DER de um schema validado. O responsável por dados deverá atualizar o diagrama após integrar Sequelize.

## Segurança e auditoria (C6)

Consulte [auditoria de segurança](docs/AUDITORIA_SEGURANCA.md) e [guia de integração](docs/INTEGRACAO_EQUIPE.md). O checklist de 12 itens é preliminar: o slide do professor exibe apenas 5 itens oficiais numerados, e os demais precisam ser conferidos com a lista oficial. Foram executados 17 testes locais sem dependências externas; testes com EJS, bcryptjs, Express e MySQL ainda requerem o ambiente completo.

## Deploy (C7) e Git

- Após integrar Sequelize e validar o banco, publicar em uma hospedagem Node.js com MySQL persistente e HTTPS. Configurar variáveis secretas na hospedagem, não em arquivos públicos.
- Esta versão armazena sessões, limites por IP e autorizações de recuperação em memória. Utilizar apenas uma instância durante a demonstração; reinícios encerram sessões. Para uso real/múltiplas instâncias, migrar para armazenamento compartilhado e aplicar limites distribuídos.
- Testar a URL pública em aba anônima; criar dados fictícios e usuário de teste. Atualizar README com URL, integrantes e evidências. Registrar commits próprios de cada integrante; verificar histórico e prazos. Não afirmar que o ZIP prova commits ou entregas realizadas.
- Executar `npm audit` após instalar as dependências; avaliar alertas sem executar correções incompatíveis às cegas.
- Respeitar a orientação do professor: sem commits nas 24 horas anteriores à apresentação.

## Guias complementares

- [Documento de visão (C1)](docs/VISAO.md) — proposta para a equipe validar.
- [Arquitetura e mapa de arquivos](docs/ARQUITETURA.md) — organização MVC, fluxo de requisições e responsabilidades.
- [Referência de rotas](docs/API.md) — endpoints, permissões e CSRF.
- [Guia de demonstração e checkpoints](docs/ENTREGA_PROFESSOR.md) — evidências reais a coletar, roteiro e pendências.
- [Guia de testes](docs/TESTES.md) — execução, cenários manuais e diagnóstico.
- [Histórico de mudanças](docs/CHANGELOG.md) — alterações, compatibilidade e limites.
- [Notas técnicas preservadas](docs/NOTAS_CODIGO.md) — comentários explicativos longos da versão anterior.

## Uso de terceiros e IA

A revisão dos comentários, organização e documentação também recebeu auxílio de IA. As dependências Node.js estão declaradas em `package.json`. A interface original importa Google Fonts e Font Awesome; os integrantes devem registrar a origem e licença dos demais recursos de terceiros, inclusive imagens. A migração EJS, as alterações de segurança, testes e documentação receberam auxílio de ChatGPT (OpenAI). O grupo deve revisar, executar e saber explicar cada trecho; a contribuição de cada aluno deve ser registrada em commits reais.

## Evidências de AJAX (C4)

### Teste 1 - Status do pedido
![Teste de pedidos](docs/evidencias/ajax-pedidos.png)
![Payload do pedido](docs/evidencias/ajax-pedidos-status.png)

PATCH /api/pedidos/7/status, 200 OK. Payload `{"status":"Em Preparo"}`. O pedido mudou de coluna sem recarregar a página.

### Teste 2 - Disponibilidade do produto
![Teste de estoque](docs/evidencias/ajax-estoque.png)
![Payload do estoque](docs/evidencias/ajax-estoque-status.png)

PUT /api/cardapio/4, 200 OK. Payload com `disponivel: false`. A interface marcou o Trufado Artesanal como esgotado sem recarregar a página.

### Teste de falha - servidor desligado
![Teste de falha](docs/evidencias/ajax-falha.png)

Com o servidor parado, a requisição falhou (`(failed)` no Network) e a tela exibiu "Falha ao alterar disponibilidade: Failed to fetch", sem aparentar sucesso.

### Teste complementar - Consulta do cardápio
![Consulta do cardápio](docs/evidencias/ajax-cardapio.png)

GET /api/cardapio, 200 OK, com a lista de produtos em JSON.