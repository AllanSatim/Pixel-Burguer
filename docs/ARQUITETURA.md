# Arquitetura

`app.js` inicia Express, EJS, middlewares, recursos estáticos e rotas. O fluxo é rota → controller → model/repositório → Sequelize → MySQL. As views EJS e partials ficam em `src/views`; `public` é a única fonte dos recursos visuais. As URLs `.html` continuam redirecionando e `/assets/...` utiliza a pasta pública atual. Não se serve `.env`, código de servidor ou o SQL pela pasta estática.

A conexão única está em `src/config/db.js`. As nove entidades e seis relacionamentos estão em `src/models/entities/index.js`. `Produto`, `Categoria`, `Pedido`, `Usuario` e `Financeiro` são repositórios com operações reais do ORM. A autenticação administrativa e recuperação consultam os models correspondentes em `authController`. Não há consultas manuais de `mysql2` no código ativo; o driver é mantido como dependência do Sequelize. O contato é uma funcionalidade de demonstração em memória e não representa uma tabela do MySQL.

A tela `/catalogo-admin` usa EJS, partials e CSS isolado. O upload de imagens utiliza `src/routes/imagens.js` e `src/controllers/imagemController.js`; o caminho é gravado pela API de produtos. Operações administrativas exigem sessão admin e token CSRF. Sessões em memória não são compartilhadas entre instâncias; publicação com mais de uma instância exige um armazenamento de sessões adequado.

Veja README, MODELO_DADOS, API e TESTES para detalhes.

## Convenção de comentários

Os arquivos JavaScript, EJS, CSS e SQL possuem comentários de leitura junto às instruções. Comentários EJS (`<%# ... %>`) não aparecem no HTML. Os manifestos JSON (`package.json`, `package-lock.json` e `src/utils/catalogo-referencia.json`) devem permanecer JSON válido; não suportam comentários. O primeiro define scripts e dependências, o segundo fixa versões e integridades, e o terceiro descreve o catálogo de referência. `.env.example` contém nomes de variáveis, sem valores secretos. Recursos gráficos e dependências de terceiros não fazem parte do código comentado.
