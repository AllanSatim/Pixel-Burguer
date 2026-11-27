-- Executar UMA VEZ, após o responsável criar as tabelas-base pedidos,
-- pedido_itens e produtos compatíveis com os Models. Não executa DROP.
-- Se alguma coluna já existir, omitir somente o ALTER correspondente.
USE pixel_burguer;
ALTER TABLE pedidos ADD COLUMN pagamento VARCHAR(16) NULL DEFAULT NULL;
ALTER TABLE pedidos ADD COLUMN finalizado_em DATETIME NULL DEFAULT NULL;
CREATE TABLE IF NOT EXISTS despesas_financeiras (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  descricao VARCHAR(120) NOT NULL,
  categoria VARCHAR(40) NOT NULL,
  data DATE NOT NULL,
  valor_centavos INT UNSIGNED NOT NULL,
  INDEX idx_despesas_data (data)
);
