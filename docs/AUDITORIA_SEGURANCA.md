# Auditoria de segurança — Pixel Burguer 2.1.0

Referência: guia do professor `projeto-exemplo.pptx`, slides 8–10 e 13. O slide 9 identifica os itens oficiais 1 (bcrypt), 3 (dados escapados), 7 (dono do recurso), 9 (limite de login), 10 (segredos) e informa que o checklist completo possui 12 itens. Os outros sete abaixo são **propostas técnicas, não a transcrição oficial**. Conferir a lista completa no AVA/professor antes da entrega.

| Item | Teste / verificação | Resultado desta revisão | Correção / próximo passo |
|---|---|---|---|
| 1 · bcrypt (oficial) | Criar conta e verificar hash `$2b$12$...`, comparar senha correta/incorreta | Implementado; bcrypt real pendente de instalação | bcryptjs custo 12; leitura de Scrypt antigo mantida. Teste legado passou. Teste bcrypt em `tests/bcrypt.test.js`. |
| 2 · autenticação (proposto) | Entrar com conta e com senha errada | Teste do controller com Model simulado passou | Login por e-mail/senha e mesa, ID persistente. Testar com MySQL. |
| 3 · escape/XSS (oficial) | Usar `<script>` como nome/observação e observar saída | Inspeção de código; EJS/navegador pendentes | Escape EJS, texto em DOM, escape existente no admin, CSP sem script inline. Executar testes EJS e conferir observações ao vivo. |
| 4 · validação de entradas (proposto) | Preço negativo, ID inválido, senha longa | Testes de cardápio e limite de senha passaram | Limites de campos e de 72 bytes UTF-8 no bcrypt; validações existentes preservadas. |
| 5 · SQL injection (proposto) | Revisar consultas, testar entrada com caracteres especiais | Inspeção; teste com MySQL pendente | Consultas parametrizadas já existentes. Não alterado ORM/Models. Reauditar depois do Sequelize. |
| 6 · área restrita (proposto) | Cliente/visitante tenta API administrativa e painel | Teste de middleware passou; HTTP pendente | Proteção original preservada. Testar `/admin` em aba anônima e `/api/financeiro/resumo` como cliente. |
| 7 · dono do recurso (oficial) | Cliente A tenta consultar pedido de B; voltar a entrar na conta | ID de conta e check-in testados com Model simulado; integração pendente | Histórico usa identificador da sessão/conta no servidor; endpoint por ID restrito ao admin; ID enviado pelo cliente ignorado. Testar duas contas e convidados. |
| 8 · CSRF (proposto) | POST sem token, com token falso ou origem externa | Teste unitário passou; HTTP/browser pendentes | Token assinado, cookie HttpOnly, campo nos forms, header nas requisições fetch, verificação de origem. |
| 9 · limite de login (oficial) | 11 tentativas em 15 minutos | Teste de middleware passou (429 na 11ª) | Login admin/conta compartilha limite de 10 por IP; cadastro e recuperação também limitados; check-in 30. |
| 10 · segredos (oficial) | Conferir arquivos e histórico Git | Configuração potencialmente privada removida do ZIP; histórico não disponível | `.env.example` vazio para segredos, `.gitignore` existente; conferir Git, rotacionar credenciais eventualmente expostas. |
| 11 · sessões e logout (proposto) | Cookie inválido, troca de sessão, logout, expiração | Teste de cookie malformado/rotação/logout passou; HTTPS pendente | Logout POST, cookies HttpOnly/SameSite/Secure em produção, sessão renovada ao autenticar; armazenamento em memória. |
| 12 · recuperação e cabeçalhos (proposto) | Redefinir sem autorização do navegador; verificar CSP e framing | Testes unitários passaram; fluxo completo e navegador pendentes | Aprovação vinculada ao token do navegador + protocolo vigente; chave interna forte; CSP, nosniff, frame deny, referrer e HSTS em produção. |

## Resultado executado (versão 2.1.0; revalidação em TESTES.md)

Ambiente Node.js v22.16.0. Comando: `node --test tests/seguranca.test.js tests/auth-seguranca.test.js tests/cardapioController.test.js` → **17 passaram, 0 falharam** (10 testes novos de segurança/controller + 7 testes de cardápio). Verificação `node --check` dos JavaScripts executada sem erros. Esses testes usam respostas simuladas, não um MySQL real. O acesso ao registro npm falhou por resolução de DNS; não foi possível instalar dependências, executar bcrypt real, EJS/Express reais, testes financeiros, auditoria npm ou teste de navegador. Os testes dependentes estão incluídos, mas não constam como aprovados.

## Procedimento manual antes da entrega

- Testar instalação, abrir todas as páginas, confirmar ícones/fontes e navegação. Verificar console para violações CSP; permitir somente recursos necessários, sem liberar scripts inline indiscriminadamente.
- Criar duas contas fictícias, cadastrar pedidos distintos, sair/entrar e conferir isolamento. Verificar que convidado não ganha acesso administrativo. Pedidos antigos de convidado não são automaticamente associados a contas novas.
- Testar login administrativo com hash legado e novo, limite de tentativas, logout GET (405), POST sem token (403), POST com token (sucesso). O limite é por IP, inclusive tentativas válidas, e pode afetar usuários de uma rede compartilhada.
- Testar recuperação administrativa completa: e-mail autorizado, chave interna, tentativa de usar protocolo aprovado em outro navegador (403), expiração e uso único. Após redefinir, sessões admin antigas devem deixar de funcionar. A autorização em memória expira com reinício.
- Conferir as senhas e segredos no histórico Git; se algum segredo foi enviado anteriormente, rotacioná-lo. O ZIP não permite comprovar histórico. Executar `npm audit` após instalar.
- Registrar resultados reais, prints e commits próprios do grupo para C6. Não atribuir testes simulados a uma execução real. Exemplo de mensagem: `fix(seguranca): item 9 - limitar tentativas de login`.
