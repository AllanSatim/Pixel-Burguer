# Pixel Burguer — MVC + Sequelize

Sistema web acadêmico de hamburgueria temática, com interface gamer, cardápio, pedidos por mesa, gestão de produtos, estoque, histórico e financeiro.

**Stack:** Node.js, Express, EJS, Sequelize 6 e MySQL 8.0.34.

## Como rodar no computador que já tem o banco

1. Abra a pasta do projeto no VS Code.
2. Configure o arquivo `.env` na raiz (ao lado de `package.json`), usando `.env.example` como referência. Confira `DB_HOST=localhost`, `DB_PORT=3306`, `DB_USER=root`, `DB_NAME=pixel_burguer` e a sua própria `DB_PASSWORD`. Preserve os nomes e valores locais das demais variáveis. O valor de `ADMIN_SENHA_HASH`, se presente, deve estar em uma única linha.
3. Use Node.js 20 ou superior.
4. Execute no terminal:

```bash
npm ci
npm test
npm run test:db
npm start
```

`npm ci` instala as dependências registradas em `package-lock.json`, incluindo Sequelize.

Abra http://localhost:3000 e http://localhost:3000/api/status. O campo `banco` deve ser `online`. Se já houver outro processo na porta 3000, encerre o projeto antigo ou altere `PORT` no `.env`.

**Para um banco existente, não reimporte o SQL.** O ORM utiliza o banco existente; não há `sync({force:true})`, `sync({alter:true})` ou criação automática de tabelas. O teste `test:db` lê as nove tabelas, verifica consultas do catálogo, pedidos e financeiro, e demonstra CRUD e relações em uma transação revertida. IDs AUTO_INCREMENT podem avançar mesmo após rollback.

### Instalação nova (outro computador)

Instale MySQL 8.0.34 e importe `database.sql` somente em um banco vazio. O arquivo contém as nove tabelas e o catálogo (46 produtos, seis categorias), sem contas, protocolos nem pedidos privados. Não possui `DROP TABLE`/`DROP DATABASE`; não execute por cima de um banco existente. Copie `.env.example` para `.env`, preencha credenciais locais e rode `npm ci`.

Para criar ou trocar a senha administrativa, execute `node definir-admin.js` em um terminal privado e siga as instruções. O script grava o hash bcrypt no banco e configura segredos locais se ainda estiverem vazios. A senha digitada fica visível no terminal; não compartilhe a tela. Se o admin já funciona, não precisa redefinir. As senhas do MySQL e do administrador do site são diferentes.

## Funcionalidades

- Cardápio e Kids consultam produtos e disponibilidade; pedidos são recalculados no servidor.
- Painel administrativo: pedidos, mudança de status, estoque, financeiro e histórico.
- CRUD completo de produtos e categorias: entre como administrador e acesse **Cadastrar produtos** (`/catalogo-admin`). A tela permite criar, listar, editar e excluir registros, selecionar a categoria e enviar uma foto JPG, PNG ou WEBP de até 5 MB. As imagens ficam em `public/images/uploads/`; o banco guarda o caminho na coluna `produtos.imagem`. Produtos/categorias com vínculos não são apagados indevidamente (HTTP 409).
- Cadastro, login de conta, check-in de visitante, login admin, logout e rotas protegidas.
- Contato é uma demonstração temporária em memória (sem envio de e-mail). Pix é simulado. Esses dois recursos não devem ser apresentados como integrações reais.

## Cadastro e imagens

No menu administrativo, selecione **Cadastrar produtos**. Informe nome, preço, descrição, categoria, disponibilidade e uma foto do computador. Clique em Salvar produto; a imagem é enviada por HTTP, armazenada no servidor e seu caminho é persistido pelo Sequelize. Os produtos aparecem no cardápio correspondente ao abrir ou atualizar a página (a categoria Kids aparece em `/kids`). A edição mantém a foto se não for selecionada outra.

O upload exige sessão administrativa e CSRF, limita o tamanho a 5 MB, verifica assinaturas básicas do formato e gera nome aleatório. Não aceita SVG, HTML ou executáveis. Não faz decodificação integral da imagem. Arquivos de imagens substituídas ou de cadastros não concluídos podem ficar no disco; a limpeza deve conferir as referências no banco antes de remover arquivos. Ao transferir o projeto para outro computador, copie também `public/images/uploads/` e o banco, se desejar preservar as fotos cadastradas.

## Arquitetura

```text
Pixel-Burguer/
├── app.js
├── src/
│   ├── config/            # conexão Sequelize/MySQL
│   ├── routes/            # rotas Express
│   ├── controllers/       # validação e respostas
│   ├── models/            # operações do ORM
│   │   └── entities/      # nove entidades e associações
│   ├── middlewares/       # sessão, autenticação, CSRF
│   ├── utils/             # senhas e regras financeiras
│   └── views/             # páginas EJS + partials
├── public/                # CSS, JS, imagens
├── tests/                 # testes unitários e HTTP isolado
├── scripts/               # verificação real do banco
├── docs/
├── database.sql
├── .env.example
└── package.json
```

