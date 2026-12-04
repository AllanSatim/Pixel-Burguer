-- APENAS para instalação nova, em banco vazio. Não reimporte se já tem os dados.
-- Estrutura e catálogo do dump de 01/12/2026; sem contas, hashes, protocolos ou pedidos privados.
CREATE DATABASE IF NOT EXISTS pixel_burguer CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci; -- Cria banco de dados.
USE pixel_burguer; -- Seleciona banco de dados.
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: pixel_burguer
-- ------------------------------------------------------
-- Server version	8.0.34

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */; -- Preserva configuração da sessão.
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */; -- Preserva configuração da sessão.
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */; -- Preserva configuração da sessão.
/*!50503 SET NAMES utf8mb4 */; -- Configura sessão de importação.
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */; -- Preserva configuração da sessão.
/*!40103 SET TIME_ZONE='+00:00' */; -- Configura sessão de importação.
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */; -- Preserva configuração da sessão.
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */; -- Preserva configuração da sessão.
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */; -- Preserva configuração da sessão.
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */; -- Preserva configuração da sessão.

--
-- Table structure for table `admin_credenciais`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `admin_credenciais` ( -- Define estrutura da tabela.
  `usuario_admin` varchar(80) NOT NULL, -- Define coluna usuario_admin.
  `senha_hash` varchar(255) NOT NULL, -- Define coluna senha_hash.
  `atualizado_em` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Define coluna atualizado_em.
  PRIMARY KEY (`usuario_admin`) -- Define chave primária.
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `admin_credenciais`
--

LOCK TABLES `admin_credenciais` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `admin_credenciais` DISABLE KEYS */; -- Controla índices durante carga.

/*!40000 ALTER TABLE `admin_credenciais` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Table structure for table `categorias`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `categorias` ( -- Define estrutura da tabela.
  `id` int NOT NULL AUTO_INCREMENT, -- Define coluna id.
  `nome` varchar(60) NOT NULL, -- Define coluna nome.
  `descricao` varchar(120) DEFAULT NULL, -- Define coluna descricao.
  PRIMARY KEY (`id`) -- Define chave primária.
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `categorias`
--

LOCK TABLES `categorias` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `categorias` DISABLE KEYS */; -- Controla índices durante carga.
INSERT INTO `categorias` VALUES (1,'Hambúrgueres','Nossos hambúrgueres artesanais'),(2,'Acompanhamentos','Fritas, anéis de cebola e mais'),(3,'Bebidas','Refrigerantes, sucos e água'),(4,'Sobremesas','Doces e sobremesas deliciosas'),(5,'Kids','Pratos especiais para as crianças'),(6,'Combos','Combos e ofertas do dia'); -- Insere registros do catálogo.
/*!40000 ALTER TABLE `categorias` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Table structure for table `despesas_financeiras`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `despesas_financeiras` ( -- Define estrutura da tabela.
  `id` int NOT NULL AUTO_INCREMENT, -- Define coluna id.
  `descricao` varchar(150) NOT NULL, -- Define coluna descricao.
  `categoria` varchar(80) NOT NULL, -- Define coluna categoria.
  `data` date NOT NULL, -- Define coluna data.
  `valor_centavos` int NOT NULL, -- Define coluna valor_centavos.
  PRIMARY KEY (`id`) -- Define chave primária.
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `despesas_financeiras`
--

LOCK TABLES `despesas_financeiras` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `despesas_financeiras` DISABLE KEYS */; -- Controla índices durante carga.
/*!40000 ALTER TABLE `despesas_financeiras` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Table structure for table `itens_cardapio`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `itens_cardapio` ( -- Define estrutura da tabela.
  `id` int NOT NULL AUTO_INCREMENT, -- Define coluna id.
  `nome` varchar(100) NOT NULL, -- Define coluna nome.
  `descricao` text, -- Define coluna descricao.
  `preco` decimal(10,2) NOT NULL, -- Define coluna preco.
  `categoria_id` int NOT NULL, -- Define coluna categoria_id.
  `imagem` varchar(255) DEFAULT NULL, -- Define coluna imagem.
  PRIMARY KEY (`id`), -- Define chave primária.
  KEY `categoria_id` (`categoria_id`), -- Define índice de consulta.
  CONSTRAINT `itens_cardapio_ibfk_1` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`) -- Define relacionamento entre tabelas.
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `itens_cardapio`
--

LOCK TABLES `itens_cardapio` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `itens_cardapio` DISABLE KEYS */; -- Controla índices durante carga.
INSERT INTO `itens_cardapio` VALUES (1,'Pixel Burger','Hambúrguer com carne artesanal, queijo, alface e tomate',25.90,1,'pixel-burger.jpg'),(2,'Duplo Pixel','Dois hambúrgueres, queijo cheddar, bacon e molho especial',34.90,1,'duplo-pixel.jpg'),(3,'Fritas Simples','Porção de batatas fritas crocantes',12.90,2,'fritas-simples.jpg'),(4,'Refrigerante Lata','Lata 350ml',5.90,3,'refri-lata.jpg'),(5,'Mini Burger Kids','Hambúrguer pequeno com queijo + batatinha',15.90,5,'mini-kids.jpg'); -- Insere registros do catálogo.
/*!40000 ALTER TABLE `itens_cardapio` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Table structure for table `pedido_itens`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `pedido_itens` ( -- Define estrutura da tabela.
  `id` int NOT NULL AUTO_INCREMENT, -- Define coluna id.
  `pedido_id` int NOT NULL, -- Define coluna pedido_id.
  `produto_id` int NOT NULL, -- Define coluna produto_id.
  `quantidade` int NOT NULL, -- Define coluna quantidade.
  `preco_unitario` decimal(10,2) NOT NULL, -- Define coluna preco_unitario.
  PRIMARY KEY (`id`), -- Define chave primária.
  KEY `idx_pedido_itens_pedido` (`pedido_id`), -- Define índice de consulta.
  KEY `idx_pedido_itens_produto` (`produto_id`), -- Define índice de consulta.
  CONSTRAINT `fk_pedido_itens_pedido` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE, -- Define relacionamento entre tabelas.
  CONSTRAINT `fk_pedido_itens_produto` FOREIGN KEY (`produto_id`) REFERENCES `produtos` (`id`) -- Define relacionamento entre tabelas.
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `pedido_itens`
--

LOCK TABLES `pedido_itens` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `pedido_itens` DISABLE KEYS */; -- Controla índices durante carga.

/*!40000 ALTER TABLE `pedido_itens` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Table structure for table `pedidos`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `pedidos` ( -- Define estrutura da tabela.
  `id` int NOT NULL AUTO_INCREMENT, -- Define coluna id.
  `usuario_id` int DEFAULT NULL, -- Define coluna usuario_id.
  `cliente` varchar(100) DEFAULT NULL, -- Define coluna cliente.
  `mesa` varchar(30) DEFAULT NULL, -- Define coluna mesa.
  `cliente_sessao` varchar(128) DEFAULT NULL, -- Define coluna cliente_sessao.
  `observacoes` varchar(500) DEFAULT NULL, -- Define coluna observacoes.
  `total` decimal(12,2) NOT NULL DEFAULT '0.00', -- Define coluna total.
  `status` varchar(30) DEFAULT 'aberto', -- Define coluna status.
  `pagamento` varchar(20) DEFAULT NULL, -- Define coluna pagamento.
  `finalizado_em` datetime DEFAULT NULL, -- Define coluna finalizado_em.
  `data_criacao` datetime DEFAULT CURRENT_TIMESTAMP, -- Define coluna data_criacao.
  `data` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, -- Define coluna data.
  `produto_id` int DEFAULT NULL, -- Define coluna produto_id.
  `quantidade` int NOT NULL DEFAULT '1', -- Define coluna quantidade.
  `observacao` text, -- Define coluna observacao.
  PRIMARY KEY (`id`), -- Define chave primária.
  KEY `produto_id` (`produto_id`), -- Define índice de consulta.
  KEY `idx_pedidos_usuario` (`usuario_id`), -- Define índice de consulta.
  KEY `idx_pedidos_cliente_sessao` (`cliente_sessao`), -- Define índice de consulta.
  CONSTRAINT `fk_pedidos_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`), -- Define relacionamento entre tabelas.
  CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`produto_id`) REFERENCES `produtos` (`id`) -- Define relacionamento entre tabelas.
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `pedidos`
--

LOCK TABLES `pedidos` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `pedidos` DISABLE KEYS */; -- Controla índices durante carga.

/*!40000 ALTER TABLE `pedidos` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Table structure for table `produtos`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `produtos` ( -- Define estrutura da tabela.
  `id` int NOT NULL AUTO_INCREMENT, -- Define coluna id.
  `nome` varchar(100) NOT NULL, -- Define coluna nome.
  `descricao` text, -- Define coluna descricao.
  `preco` decimal(10,2) NOT NULL, -- Define coluna preco.
  `imagem` varchar(255) DEFAULT NULL, -- Define coluna imagem.
  `categoria_id` int NOT NULL, -- Define coluna categoria_id.
  `disponivel` tinyint(1) NOT NULL DEFAULT '1', -- Define coluna disponivel.
  PRIMARY KEY (`id`), -- Define chave primária.
  KEY `categoria_id` (`categoria_id`), -- Define índice de consulta.
  CONSTRAINT `produtos_ibfk_1` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`) -- Define relacionamento entre tabelas.
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `produtos`
--

LOCK TABLES `produtos` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `produtos` DISABLE KEYS */; -- Controla índices durante carga.
INSERT INTO `produtos` VALUES (1,'Cheeseburger Clássico',NULL,24.90,'/images/burger-classic.jpg',1,1),(2,'Bacon Burger',NULL,27.90,'/images/burger-bacon.jpg',1,1),(3,'Smash Burger Duplo',NULL,29.90,'/images/burger-smash.jpg',1,1),(4,'Trufado Artesanal',NULL,34.90,'/images/burger-truffle.jpg',1,1),(5,'Pixel Smash',NULL,29.90,'/images/PixelSmash.jpg',1,1),(6,'Boss Bacon',NULL,37.90,'/images/BossBacon.jpg',1,1),(7,'XP Chicken',NULL,31.90,'/images/XPChicken.jpg',1,1),(8,'Double Respawn',NULL,36.90,'/images/DoubleRespawn.jpg',1,1),(9,'Combo Player 1',NULL,39.90,'/images/ComboPlayer1.jpg',6,1),(10,'Combo Duplo Clássico',NULL,42.90,'/images/burger-combo.jpg',6,1),(11,'Combo Co-op',NULL,44.90,'/images/ComboCoOp.jpg',6,1),(12,'Combo Bacon Lovers',NULL,46.90,'/images/ComboBaconLovers.jpg',6,1),(13,'Batata Frita Crocante',NULL,12.90,'/images/BatataFritaCrocante.jpg',2,1),(14,'Onion Rings Especial',NULL,15.90,'/images/OnionRingsEspecial.jpg',2,1),(15,'Nuggets Artesanais (8 un)',NULL,16.90,'/images/NuggetsArtesanais.jpg',2,1),(16,'Batata Cheddar & Bacon',NULL,19.90,'/images/BatataCheddarBacon.jpg',2,1),(17,'XP Fries — Batata Rústica',NULL,16.90,'/images/XPFriesBatataRustica.jpg',2,1),(18,'Chicken Bites Crocantes (8 un)',NULL,19.90,'/images/ChickenBitesCrocantes.jpg',2,1),(19,'Cheese Balls — Esferas de Queijo (8 un)',NULL,15.90,'/images/CheeseBallsEsferasQueijo.jpg',2,1),(20,'Boss Fries — Batata Suprema',NULL,24.90,'/images/BossFries.jpg',2,1),(21,'Coca-Cola Lata 350ml',NULL,7.00,'/images/drinks.jpg',3,1),(22,'Sprite Lata 350ml',NULL,7.00,'/images/sprite.png',3,1),(23,'Guaraná Antarctica 350ml',NULL,7.00,'/images/guarana.png',3,1),(24,'Água Mineral 500 ml',NULL,4.90,'/images/agua.jpg',3,1),(25,'Suco Natural de Laranja 400 ml',NULL,9.90,'/images/sucolaranja.jpg',3,1),(26,'Coca-Cola Original 2 Litros',NULL,14.90,'/images/cocacola2lt.jpg',3,1),(27,'Brownie com Sorvete',NULL,16.90,'/images/dessert.jpg',4,1),(28,'Milkshake 8-Bit — Chocolate com Oreo',NULL,14.90,'/images/Milkshake8Bit.jpg',4,1),(29,'Cookie XP — Cookie com Sorvete',NULL,18.90,'/images/CookieXP.jpg',4,1),(30,'Churros XP — Churros com Doce de Leite',NULL,17.90,'/images/ChurrosXP.jpg',4,1),(31,'Bloco Craft',NULL,22.90,'/images/BlocoCraft.jpg',5,1),(32,'Combo Creeper Crunch',NULL,32.90,'/images/ComboCreeperCrunch.jpg',5,1),(33,'X-Player Verde',NULL,23.90,'/images/XPlayerVerde.jpg',5,1),(34,'Play Power Azul',NULL,27.90,'/images/PlayPowerAzul.jpg',5,1),(35,'Super Hero Smash',NULL,24.90,'/images/SuperHeroSmash.jpg',5,1),(36,'Aranha Burger',NULL,26.90,'/images/AranhaBurger.jpg',5,1),(37,'Kart Turbo',NULL,29.90,'/images/KartTurbo.jpg',5,1),(38,'Combo Mini Boss',NULL,38.90,'/images/ComboMiniBoss.jpg',5,1),(39,'Creeper Brownie — Explosão de Chocolate',NULL,19.90,'/images/CreeperBrownie.jpg',5,1),(40,'Poção de Vida — Sundae HP+',NULL,16.90,'/images/PocaoDeVida.png',5,1),(41,'PlayStation Choco Buttons',NULL,18.90,'/images/PlayStationChoco.jpg',5,1),(42,'Xbox Green Shake',NULL,19.90,'/images/XboxGreenShake.jpg',5,1),(43,'Super Hero Waffle — Poder Supremo',NULL,22.90,'/images/SuperHeroWaffle.jpg',5,1),(44,'Aranha Choco Web — Teia de Chocolate',NULL,17.90,'/images/AranhaChoco.jpg',5,1),(45,'Kart Turbo Donuts',NULL,17.90,'/images/KartTurboDonuts.jpg',5,1),(46,'Baú do Tesouro — Loot Box Doce',NULL,24.90,'/images/BauDoTesouro.png',5,1); -- Insere registros do catálogo.
/*!40000 ALTER TABLE `produtos` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Table structure for table `recuperacao_senha_admin`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `recuperacao_senha_admin` ( -- Define estrutura da tabela.
  `id` int NOT NULL AUTO_INCREMENT, -- Define coluna id.
  `protocolo` char(36) NOT NULL, -- Define coluna protocolo.
  `usuario_admin` varchar(80) NOT NULL, -- Define coluna usuario_admin.
  `status` enum('pendente','aprovada','recusada','concluida') NOT NULL DEFAULT 'pendente', -- Define coluna status.
  `tentativas` tinyint unsigned NOT NULL DEFAULT '0', -- Define coluna tentativas.
  `criado_em` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, -- Define coluna criado_em.
  `expira_em` datetime NOT NULL, -- Define coluna expira_em.
  `concluido_em` datetime DEFAULT NULL, -- Define coluna concluido_em.
  PRIMARY KEY (`id`), -- Define chave primária.
  UNIQUE KEY `uk_recuperacao_protocolo` (`protocolo`), -- Define índice de consulta.
  KEY `idx_recuperacao_status` (`status`) -- Define índice de consulta.
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `recuperacao_senha_admin`
--

LOCK TABLES `recuperacao_senha_admin` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `recuperacao_senha_admin` DISABLE KEYS */; -- Controla índices durante carga.

/*!40000 ALTER TABLE `recuperacao_senha_admin` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Table structure for table `usuarios`
--


/*!40101 SET @saved_cs_client     = @@character_set_client */; -- Configura sessão de importação.
/*!50503 SET character_set_client = utf8mb4 */; -- Configura sessão de importação.
CREATE TABLE `usuarios` ( -- Define estrutura da tabela.
  `id` int NOT NULL AUTO_INCREMENT, -- Define coluna id.
  `nome` varchar(100) NOT NULL, -- Define coluna nome.
  `email` varchar(150) NOT NULL, -- Define coluna email.
  `telefone` varchar(20) DEFAULT NULL, -- Define coluna telefone.
  `senha_hash` varchar(255) NOT NULL, -- Define coluna senha_hash.
  PRIMARY KEY (`id`), -- Define chave primária.
  UNIQUE KEY `uk_usuarios_email` (`email`) -- Define índice de consulta.
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci; -- Define opções da tabela.
/*!40101 SET character_set_client = @saved_cs_client */; -- Configura sessão de importação.

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE; -- Bloqueia tabela durante carga.
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */; -- Controla índices durante carga.
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */; -- Controla índices durante carga.
UNLOCK TABLES; -- Libera bloqueios das tabelas.

--
-- Dumping routines for database 'pixel_burguer'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */; -- Configura sessão de importação.

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */; -- Configura sessão de importação.
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */; -- Configura sessão de importação.
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */; -- Configura sessão de importação.
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */; -- Configura sessão de importação.
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */; -- Configura sessão de importação.
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */; -- Configura sessão de importação.
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */; -- Configura sessão de importação.

-- Dump completed on 2026-11-30 21:36:09
