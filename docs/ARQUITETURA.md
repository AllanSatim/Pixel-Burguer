# Arquitetura e organização

## Visão geral

Pixel Burguer é um sistema MVC de hamburgueria gamer. Express recebe requisições; as rotas aplicam permissões; controllers validam dados e coordenam regras; Models acessam MySQL; EJS gera HTML; o JavaScript no navegador usa fetch para atualizar a interface sem recarregar.

```mermaid
flowchart LR
    U[Navegador] --> R[Express e rotas]
    R --> S[Middlewares de segurança]
    S --> C[Controllers]
    C --> M[Models MySQL2]
    M --> B[(MySQL)]
    S --> V[Views EJS e partials]
    V --> U
    C -->|JSON| U
```

## Mapa de arquivos ativos

| Caminho | Responsabilidade |
|---|---|
| `app.js` | Inicialização, rotas, recursos estáticos e tratamento de erros. |
| `config/db.js` | Pool utilizado pelos Models MySQL. Há também pool em `app.js`; unificar na migração Sequelize. |
| `config/pix.js` | Configurações do Pix demonstrativo. |
| `routes/paginas.js` | Renderização EJS, redirecionamentos antigos e proteção das páginas. |
| `routes/auth.js` / `controllers/authController.js` | Login, cadastro, logout e recuperação administrativa. |
| `routes/cardapio.js` / `controllers/cardapioController.js` | CRUD de produtos, leituras públicas e escritas administrativas. |
| `routes/pedidos.js` / `controllers/pedidoController.js` | Pedidos, histórico, validação e operações administrativas. |
| `routes/financeiro.js` / `controllers/financeiroController.js` | Resumo e despesas financeiras. |
| `routes/contato.js` / `controllers/contatoController.js` | Contato em memória; ainda não montado em app.js. |
| `middlewares/auth.js` | Permissões de visitante, cliente e admin. |
| `middlewares/sessao.js` | Cookie assinado, sessão e renovação de identidade. |
| `middlewares/seguranca.js` | CSRF, cabeçalhos e limites de requisições. |
| `utils/senhas.js` | bcrypt e compatibilidade Scrypt. |
| `utils/financeiro.js` | Cálculos, datas e validações financeiras. |
| `models/Usuario.js`, `Produto.js`, `Pedido.js` | Fachadas para os Models MySQL, pontos de integração com o futuro ORM. |
| `models/*Mysql.js`, `UsuarioOriginal.js`, `Financeiro.js` | Persistência, SQL e transações. |
| `models/*Memoria.js` | Alternativas de armazenamento em memória, preservadas para testes/legado; não substituir Models ativos sem coordenação. |
| `models/catalogo.json` | Dados de catálogo; não é o schema do MySQL. |
| `views/*.ejs` | 18 telas renderizadas no servidor. |
| `views/partials/` | Nove componentes reutilizáveis (head, menus, footer, CSRF etc.). |
| `public/js/` | Interatividade do navegador; não é executada pelo EJS. |
| `public/css/` | Estilos ativos; ordem das regras mantida para preservar a cascata. |
| `public/images/` | Imagens e ícones únicos. |
| `tests/` | Todos os testes automatizados. |
| `docs/` | Documentação e registros de testes. |
| `database.sql`, `migrations/` | SQL original comentado; incompleto, sob responsabilidade da equipe de dados. |
| `definir-admin.js` | Ferramenta local de configuração de administrador. |
| `legacy/` | Controller alternativo e recursos CSS/JS antigos; não importar no MVC ativo. |

## Fluxo de uma compra

1. O cliente acessa `/cardapio`; Express renderiza a view com os componentes EJS.
2. `public/js/cardapio.js` consulta a API e mantém o carrinho no navegador.
3. `public/js/pedido.js` usa `pixelFetch` ao enviar o pedido. A sessão e o token CSRF são validados no servidor.
4. O controller recalcula os valores e consulta o Model. O Model grava pedido e itens em transação, quando o schema é compatível.
5. O administrador consulta os pedidos e atualiza o status via AJAX. O cliente consulta seu próprio histórico.

## Convenções de manutenção

- Rotas definem método, caminho e autorização. Controllers validam a entrada e coordenam a regra. Models persistem dados.
- Novos formulários POST incluem `partials/csrf-field`; novas escritas AJAX usam `pixelFetch`.
- Comentários de código curtos: até três palavras, no final da linha da instrução sempre que permitido pela sintaxe. Preferir intenção, não repetir mecanicamente o nome da variável. Strings, consultas SQL dentro de strings JS, valores CSS multilinha e JSON não devem receber comentários que alterem o conteúdo.
- Nomes de arquivo, imports ativos e contratos públicos dos Models devem ser preservados até que toda a equipe combine uma mudança.
- Não reutilizar CSS ou JavaScript de `legacy/` em páginas novas. URLs antigas `/assets/images/` continuam apontando para a cópia única; `/assets/css/` e `/assets/js/` são mantidas por compatibilidade.
- Não alterar a ordem dos seletores CSS sem comparar as telas. A subdivisão futura da folha extensa deve ser feita após teste visual.

## Arquivos sem sintaxe de comentários

`package.json` declara nome, versão, scripts, versão mínima do Node e dependências. `package-lock.json` registra a árvore de dependências e integridades para instalação reproduzível. `models/catalogo.json` contém os dados de catálogo; manter JSON válido, sem comentários. As imagens JPG/PNG são arquivos binários e não devem receber texto de comentário.
