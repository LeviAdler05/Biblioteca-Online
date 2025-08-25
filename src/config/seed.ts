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

  // Criar alguns livros de exemplo
  const books = [
    {
      isbn13: '9788535902778',
      title: 'O Senhor dos Anéis: A Sociedade do Anel',
      authors: 'J.R.R. Tolkien',
      description: 'O primeiro volume da trilogia épica de fantasia de J.R.R. Tolkien.',
      thumbnail: 'https://books.google.com/books/content?id=YyXoAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      copiesTotal: 5,
      copiesAvailable: 5,
    },
    {
      isbn13: '9788535902785',
      title: 'O Senhor dos Anéis: As Duas Torres',
      authors: 'J.R.R. Tolkien',
      description: 'O segundo volume da trilogia épica de fantasia de J.R.R. Tolkien.',
      thumbnail: 'https://books.google.com/books/content?id=YyXoAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      copiesTotal: 3,
      copiesAvailable: 3,
    },
    {
      isbn13: '9788535902792',
      title: 'O Senhor dos Anéis: O Retorno do Rei',
      authors: 'J.R.R. Tolkien',
      description: 'O terceiro e último volume da trilogia épica de fantasia de J.R.R. Tolkien.',
      thumbnail: 'https://books.google.com/books/content?id=YyXoAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      copiesTotal: 4,
      copiesAvailable: 4,
    },
    {
      isbn13: '9788535909555',
      title: 'O Hobbit',
      authors: 'J.R.R. Tolkien',
      description: 'Uma aventura fantástica que precede os eventos de O Senhor dos Anéis.',
      thumbnail: 'https://books.google.com/books/content?id=YyXoAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      copiesTotal: 6,
      copiesAvailable: 6,
    },
    {
      isbn13: '9788535909556',
      title: '1984',
      authors: 'George Orwell',
      description: 'Um romance distópico sobre vigilância e controle totalitário.',
      thumbnail: 'https://books.google.com/books/content?id=YyXoAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      copiesTotal: 2,
      copiesAvailable: 2,
    },
    {
      isbn13: '9788535909557',
      title: 'O Pequeno Príncipe',
      authors: 'Antoine de Saint-Exupéry',
      description: 'Uma história poética sobre amizade, amor e o sentido da vida.',
      thumbnail: 'https://books.google.com/books/content?id=YyXoAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      copiesTotal: 8,
      copiesAvailable: 8,
    },
    {
      isbn13: '9788535909558',
      title: 'Dom Casmurro',
      authors: 'Machado de Assis',
      description: 'Um dos maiores clássicos da literatura brasileira.',
      thumbnail: 'https://books.google.com/books/content?id=YyXoAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      copiesTotal: 3,
      copiesAvailable: 3,
    },
    {
      isbn13: '9788535909559',
      title: 'Grande Sertão: Veredas',
      authors: 'Guimarães Rosa',
      description: 'Uma das obras mais importantes da literatura brasileira.',
      thumbnail: 'https://books.google.com/books/content?id=YyXoAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      copiesTotal: 2,
      copiesAvailable: 2,
    },
  ];

  for (const bookData of books) {
    await prisma.book.upsert({
      where: { isbn13: bookData.isbn13 },
      update: {},
      create: bookData,
    });
  }

  logger.info('✅ Seed concluído com sucesso!');
  logger.info(`👤 Usuário ADMIN criado: admin@biblioteca.com / admin123`);
  logger.info(`👤 Usuário MEMBER criado: member@biblioteca.com / member123`);
  logger.info(`📚 ${books.length} livros criados`);
}

main()
  .catch((e) => {
    logger.error('❌ Erro durante o seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
