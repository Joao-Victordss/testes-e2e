import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "aluno@example.com" },
    update: {
      name: "Aluno Teste",
      password: "123456"
    },
    create: {
      name: "Aluno Teste",
      email: "aluno@example.com",
      password: "123456"
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
