# Notas técnicas preservadas

Comentários longos da versão anterior, reunidos aqui para manter contexto sem sobrecarregar os comentários de até três palavras no código. Algumas notas são históricas e podem mencionar HTML ou caminhos antigos. Consultar o código ativo e o README para a versão atual.

## `app.js`

> Motor de templates EJS: renderiza as views e seus componentes no servidor.

> Configure somente quando houver um proxy confiável que sobrescreva os cabeçalhos.

> As páginas são servidas pelas rotas MVC, após a validação de sessão.

## `controllers/authController.js`

> Conta cadastrada: usa o ID persistente retornado pelo Model, sem alterar seu contrato.

## `database.sql`

> Apaga o banco se já existir e cria de novo

## `legacy/assets/css/style.css`

> * Folha única do site: reúne estrutura compartilhada, componentes e regras
>  * específicas de cada tela. As regras mais abaixo podem ajustar as anteriores;
>  * o bloco final da paleta define as cores visuais ativas em todo o site.

> --- CSS Variables & Design Tokens Gamer / High-Tech ---

> ==========================================================================
>    BURGUER EXPRESS — CENTRAL ADMINISTRATIVA
>    Styles for admin.html
>    ==========================================================================

> Modo de coluna única focada (quando um status específico é selecionado)

> ==========================================================================
>    BURGUER EXPRESS — CADASTRO
>    Styles for cadastro.html
>    ==========================================================================

> ==========================================================================
>    BURGUER EXPRESS — CARDÁPIO COMPLETO
>    Styles for cardapio.html
>    ==========================================================================

> ==========================================================================
>    BURGUER EXPRESS — CONTATO
>    Styles for contato.html
>    ==========================================================================

> ==========================================================================
>    BURGUER EXPRESS — INÍCIO (TELA PRINCIPAL)
>    Styles for index.html (Atendente Virtual para Lanchonete Física)
>    ==========================================================================

> ==========================================================================
>    BURGUER EXPRESS — GAMER & HIGH-TECH LOGIN
>    Styles for login.html (Check-in de Mesa do Cliente & Admin com Senha)
>    ==========================================================================

> ==========================================================================
>    BURGUER EXPRESS — PEDIDO NA MESA (ATENDENTE VIRTUAL LOCAL)
>    Styles for pedido.html
>    ==========================================================================

> ==========================================================================
>    BURGUER EXPRESS — RECUPERAÇÃO DE SENHA
>    Styles for recuperar-senha.html
>    ==========================================================================

> ==========================================================================
>    BURGUER EXPRESS — SOBRE
>    Styles for sobre.html
>    ==========================================================================

> * Segunda camada da folha consolidada: tokens, componentes e telas reunidos
>  * do antigo style.css. Ela vem depois das regras originalmente separadas para
>  * que a cascata aplique o tema global mais recente.

> ==========================================================================
>    PIXEL BURGUER — ESTILOS COMPARTILHADOS
>    Arquivo Unificado de Estilos (100% Puro HTML5 & CSS3 - Zero JavaScript)
>    Hamburgueria Gamer, Geek Lounge & Atendente Virtual
>    ==========================================================================

> Grafite, ameixa e cobre criam um clima gamer sem neon dominante.

> Cores Neon & Tech Primárias (Sem amarelo nos botões principais!)

> ==========================================================================
>    3. ESTRUTURA GERAL (LAYOUT SHELL: SIDEBAR & HEADER)
>    ==========================================================================

> ==========================================================================
>    4. COMPONENTES COMPARTILHADOS (BOTÕES, FORMS, CARDS, ALERTAS)
>    ==========================================================================

> ==========================================================================
>    5. TELA DE INÍCIO (HERO & DESTAQUES GAMER)
>    ==========================================================================

> ==========================================================================
>    7. TELA DE PEDIDO (CHECKOUT NO SALÃO)
>    ==========================================================================

> ==========================================================================
>    8. TELA DE LOGIN GAMER (CLIENTE NA MESA SEM SENHA & ADMIN COM SENHA)
>    ==========================================================================

> Alternador de Modos de Login (Abas em Puro CSS com Radios Ocultos)

> ==========================================================================
>    9. PAINEL DO ADMINISTRADOR (HUD GAMER & COMANDO DA COZINHA)
>    ==========================================================================

> ==========================================================================
>    SISTEMA DE FILTRAGEM PURO CSS DO KANBAN (SEM JAVASCRIPT!)
>    - Todos: Exibe as 4 colunas em grid
>    - Recebidos: Exibe apenas recebidos
>    - Em preparo: Exibe apenas preparo
>    - Prontos: Exibe apenas prontos
>    - Encerrados: Exibe apenas encerrados
>    ==========================================================================