Fluxo: navegador → rota Express → controller → model/repositório Sequelize → MySQL → JSON/EJS. O driver `mysql2` continua como dependência interna do Sequelize, não como segunda conexão direta. Veja [modelo de dados e DER](docs/MODELO_DADOS.md) e [rotas da API](docs/API.md).

## Modelo de dados / DER

```mermaid
erDiagram
    CATEGORIAS ||--o{ PRODUTOS : classifica
    CATEGORIAS ||--o{ ITENS_CARDAPIO : classifica
    USUARIOS o|--o{ PEDIDOS : realiza
    PRODUTOS o|--o{ PEDIDOS : legado
    PEDIDOS ||--o{ PEDIDO_ITENS : contem
    PRODUTOS ||--o{ PEDIDO_ITENS : compoe
    CATEGORIAS { int id PK }
    PRODUTOS { int id PK
        int categoria_id FK }
    USUARIOS { int id PK }
    PEDIDOS { int id PK
        int usuario_id FK
        int produto_id FK }
    PEDIDO_ITENS { int id PK
        int pedido_id FK
        int produto_id FK }
    ITENS_CARDAPIO { int id PK
        int categoria_id FK }
    DESPESAS_FINANCEIRAS { int id PK }
    ADMIN_CREDENCIAIS { string usuario_admin PK }
    RECUPERACAO_SENHA_ADMIN { int id PK
        string protocolo UK }
```

Relação principal para apresentar: Categoria 1:N Produto. Uma categoria contém vários produtos, e cada produto referencia uma categoria. `hasMany`, `belongsTo` e `include` implementam isso no ORM. O banco tem outras cinco relações de chave estrangeira. Os modelos administrativos são independentes no dump (não inventamos uma FK que não existe).

## AJAX (C4)

1. Em `/estoque`, altere Disponível/Esgotado: `PUT /api/cardapio/:id` via `fetch`.
2. Em `/admin`, mude o status de um pedido: `PATCH /api/pedidos/:id/status` via `fetch`.

Também há consulta do catálogo e CRUD administrativo sem recarregar a página. Antes da entrega, abra F12 → Network → Fetch/XHR e capture os dois exemplos com resposta e status. Teste erro desligando o servidor. Não compartilhe cookies/tokens. 

## Testes, segurança e publicação

- `npm test`: testes unitários, renderização EJS, HTTP isolado, proteção e upload de arquivos. `npm run test:db`: teste de integração com MySQL em execução. Consulte [testes](docs/TESTES.md) e [checklist](docs/ENTREGA_PROFESSOR.md).
- Segurança: bcrypt, compatibilidade de leitura com hashes Scrypt antigos, CSRF, escape de dados, limite de requisições, controle de sessão e acesso administrativo. A lista oficial completa de 12 itens do professor não foi fornecida; conferir no AVA. A auditoria não é certificação de segurança.
- Deploy: escolha hospedagem Node.js e banco MySQL persistente, importe o schema em banco vazio, configure variáveis de ambiente privadamente, use `npm ci` e `npm start`, configure HTTPS e `NODE_ENV=production`, `APP_ORIGIN` e `TRUST_PROXY=1` apenas se houver proxy confiável. Sessões e limites ainda são em memória, então use uma única instância para o trabalho acadêmico. O armazenamento de imagens deve ser persistente e incluído no backup; sessões e contato em memória não sobrevivem ao reinício.
- **URL pública:** preencher após deploy real.
- **Usuário de teste:** preencher com conta fictícia; senha deve ir ao professor privadamente.
- **Integrantes e papéis:** a equipe deve preencher os nomes e contribuições reais, e cada integrante deve fazer os próprios commits no repositório já existente.

## Variáveis de ambiente

Veja `.env.example`. DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, DB_TIMEZONE, DB_LOG_SQL, PORT, ADMIN_USER, ADMIN_SENHA_HASH (fallback legado), SESSION_SECRET, ADMIN_RECUPERACAO_EMAILS, ADMIN_RECUPERACAO_CHAVE, NODE_ENV, TRUST_PROXY, APP_ORIGIN. Nenhum segredo real deve ser commitado. Rotacione credenciais eventualmente compartilhadas; não reutilize os exemplos em produção.

## Créditos e auxílio de IA

Desenvolvimento: grupo Pixel Burguer, com auxílio do ChatGPT na implementação do Sequelize, catálogo administrativo, comentários, testes e documentação. Cada integrante é responsável por revisar, explicar e registrar suas contribuições reais. Ver [guia de apresentação](docs/SEQUELIZE_APRESENTACAO.md). Documentação técnica de referência: https://sequelize.org/docs/v6/ e https://expressjs.com/ . Recursos gráficos existentes foram preservados; a equipe deve confirmar suas licenças e atribuições.
