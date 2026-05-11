# Trabalho Testes E2E

Aplicação simples de login com frontend em Next.js, backend em NestJS, banco PostgreSQL com Prisma e testes E2E com Cypress.

## Stack

- `apps/web`: frontend Next.js com página de login e página home.
- `apps/api`: API NestJS com endpoint `POST /login`.
- `prisma`: schema e seed do banco.
- `cypress/e2e`: testes obrigatórios do enunciado.

## Credenciais de teste

- E-mail: `aluno@example.com`
- Senha: `123456`

## Como rodar

```bash
npm install
cp .env.example .env
npm run db:up
npm run db:migrate
npm run db:seed
npm run dev
```

Frontend: `http://localhost:3000`

Backend: `http://localhost:3001`

## Testes E2E

Com o banco já criado e populado:

```bash
npm run test:e2e
```

Para abrir a interface do Cypress:

```bash
npm run cypress:open
```
