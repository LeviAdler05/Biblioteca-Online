import { prisma } from './prisma';
import { hashPassword } from '../shared/utils';
import { logger } from './logger';

async function main() {
  logger.info('🌱 Iniciando seed do banco de dados...');

  // Criar usuário ADMIN
  const adminPassword = await hashPassword('admin123');
  const admin = await prisma.user.upsert({
    where: { email: 'admin@biblioteca.com' },
    update: {},
    create: {
      email: 'admin@biblioteca.com',
      name: 'Administrador',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Criar usuário MEMBER
  const memberPassword = await hashPassword('member123');
  const member = await prisma.user.upsert({
    where: { email: 'member@biblioteca.com' },
    update: {},
    create: {
      email: 'member@biblioteca.com',
      name: 'Membro',
      password: memberPassword,
      role: 'MEMBER',
    },
  });

  // Livros de exemplo
  const booksData = [
    { title: 'Clean Code', authors: 'Robert C. Martin', description: 'Práticas de código limpo', copiesTotal: 5, copiesAvailable: 5 },
    { title: 'Refactoring', authors: 'Martin Fowler', description: 'Melhorias de design de código', copiesTotal: 3, copiesAvailable: 3 },
  ];

  for (const data of booksData) {
    await prisma.book.create({ data });
  }

  logger.info('✅ Seed concluído com sucesso!');
  logger.info(`👤 Usuário ADMIN criado: admin@biblioteca.com / admin123`);
  logger.info(`👤 Usuário MEMBER criado: member@biblioteca.com / member123`);
  logger.info(`📚 ${booksData.length} livros criados`);
}

main()
  .catch((e) => {
    logger.error('❌ Erro durante o seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
