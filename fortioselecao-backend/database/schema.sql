--arquivo criado no pgadmin4, postgres. 

CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    cnpj VARCHAR(50) NOT NULL,
    segmento VARCHAR(50) NOT NULL,
    createdat TIMESTAMP DEFAULT NOW()
);

CREATE TABLE endereco (
    idendereco SERIAL PRIMARY KEY,
    idcliente INT NOT NULL,
    cep VARCHAR(9) NOT NULL,
    logradouro VARCHAR(200) NOT NULL,
    numero VARCHAR(20) NOT NULL,
    bairro VARCHAR(100) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    estado VARCHAR(50) NOT NULL,
    CONSTRAINT fk_cliente FOREIGN KEY (idcliente) REFERENCES clientes(id) ON DELETE CASCADE
);