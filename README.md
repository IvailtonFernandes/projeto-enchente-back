# 🌊 SOS Enchentes - API (Back-end)

Este é o servidor da plataforma **SOS Enchentes**, responsável por gerenciar a lógica de negócio e a persistência de dados.

## 🗄️ Banco de Dados
O projeto utiliza o **PostgreSQL**, um banco de dados relacional potente, hospedado através do serviço gerenciado da plataforma **Render**. 
* **Tabelas**: Utiliza a tabela `abrigos` para armazenar nome, endereço, capacidade total e ocupação atual.

## 🛠️ Tecnologias Utilizadas
* **Node.js**: Ambiente de execução Javascript.
* **Express**: Framework web para criação das rotas.
* **node-postgres (pg)**: Biblioteca para integração e consultas SQL no PostgreSQL.
* **CORS**: Configurado para permitir a comunicação segura com o Front-end.

## 🔗 Endpoints principais
* `GET /abrigos`: Lista todos os dados do banco.
* `POST /abrigos`: Insere um novo registro no PostgreSQL.

## 🚀 Como rodar localmente
1. Clone o repositório.
2. Instale as dependências: `npm install`.
3. Configure a variável de ambiente `DATABASE_URL` no seu arquivo `.env`.
4. Inicie o servidor: `npm start`.

**Link da Documentação da API (Postman):** [https://documenter.getpostman.com/view/52834905/2sBXqGs2uA]

---
*Desenvolvido por Ivailton Fernandes como parte do projeto Full Stack.*
