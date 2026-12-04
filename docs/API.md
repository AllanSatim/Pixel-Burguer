# Referência das rotas

Base local: `http://localhost:3000`. APIs devolvem JSON; formulários de autenticação podem devolver HTML ou redirecionamentos. Mutações exigem CSRF, além das permissões descritas. Respostas e códigos exatos devem ser conferidos nos controllers.

| Método | Caminho | Acesso / função |
|---|---|---|
| GET | `/api/status` | Público; status da API e conexão. |
| GET | `/api/auth/me` | Consulta a identidade atual, sem hash. |
| POST | `/auth/cliente` | Check-in por mesa; limitado. |
| POST | `/auth/conta` | Login por e-mail/senha; limitado. |
| POST | `/auth/admin` | Login administrativo; limitado. |
| POST | `/auth/cadastro` | Cadastro; limitado. |
| POST | `/auth/recuperar-senha` | Início da recuperação. |
| POST | `/auth/recuperar-senha/autorizar` | Autoriza recuperação interna. |
| POST | `/auth/recuperar-senha/redefinir` | Redefine senha administrativa. |
| GET / POST | `/redefinir-senha/:token` | Link legado desativado; encaminha ao fluxo de recuperação atual. |
| POST | `/auth/logout` | Encerra sessão; GET rejeitado (405). |
| GET | `/api/cardapio` | Lista produtos. |
| GET | `/api/cardapio/:id` | Consulta produto. |
| POST | `/api/cardapio` | Admin cria produto. |
| PUT | `/api/cardapio/:id` | Admin atualiza produto/disponibilidade. |
| DELETE | `/api/cardapio/:id` | Admin exclui produto. |
| POST | `/api/imagens` | Admin; corpo binário JPG/PNG/WEBP, até 5 MB; devolve `{ imagem: "/images/uploads/…" }` com HTTP 201. |
| GET | `/api/categorias` | Público, lista categorias. |
| GET | `/api/categorias/:id` | Público, consulta categoria. |
| POST | `/api/categorias` | Admin cria categoria. |
| PUT | `/api/categorias/:id` | Admin atualiza categoria. |
| DELETE | `/api/categorias/:id` | Admin exclui categoria sem vínculos. |
| POST | `/api/contato` | Público com CSRF e limite de tentativas; registro temporário. |
| GET | `/api/contato` | Admin lista mensagens temporárias. |
| GET | `/api/pedidos/meus` | Autenticado; histórico do próprio identificador. |
| GET | `/api/pedidos` | Admin lista pedidos. |
| GET | `/api/pedidos/:id` | Admin consulta pedido. |
| POST | `/api/pedidos` | Autenticado cria pedido; total recalculado. |
| PATCH | `/api/pedidos/:id/status` | Admin altera status. |
| DELETE | `/api/pedidos/:id` | Admin exclui pedido. |
| GET | `/api/financeiro/resumo` | Admin consulta resumo. |
| POST | `/api/financeiro/despesas` | Admin cadastra despesa. |
| DELETE | `/api/financeiro/despesas/:id` | Admin exclui despesa. |

`/api/produtos` é alias de `/api/cardapio`. As rotas de contato estão montadas e mantêm até 1.000 mensagens em memória; não enviam e-mail nem persistem após reinício.

## Páginas

Públicas: `/`, `/sobre`, `/contato`, `/cardapio`, `/kids`, `/login`, `/cadastro`, `/recuperar-senha`. Autenticadas: `/pedido`, `/perfil`. Admin: `/admin`, `/estoque`, `/historico`, `/financeiro`, `/catalogo-admin`. URLs `.html` redirecionam para as rotas equivalentes.

## AJAX e segurança

- `public/js/seguranca.js` fornece `pixelFetch`: acrescenta o token CSRF obtido da meta tag para métodos de escrita.
- Não confiar no ID de cliente, preço ou permissão recebido do navegador. O servidor obtém identidade da sessão e consulta os valores do banco.
- Em caso de 401/403, revisar autenticação, permissão e token; 429 indica limite de tentativas; não desabilitar proteções para fazer testes passarem.
- No deploy, usar HTTPS e configurar `APP_ORIGIN` conforme o README.

## Upload de produto

O cliente envia a foto por `pixelFetch` com o tipo MIME da imagem e o token CSRF. O servidor valida assinatura e tamanho, grava o arquivo em `public/images/uploads/` e retorna o caminho. Em seguida, `POST /api/produtos` ou `PUT /api/produtos/:id` grava o caminho no model Produto. Status 403: acesso negado; 413: tamanho excedido; 415: formato não aceito.