> ==========================================================================
>    10. PÁGINAS ADICIONAIS: SOBRE, CONTATO, CADASTRO, RECUPERAR SENHA
>    ==========================================================================

> * Tema ativo: azul gamer moderado, vermelho como acento e fundos grafite.
>  * Este bloco fica no fim intencionalmente para ajustar os componentes
>  * compartilhados e as regras antigas das telas com a mesma paleta.

> ==========================================================================
>    RESPONSIVIDADE FINAL — DESKTOP, TABLET E CELULAR
>    ==========================================================================

> ==========================================================================
>    TEMA GAMER ORIGINAL — preservado e aplicado após os estilos base
>    ==========================================================================

> ============================================================================
>    PIXEL BURGUER — TEMA ARCADE & GOURMET / 2026
>    ============================================================================
>    OBJETIVO: visual inspirado em jogos, mas sem excesso de neon ou animação.
>    COMO FUNCIONA: esta folha é carregada DEPOIS de style.css. Por isso, as
>    regras a seguir personalizam a estrutura das páginas existentes sem destruir
>    as classes e componentes do projeto original.
> 
>    MAPA DE CORES:
>    Grafite:    #10121B | plano de fundo, confortável em uso prolongado.
>    Carbono:    #1A1E2B | cards e superfícies.
>    Creme:      #F5F1E9 | títulos e textos importantes.
>    Cheddar:    #E6AE70 | ação principal e detalhes relacionados a comida.
>    Turquesa:   #80B6B6 | pequenos sinais gamer e foco do teclado.
>    Lilás:      #9890B7 | detalhes pontuais, nunca como fundo dominante.
>    ============================================================================

> 01 — Tokens: mude estes valores para alterar a identidade do site inteiro.

> 02 — Base: luz discreta e uma grade arcade quase imperceptível.

> 03 — Layout: menu lateral com personalidade arcade, sem poluição visual.

> 04 — Cabeçalho: superfície translúcida e botões de fácil localização.

> 05 — HERO: cenário de jogo em detalhes, hambúrguer como protagonista.

> 06 — Botões: cheddar nas ações comerciais e turquesa nos feedbacks de jogo.

> 07 — Cards: fundos neutros, uma borda iluminada apenas ao passar o mouse.

> 08 — Cardápio: navegação por categorias e barra de comanda.

> 09 — Banner inferior: destaque sem disputar atenção com os produtos.

> 10 — Formulários: contraste, conforto e foco visível para teclado.

> 11 — Admin: indicadores e colunas, diferenciados com cores de estado suaves.

> 12 — Novo feedback de carrinho: mensagem discreta criada via JavaScript.

> 13 — Responsividade: o layout vira coluna no tablet e lista no celular.

> 14 — Acessibilidade: evita movimento se o navegador solicitar redução.

> 15 — Ícones de segurança offline: símbolos simples como alternativa ao
>    Font Awesome hospedado na internet. Assim os principais controles continuam
>    identificáveis mesmo quando o usuário abre os arquivos sem conexão.

> Força o atributo HTML hidden a ter prioridade sobre as classes antigas
>    que definem display:flex ou display:grid para cards e seções.

> 16 — Carrinho em telas muito estreitas: linha quebra sem cortar o preço.

> ==========================================================================
>    ÁREA KIDS — componentes e estilos da página infantil e dos destaques
>    ==========================================================================

> ==========================================================================
>    ÁREA KIDS — estilo isolado do novo catálogo infantil.
>    Objetivo: mais lúdico que o restante do site, mantendo a paleta original.
>    =========================================================================

> Navegação: destaca a área Kids sem competir com as demais páginas.

> Hero: ilustração com emojis no próprio HTML, sem dependência de fotografias.

> Espaço da foto: será trocado por uma tag img, sem alterar o card.

> Home: faixa de destaque para levar visitantes à nova página.

> Futura imagem dos cards Kids: ocupa a mesma área da foto provisória.

> Link direto para a área infantil no filtro do cardápio.

## `legacy/assets/css/tema-gamer.css`

> ============================================================================
>    PIXEL BURGUER — TEMA ARCADE & GOURMET / 2026
>    ============================================================================
>    OBJETIVO: visual inspirado em jogos, mas sem excesso de neon ou animação.
>    COMO FUNCIONA: esta folha é carregada DEPOIS de style.css. Por isso, as
>    regras a seguir personalizam a estrutura das páginas existentes sem destruir
>    as classes e componentes do projeto original.
> 
>    MAPA DE CORES:
>    Grafite:    #10121B | plano de fundo, confortável em uso prolongado.
>    Carbono:    #1A1E2B | cards e superfícies.
>    Creme:      #F5F1E9 | títulos e textos importantes.
>    Cheddar:    #E6AE70 | ação principal e detalhes relacionados a comida.
>    Turquesa:   #80B6B6 | pequenos sinais gamer e foco do teclado.
>    Lilás:      #9890B7 | detalhes pontuais, nunca como fundo dominante.
>    ============================================================================

