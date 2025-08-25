import request from 'supertest';
import { app } from '../server';
import { prisma } from '../config/prisma';
import { generateToken } from '../shared/utils';

describe('Books Module', () => {
  let adminToken: string;
  let memberToken: string;
  let testBookId: string;

  beforeAll(async () => {
    // Limpar banco de dados de teste
    await prisma.loan.deleteMany();
    await prisma.reservation.deleteMany();
    await prisma.book.deleteMany();
    await prisma.user.deleteMany();

    // Criar usuários de teste
    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@test.com',
        name: 'Admin Test',
        password: 'hashedpassword',
        role: 'ADMIN',
      },
    });

    const memberUser = await prisma.user.create({
      data: {
        email: 'member@test.com',
        name: 'Member Test',
        password: 'hashedpassword',
        role: 'MEMBER',
      },
    });

    adminToken = generateToken({
      userId: adminUser.id,
      email: adminUser.email,
      role: adminUser.role,
    });

    memberToken = generateToken({
      userId: memberUser.id,
      email: memberUser.email,
      role: memberUser.role,
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('GET /api/books', () => {
    it('should return list of books', async () => {
      const response = await request(app)
        .get('/api/books')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.pagination).toBeDefined();
    });

    it('should search books by title', async () => {
      const response = await request(app)
        .get('/api/books?search=test')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
    });
  });

  describe('POST /api/books', () => {
    it('should create a book successfully (ADMIN only)', async () => {
      const bookData = {
        title: 'Test Book',
        authors: ['Test Author'],
        description: 'A test book description',
        copiesTotal: 5,
      };

      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(bookData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(bookData.title);
      expect(response.body.data.authors).toEqual(bookData.authors);
      expect(response.body.data.copiesAvailable).toBe(bookData.copiesTotal);

      testBookId = response.body.data.id;
    });

    it('should deny access to non-admin users', async () => {
      const bookData = {
        title: 'Test Book 2',
        authors: ['Test Author 2'],
        description: 'Another test book',
        copiesTotal: 3,
      };

      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${memberToken}`)
        .send(bookData)
        .expect(403);

      expect(response.body.success).toBe(false);
    });

    it('should return error for invalid book data', async () => {
      const invalidBookData = {
        title: '', // Título vazio
        authors: [], // Array vazio
        copiesTotal: -1, // Número negativo
      };

      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(invalidBookData)
        .expect(422);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/books/:id', () => {
    it('should return book by id', async () => {
      const response = await request(app)
        .get(`/api/books/${testBookId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(testBookId);
      expect(response.body.data.title).toBe('Test Book');
    });

    it('should return 404 for non-existent book', async () => {
      const fakeId = 'clx12345678901234567890123';
      const response = await request(app)
        .get(`/api/books/${fakeId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('PATCH /api/books/:id/stock', () => {
    it('should update book stock successfully (ADMIN only)', async () => {
      const stockData = {
        copiesTotal: 10,
      };

      const response = await request(app)
        .patch(`/api/books/${testBookId}/stock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send(stockData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.copiesTotal).toBe(stockData.copiesTotal);
    });

    it('should deny access to non-admin users', async () => {
      const stockData = {
        copiesTotal: 15,
      };

      const response = await request(app)
        .patch(`/api/books/${testBookId}/stock`)
        .set('Authorization', `Bearer ${memberToken}`)
        .send(stockData)
        .expect(403);

      expect(response.body.success).toBe(false);
    });
  });
});
