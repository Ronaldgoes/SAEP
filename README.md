# Locadora de Veiculos - SAEP

Projeto completo da atividade SAEP para locadora de carros.

## Estrutura

- `backend/` - API em Node.js, Express, TypeScript e Prisma
- `frontend/` - Aplicacao em React + Vite
- `entregas/` - arquivos prontos das entregas pedidas no enunciado

## Entregas prontas

- `entregas/documentacao.md` - requisitos funcionais, casos de teste e infraestrutura
- `entregas/der.md` - diagrama entidade-relacionamento em Mermaid
- `entregas/locadora_db.sql` - script SQL do banco `locadora_db`
- Sistema web com:
  - login
  - painel principal
  - cadastro de veiculos
  - disponibilidade e movimentacao com alerta de estoque minimo

## Como rodar

### Backend

```bash
cd backend
npm install
npm run setup
npm run seed
npm run dev
```

API em `http://localhost:3333`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicacao em `http://localhost:5173`.

## Usuarios de teste

- `admin@locadora.com` / `123456`
- `maria@locadora.com` / `maria123`
- `joao@locadora.com` / `joao123`
