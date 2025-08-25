import { prisma } from '../../config/prisma';
import { GoogleBooksService } from './google-books.service';
import { CreateBookInput, UpdateBookStockInput } from './dtos';
import { NotFoundError, ConflictError } from '../../shared/errors';

export class BooksService {
  private googleBooksService: GoogleBooksService;

  constructor() {
    this.googleBooksService = new GoogleBooksService();
  }

  async createBook(data: CreateBookInput) {
    let bookData = { ...data };

    // Se foi fornecido ISBN, tentar buscar dados do Google Books
    if (data.isbn13) {
      const existingBook = await prisma.book.findUnique({
        where: { isbn13: data.isbn13 },
      });

      if (existingBook) {
        throw new ConflictError('Livro com este ISBN já existe');
      }

      const googleBook = await this.googleBooksService.searchByISBN(data.isbn13);
      if (googleBook) {
        bookData = {
          ...googleBook,
          copiesTotal: data.copiesTotal,
        };
      }
    }

    const book = await prisma.book.create({
      data: {
        ...bookData,
        copiesAvailable: bookData.copiesTotal,
      },
    });

    return book;
  }

  async getBookById(id: string) {
    const book = await prisma.book.findUnique({
      where: { id },
    });

    if (!book) {
      throw new NotFoundError('Livro não encontrado');
    }

    return book;
  }

  async getAllBooks(search?: string, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { title: { contains: search } },
            { authors: { contains: search } },
            { isbn13: { contains: search } },
          ],
        }
      : {};

    const [books, total] = await Promise.all([
      prisma.book.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.book.count({ where }),
    ]);

    return {
      books,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async updateBookStock(id: string, data: UpdateBookStockInput) {
    const book = await prisma.book.findUnique({
      where: { id },
    });

    if (!book) {
      throw new NotFoundError('Livro não encontrado');
    }

    const currentLoaned = book.copiesTotal - book.copiesAvailable;
    
    if (data.copiesTotal < currentLoaned) {
      throw new ConflictError(
        `Não é possível reduzir o estoque para ${data.copiesTotal} pois há ${currentLoaned} livros emprestados`
      );
    }

    const updatedBook = await prisma.book.update({
      where: { id },
      data: {
        copiesTotal: data.copiesTotal,
        copiesAvailable: data.copiesTotal - currentLoaned,
      },
    });

    return updatedBook;
  }

  async searchGoogleBooks(query: string) {
    if (query.length < 3) {
      throw new Error('Query deve ter pelo menos 3 caracteres');
    }

    return this.googleBooksService.searchByTitle(query);
  }
}
