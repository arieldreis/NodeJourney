CREATE DATABASE `ESCOLA`;

CREATE TABLE `ALUNOS`(
    ID INT PRIMARY KEY AUTO_INCREMENT, 
    cpf VARCHAR(11) NOT NULL,
    nome_aluno VARCHAR(150),
    endereco VARCHAR(250)
);

/* Inserindo os dados dos alunos */
INSERT INTO `ALUNOS`(cpf, nome_aluno, endereco) 
VALUES ('00000000000', 'João das Neves', 'Neestro, 1236, Patrulha da Noite'),
('11111111111', 'Sansa Stark', 'Praça da Sé, 3321'),
('22222222222', 'Leandro Lobo', 'Viela Jorge Dias da Silva, 508');

/* Atualizando os dados dos alunos */
UPDATE `ALUNOS` SET endereco = "Rua Waldemar Ortega, 504" WHERE ID = 1;
UPDATE `ALUNOS` SET nome_aluno = "Tony Stark" WHERE ID = 2;

/* Realizando as consultas de dados dos alunos */
SELECT * FROM `ALUNOS`;