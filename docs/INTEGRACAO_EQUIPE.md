# Entrega para a equipe de dados

## O que foi preservado

Na versão 2.1.0, todos os arquivos de `models/`, `config/`, `migrations/` e `database.sql` foram mantidos byte a byte. Na versão 2.2.0 foram adicionados somente comentários nessas áreas; a lógica, consultas, contratos e dados SQL permanecem iguais. O projeto continua usando MySQL2 e não tem Sequelize. O código de autenticação administrativo já continha consultas SQL diretas no controller; elas continuam lá e deverão ser migradas pela equipe de dados quando conveniente.

## Contratos a manter ao migrar

- `Usuario.buscarPorEmail(email)` → usuário com `id`, `nome`, `email` e `senhaHash` ou `senha_hash`; `Usuario.criar({nome,email,telefone,senhaHash})` → conta criada. Cadastro antigo não persistia telefone; não modificado nesta revisão. E-mail único no banco é necessário. Não retornar hash em APIs públicas.
- `Pedido.listarPorSessao(identificador)` filtra `cliente_sessao` pelo valor exato do servidor; `Pedido.criar` recebe `usuario_id` (nullable), `clienteSessao`, itens e total calculado. Para conta autenticada o identificador é `usuario:<id>`; para convidado é UUID aleatório. Preserve a coluna/contrato ou adapte simultaneamente controller e Model; não confie em ID enviado pelo navegador. Pedidos legados de convidados não foram migrados.
- Preservar as APIs existentes de produtos, pedidos e financeiro e formatos de resposta. Conferir transações, associação 1:N e persistência dos dois CRUDs.
- `admin_credenciais.senha_hash` aceita bcrypt de 60 caracteres ou Scrypt antigo (~168). A tabela e a recuperação administrativa devem ser criadas no schema final conforme `controllers/authController.js`. A tabela `recuperacao_senha_admin` precisa dos campos consultados pelo controller e do protocolo único, controle de tentativas, expiração e status.
- Não habilitar o fluxo antigo `/redefinir-senha/:token` de clientes sem implementar token aleatório, hash do token, expiração, consumo atômico e revogação de sessões no banco. O Model MySQL atual não implementa esse fluxo; o fluxo ativo de recuperação é administrativo.

## Configuração/segurança

A versão usa cookie CSRF assinado + campo EJS/header AJAX, autenticação por sessão, limites por IP e headers próprios (sem depender de Helmet/express-rate-limit). Novas senhas usam bcryptjs; hashes Scrypt legados continuam verificáveis e não são convertidos até alteração de senha. Não há migração de schema nem perda deliberada de dados. O arquivo de configuração potencialmente privado foi removido; configurar `.env` fora do Git. A recuperação exige chave interna de pelo menos 32 caracteres.

Ao criar uma nova função AJAX de escrita, use `pixelFetch` (ou inclua `X-CSRF-Token` a partir da meta tag). Ao criar formulário POST EJS, inclua `partials/csrf-field`. Não desative as proteções para corrigir uma falha de integração.

Antes de publicar: instalar dependências, executar testes, validar bcrypt/Express/EJS, testar com MySQL real, verificar os 12 itens oficiais, completar prints/README e URL, e revisar o histórico Git. Não houve alteração do repositório remoto.
