CREATE DATABASE locadora_db;

\connect locadora_db;

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  senha VARCHAR(120) NOT NULL,
  perfil VARCHAR(40) NOT NULL DEFAULT 'OPERADOR',
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE veiculos (
  id SERIAL PRIMARY KEY,
  modelo VARCHAR(120) NOT NULL,
  marca VARCHAR(120) NOT NULL,
  cor VARCHAR(60) NOT NULL,
  tipo VARCHAR(20) NOT NULL,
  capacidade INTEGER NOT NULL,
  valor_locacao NUMERIC(10,2) NOT NULL,
  quantidade_disponivel INTEGER NOT NULL DEFAULT 0,
  estoque_minimo INTEGER NOT NULL DEFAULT 1,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW(),
  atualizado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE clientes (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  cpf VARCHAR(11) NOT NULL UNIQUE,
  telefone VARCHAR(20) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  cnh VARCHAR(30) NOT NULL UNIQUE,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE locacoes (
  id SERIAL PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  veiculo_id INTEGER NOT NULL REFERENCES veiculos(id),
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  data_saida TIMESTAMP NOT NULL,
  data_retorno TIMESTAMP,
  valor_total NUMERIC(10,2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'ATIVA',
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE movimentacoes (
  id SERIAL PRIMARY KEY,
  veiculo_id INTEGER NOT NULL REFERENCES veiculos(id),
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  tipo VARCHAR(10) NOT NULL,
  data_movimento TIMESTAMP NOT NULL,
  quantidade INTEGER NOT NULL DEFAULT 1,
  observacao TEXT,
  criado_em TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO usuarios (nome, email, senha, perfil) VALUES
  ('Administrador', 'admin@locadora.com', '123456', 'ADMIN'),
  ('Maria Souza', 'maria@locadora.com', 'maria123', 'OPERADOR'),
  ('Joao Pereira', 'joao@locadora.com', 'joao123', 'OPERADOR');

INSERT INTO veiculos (modelo, marca, cor, tipo, capacidade, valor_locacao, quantidade_disponivel, estoque_minimo) VALUES
  ('Onix', 'Chevrolet', 'Prata', 'PASSEIO', 5, 150.00, 8, 3),
  ('Gol', 'Volkswagen', 'Branco', 'PASSEIO', 5, 130.50, 5, 2),
  ('Hilux', 'Toyota', 'Preto', 'UTILITARIO', 5, 320.00, 3, 2),
  ('Strada', 'Fiat', 'Vermelho', 'UTILITARIO', 2, 210.00, 4, 2),
  ('Biz 125', 'Honda', 'Azul', 'MOTO', 2, 70.00, 10, 4),
  ('Factor 150', 'Yamaha', 'Cinza', 'MOTO', 2, 85.00, 2, 3);

INSERT INTO clientes (nome, cpf, telefone, email, cnh) VALUES
  ('Ana Lima', '11111111111', '(11) 99999-1111', 'ana.lima@email.com', 'CNH-1111'),
  ('Bruno Rocha', '22222222222', '(11) 99999-2222', 'bruno.rocha@email.com', 'CNH-2222'),
  ('Carla Mendes', '33333333333', '(11) 99999-3333', 'carla.mendes@email.com', 'CNH-3333');

INSERT INTO locacoes (cliente_id, veiculo_id, usuario_id, data_saida, data_retorno, valor_total, status) VALUES
  (1, 1, 1, '2026-07-01 09:00:00', '2026-07-03 09:00:00', 300.00, 'FINALIZADA'),
  (2, 3, 2, '2026-07-02 10:00:00', NULL, 640.00, 'ATIVA'),
  (3, 5, 3, '2026-07-04 08:30:00', NULL, 140.00, 'ATIVA');

INSERT INTO movimentacoes (veiculo_id, usuario_id, tipo, data_movimento, quantidade, observacao) VALUES
  (1, 1, 'SAIDA', '2026-07-05 12:00:00', 1, 'Locacao para cliente recorrente.'),
  (3, 2, 'ENTRADA', '2026-07-06 09:15:00', 1, 'Retorno de locacao.'),
  (6, 3, 'SAIDA', '2026-07-07 14:45:00', 1, 'Saida de manutencao/locacao.');
