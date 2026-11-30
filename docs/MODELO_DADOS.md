# Modelo de dados — referência para equipe de dados

DER conceitual proposto a partir dos Models e consultas existentes. Não representa um banco validado. O `database.sql` original está incompleto e recebeu apenas comentários nesta entrega; comandos e dados não foram alterados.

```mermaid
erDiagram
    CATEGORIAS ||--o{ PRODUTOS : classifica
    USUARIOS o|--o{ PEDIDOS : realiza
    PEDIDOS ||--o{ PEDIDO_ITENS : contem
    PRODUTOS ||--o{ PEDIDO_ITENS : compoe
    USUARIOS {
        int id PK
        string nome
        string email UK
        string senha_hash
    }
    CATEGORIAS {
        int id PK
        string nome
    }
    PRODUTOS {
        int id PK
        int categoria_id FK
        string nome
        decimal preco
        boolean disponivel
    }
    PEDIDOS {
        int id PK
        int usuario_id FK
        string cliente_sessao
        string status
        decimal total
    }
    PEDIDO_ITENS {
        int id PK
        int pedido_id FK
        int produto_id FK
        int quantidade
        decimal preco_unitario
    }
```

O projeto também utiliza `admin_credenciais`, `recuperacao_senha_admin` e `despesas_financeiras`. Conferir todos os campos exigidos pelas consultas, constraints, índices, e os tipos/nomes da migração financeira original. `usuario_id` deve admitir NULL para convidados; `cliente_sessao` armazena UUID de convidado ou `usuario:<id>` para contas cadastradas. Recomenda-se e-mail único, chave primária não reutilizada, hashes em VARCHAR(255), e índice em `cliente_sessao`. Ajustar a estrutura conforme a decisão do responsável de dados e confirmar o DER final no README.