> 01 — Tokens: mude estes valores para alterar a identidade do site inteiro.

> 02 — Base: luz discreta e uma grade arcade quase imperceptível.

> 03 — Layout: menu lateral com personalidade arcade, sem poluição visual.

> 04 — Cabeçalho: superfície translúcida e botões de fácil localização.

> 05 — HERO: cenário de jogo em detalhes, hambúrguer como protagonista.

> 06 — Botões: cheddar nas ações comerciais e turquesa nos feedbacks de jogo.

> 07 — Cards: fundos neutros, uma borda iluminada apenas ao passar o mouse.

> 08 — Cardápio: navegação por categorias e barra de comanda.

> 09 — Banner inferior: destaque sem disputar atenção com os produtos.

> 10 — Formulários: contraste, conforto e foco visível para teclado.

> 11 — Admin: indicadores e colunas, diferenciados com cores de estado suaves.

> 12 — Novo feedback de carrinho: mensagem discreta criada via JavaScript.

> 13 — Responsividade: o layout vira coluna no tablet e lista no celular.

> 14 — Acessibilidade: evita movimento se o navegador solicitar redução.

> 15 — Ícones de segurança offline: símbolos simples como alternativa ao
>    Font Awesome hospedado na internet. Assim os principais controles continuam
>    identificáveis mesmo quando o usuário abre os arquivos sem conexão.

> Força o atributo HTML hidden a ter prioridade sobre as classes antigas
>    que definem display:flex ou display:grid para cards e seções.

> 16 — Carrinho em telas muito estreitas: linha quebra sem cortar o preço.

## `legacy/assets/js/admin.js`

> Sem uma coluna própria no HTML, os cancelados ficam

## `legacy/assets/js/estoque.js`

> Inicializa os produtos com os estados do HTML ou do armazenamento

## `legacy/assets/js/kids.js`

> Se o produto já estiver no carrinho, aumenta a quantidade

## `legacy/assets/js/login.js`

> O HTML informa que este login é apenas demonstrativo.

> Não envia a senha pela URL usando o método GET.

## `legacy/assets/js/pedido.js`

> Limpa somente o carrinho atual após salvar o pedido.

## `legacy/assets/js/sobre.js`

> Permite expandir ou recolher os textos dos cards da história.

## `legacy/controllers/cardapioController.js`

> Cria os handlers do cardápio recebendo o Model como dependência.

> Isso mantém as regras HTTP desacopladas da implementação de persistência.

> GET /api/cardapio: consulta a lista no Model e responde em JSON.

> GET /api/cardapio/:id: valida o ID antes de consultar o Model.

> POST /api/cardapio: valida e normaliza os campos antes de salvar.

> DELETE /api/cardapio/:id: pede ao Model para excluir o registro.

## `middlewares/seguranca.js`

> Janela fixa, por IP. Limite de memória e limpeza periódica; não usa X-Forwarded-For sem proxy confiável.

## `migrations/financeiro.sql`

> Executar UMA VEZ, após o responsável criar as tabelas-base pedidos,

> pedido_itens e produtos compatíveis com os Models. Não executa DROP.

> Se alguma coluna já existir, omitir somente o ALTER correspondente.

## `models/Financeiro.js`

> O SQL complementar deve ser aplicado após a criação das tabelas-base pelo responsável.

## `models/PedidoMysql.js`

> *
>  * Busca pedidos e seus itens em duas consultas, evitando uma linha duplicada
>  * por item e mantendo o formato esperado pelo painel administrativo.

## `public/css/financeiro.css`

> Dashboard financeira: usa a mesma paleta do painel gamer.

## `public/css/pixel-ui.css`

> Camada visual comum: carregada por último, preserva a arquitetura e a identidade Pixel.

> Home: banner principal amplo, seguido de um destaque Kids independente.

## `public/js/financeiro.js`

> Consome a API administrativa; todos os cálculos de valores são realizados no servidor.

## `public/js/seguranca.js`

> Inclui o token apenas nas requisições que alteram dados e são destinadas ao próprio site.

## `tests/auth-seguranca.test.js`

> Controller real com Models simulados. Não executa SQL nem altera dados reais.

## `tests/views-ejs.test.js`

> App isolado: não conecta ao MySQL. Simula somente a identidade que o middleware original fornece.

## `utils/financeiro.js`

> Regras de negócio independentes do Express e do banco de dados.

> Inclui intervalos sem vendas para que o gráfico represente todo o período.

## `utils/senhas.js`

> Compatibilidade com os hashes legados; não regrava a senha automaticamente.

