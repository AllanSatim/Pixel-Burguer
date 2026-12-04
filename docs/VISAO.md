# Documento de visão — Pixel Burguer (C1)

**Problema:** facilitar a consulta de cardápio e o envio de pedidos em uma hamburgueria temática, centralizando a operação administrativa.

**Usuários:** clientes na mesa e administradores. Clientes consultam produtos, enviam pedidos e acompanham seu histórico. Administradores organizam pedidos, disponibilidade e financeiro.

**Histórias de usuário:** como cliente, quero consultar o cardápio e pedir pelo navegador; como administrador, quero atualizar o status de um pedido sem recarregar a página; como administrador, quero alterar a disponibilidade e cadastrar produtos com imagem.

**Escopo técnico:** Express/MVC, EJS com componentes compartilhados, banco MySQL, ORM Sequelize, cadastro, login, logout, proteção administrativa e duas funções AJAX.

**Entidades:** Categoria 1:N Produto, Usuário 1:N Pedido, Pedido 1:N ItemPedido, Produto 1:N ItemPedido. CRUDs de produto e categoria; ver DER em `MODELO_DADOS.md`.

**AJAX:** mudança de status do pedido e alteração de disponibilidade. **Fora do escopo validado:** pagamento Pix real e persistência do formulário de contato. **Entrega:** URL pública, README, testes, auditoria e commits individuais.
