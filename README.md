# Node Mongo CRUD API

API de CRUD de usuários construída com **Node.js**, **Express** e **MongoDB**.  
Inclui documentação via **Swagger** e testes automatizados com **Jest**.

---

## ⚡ Tecnologias utilizadas

- Node.js
- TypeScript
- Express
- MongoDB (Atlas ou memória para testes)
- Mongoose
- Swagger (swagger-jsdoc + swagger-ui-express)
- Jest + Supertest
- Mongo Memory Server (para testes em memória)
- dotenv

---

## 📦 Instalação

1. Clone o repositório:

```bash
git clone <seu-repositorio-url>
cd node-mongo-crud

npm install

MONGO_URI=mongodb+srv://<usuario>:<senha>@cluster0.mongodb.net/test?retryWrites=true&w=majority&appName=Cluster0

o .env e o .env.test

Para rodar os testes::

npm test

🚀 Rodando o projeto::

npm run dev

npm run build
npm start

http://localhost:3000/api-docs
