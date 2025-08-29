import { prisma } from '../../config/prisma';
import { calculateFine, addDays } from '../../shared/utils';
import { CreateLoanInput } from './dtos';
import { NotFoundError, ConflictError, BadRequestError } from '../../shared/errors';
import { LoanWithDetails } from '../../shared/types';

export class LoansService {
  async createLoan(userId: string, data: CreateLoanInput) {
    const book = await prisma.book.findUnique({
      where: { id: data.bookId },
    });

    if (!book) {
      throw new NotFoundError('Livro não encontrado');
    }

    if (book.copiesAvailable <= 0) {
      throw new ConflictError('Não há cópias disponíveis para empréstimo');
    }

    // Verificar se o usuário já tem este livro emprestado
    const existingLoan = await prisma.loan.findFirst({
      where: {
        userId,
        bookId: data.bookId,
        returnDate: null,
      },
    });

    if (existingLoan) {
      throw new ConflictError('Você já tem este livro emprestado');
    }

    // Verificar se o usuário tem multas pendentes
    const pendingFines = await prisma.loan.aggregate({
      where: {
        userId,
        fineCents: { gt: 0 },
        returnDate: { not: null },
      },
      _sum: {
        fineCents: true,
      },
    });

    if (pendingFines._sum.fineCents && pendingFines._sum.fineCents > 0) {
      throw new ConflictError('Você tem multas pendentes. Pague-as antes de pegar novos livros.');
    }

    const dueDate = addDays(new Date(), 14); // 14 dias de prazo

    const [loan] = await prisma.$transaction([
      prisma.loan.create({
        data: {
          userId,
          bookId: data.bookId,
          dueDate,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          book: {
            select: {
              id: true,
              title: true,
              authors: true,
            },
          },
        },
      }),
      prisma.book.update({
        where: { id: data.bookId },
        data: {
          copiesAvailable: {
            decrement: 1,
          },
        },
      }),
    ]);

    return loan as LoanWithDetails;
  }

  async returnLoan(userId: string, loanId: string) {
    const loan = await prisma.loan.findFirst({
      where: {
        id: loanId,
        userId,
        returnDate: null,
      },
      include: {
        book: true,
      },
    });

    if (!loan) {
      throw new NotFoundError('Empréstimo não encontrado ou já devolvido');
    }

    const returnDate = new Date();
    const fineCents = calculateFine(loan.dueDate, returnDate);

    const [updatedLoan] = await prisma.$transaction([
      prisma.loan.update({
        where: { id: loanId },
        data: {
          returnDate,
          fineCents,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          book: {
            select: {
              id: true,
              title: true,
              authors: true,
            },
          },
        },
      }),
      prisma.book.update({
        where: { id: loan.bookId },
        data: {
          copiesAvailable: {
            increment: 1,
          },
        },
      }),
    ]);

    // Verificar se há reservas pendentes para este livro
    await this.checkPendingReservations(loan.bookId);

    return updatedLoan as LoanWithDetails;
  }

  async renewLoan(userId: string, loanId: string) {
    const loan = await prisma.loan.findFirst({
      where: {
        id: loanId,
        userId,
        returnDate: null,
      },
      include: {
        book: true,
      },
    });

    if (!loan) {
      throw new NotFoundError('Empréstimo não encontrado ou já devolvido');
    }

    // Verificar se há reservas pendentes para este livro
    const pendingReservation = await prisma.reservation.findFirst({
      where: {
        bookId: loan.bookId,
        status: 'PENDING',
      },
      orderBy: {
        position: 'asc',
      },
    });

    if (pendingReservation) {
      throw new ConflictError('Não é possível renovar. Há reservas pendentes para este livro.');
    }

    // Verificar se já foi renovado (máximo 1 renovação)
    const existingRenewals = await prisma.loan.count({
      where: {
        userId,
        bookId: loan.bookId,
        returnDate: null,
        id: { not: loanId },
      },
    });

    if (existingRenewals > 0) {
      throw new ConflictError('Este livro já foi renovado uma vez');
    }

    const newDueDate = addDays(loan.dueDate, 14);

    const updatedLoan = await prisma.loan.update({
      where: { id: loanId },
      data: {
        dueDate: newDueDate,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: {
          select: {
            id: true,
            title: true,
            authors: true,
          },
        },
      },
    });

    return updatedLoan as LoanWithDetails;
  }

  async getUserLoans(userId: string) {
    const loans = await prisma.loan.findMany({
      where: { userId },
      include: {
        book: {
          select: {
            id: true,
            title: true,
            authors: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return loans;
  }

  async getLoanById(userId: string, loanId: string) {
    const loan = await prisma.loan.findFirst({
      where: {
        id: loanId,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: {
          select: {
            id: true,
            title: true,
            authors: true,
          },
        },
      },
    });

    if (!loan) {
      throw new NotFoundError('Empréstimo não encontrado');
    }

    return loan as LoanWithDetails;
  }

  private async checkPendingReservations(bookId: string) {
    const pendingReservation = await prisma.reservation.findFirst({
      where: {
        bookId,
        status: 'PENDING',
      },
      orderBy: {
        position: 'asc',
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        book: {
          select: {
            title: true,
          },
        },
      },
    });

    if (pendingReservation) {
      // Simular notificação (em produção seria email/SMS)
      console.log(
        `📧 Notificação: ${pendingReservation.user.name} (${pendingReservation.user.email}) - O livro "${pendingReservation.book.title}" está disponível para retirada!`
      );

      // Atualizar status da reserva para NOTIFIED
      await prisma.reservation.update({
        where: { id: pendingReservation.id },
        data: { status: 'NOTIFIED' },
      });
    }
  }
}
