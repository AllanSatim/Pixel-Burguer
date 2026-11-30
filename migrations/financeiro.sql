USE pixel_burguer;  -- Seleciona banco.
ALTER TABLE pedidos ADD COLUMN pagamento VARCHAR(16) NULL DEFAULT NULL;  -- Altera tabela.
ALTER TABLE pedidos ADD COLUMN finalizado_em DATETIME NULL DEFAULT NULL;  -- Altera tabela.
CREATE TABLE IF NOT EXISTS despesas_financeiras (  -- Cria tabela.
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,  -- Define coluna.
  descricao VARCHAR(120) NOT NULL,  -- Define coluna.
  categoria VARCHAR(40) NOT NULL,  -- Define coluna.
  data DATE NOT NULL,  -- Define coluna.
  valor_centavos INT UNSIGNED NOT NULL,  -- Define coluna.
  INDEX idx_despesas_data (data)  -- Cria índice.
);  -- Fecha estrutura.
