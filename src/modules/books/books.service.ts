import { prisma } from '../../config/prisma';
import { GoogleBooksService } from './google-books.service';
import { CreateBookInput, UpdateBookInput, UpdateBookStockInput } from './dtos';
import { NotFoundError, ConflictError } from '../../shared/errors';

export class BooksService {
  private googleBooksService: GoogleBooksService;

  constructor() {
    this.googleBooksService = new GoogleBooksService();
  }

  async createBook(data: CreateBookInput) {
    let bookData = { ...data };

    // Se foi fornecido ISBN, tentar buscar dados do Google Books
    if (data.isbn13 && (!data.title || data.authors.length === 0)) {
      const googleBook = await this.googleBooksService.searchByISBN(data.isbn13);
      if (googleBook) {
        bookData = {
          ...bookData,
          title: bookData.title || googleBook.title,
          authors: (bookData.authors && bookData.authors.length ? bookData.authors : googleBook.authors),
          description: bookData.description ?? googleBook.description ?? undefined,
          thumbnail: bookData.thumbnail ?? googleBook.thumbnail ?? undefined,
        };
      }
    }

    // Converter autores array para string
    const authorsStr = Array.isArray(bookData.authors) ? bookData.authors.join(', ') : (bookData as any).authors;

    const book = await prisma.book.create({
      data: {
        ...bookData,
        authors: authorsStr,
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

    const totalPages = Math.ceil(total / limit);

    return {
      books,
      pagination: {
        page,
        limit,
        total,
        totalPages,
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

  async updateBook(id: string, data: UpdateBookInput) {
    const book = await prisma.book.findUnique({ where: { id } });
    if (!book) throw new NotFoundError('Livro não encontrado');

    const updated = await prisma.book.update({
      where: { id },
      data: {
        title: data.title ?? book.title,
        authors: data.authors ? data.authors.join(', ') : undefined,
        description: data.description,
        thumbnail: data.thumbnail ?? undefined,
      } as any,
    });

    return updated;
  }

  async deleteBook(id: string) {
    const book = await prisma.book.findUnique({ where: { id } });
    if (!book) throw new NotFoundError('Livro não encontrado');

    // Opcional: impedir exclusão se houver empréstimos ativos
    const activeLoans = await prisma.loan.count({
      where: { bookId: id, returnDate: null },
    });
    if (activeLoans > 0) {
      throw new ConflictError('Não é possível excluir livro com empréstimos ativos');
    }

    await prisma.book.delete({ where: { id } });
  }

  async searchGoogleBooks(query: string) {
    if (query.length < 3) {
      throw new Error('Query deve ter pelo menos 3 caracteres');
    }

    return this.googleBooksService.searchByTitle(query);
  }

  async getMetrics() {
    try {
      const [totalBooks, availableBooks, totalLoans, activeLoans, overdueLoans, pendingReservations] = await Promise.all([
        prisma.book.count(),
        prisma.book.count({ where: { copiesAvailable: { gt: 0 } } }),
        prisma.loan.count(),
        prisma.loan.count({ where: { returnDate: null } }),
        prisma.loan.count({ 
          where: { 
            returnDate: null,
            dueDate: { lt: new Date() }
          } 
        }),
        prisma.reservation.count({ where: { status: 'PENDING' } })
      ]);

      return {
        totalBooks,
        availableBooks,
        totalLoans,
        activeLoans,
        overdueLoans,
        pendingReservations
      };
    } catch (error) {
      throw new Error('Erro ao buscar métricas');
    }
  }
}
