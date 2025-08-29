import { prisma } from '../../config/prisma';
import { CreateReservationInput } from './dtos';
import { NotFoundError, ConflictError } from '../../shared/errors';
import { ReservationWithDetails } from '../../shared/types';

export class ReservationsService {
  async createReservation(userId: string, data: CreateReservationInput) {
    const book = await prisma.book.findUnique({
      where: { id: data.bookId },
    });

    if (!book) {
      throw new NotFoundError('Livro não encontrado');
    }

    // Verificar se há cópias disponíveis
    if (book.copiesAvailable > 0) {
      throw new ConflictError('Há cópias disponíveis para este livro. Não é necessário fazer reserva.');
    }

    // Verificar se o usuário já tem uma reserva ativa para este livro
    const existingReservation = await prisma.reservation.findFirst({
      where: {
        userId,
        bookId: data.bookId,
        status: {
          in: ['PENDING', 'NOTIFIED'],
        },
      },
    });

    if (existingReservation) {
      throw new ConflictError('Você já tem uma reserva ativa para este livro');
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

    // Obter a próxima posição na fila
    const lastPosition = await prisma.reservation.aggregate({
      where: {
        bookId: data.bookId,
        status: {
          in: ['PENDING', 'NOTIFIED'],
        },
      },
      _max: {
        position: true,
      },
    });

    const position = (lastPosition._max.position || 0) + 1;

    const reservation = await prisma.reservation.create({
      data: {
        userId,
        bookId: data.bookId,
        position,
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

    return reservation as ReservationWithDetails;
  }

  async getUserReservations(userId: string) {
    const reservations = await prisma.reservation.findMany({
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

    return reservations;
  }

  async cancelReservation(userId: string, reservationId: string) {
    const reservation = await prisma.reservation.findFirst({
      where: {
        id: reservationId,
        userId,
        status: {
          in: ['PENDING', 'NOTIFIED'],
        },
      },
    });

    if (!reservation) {
      throw new NotFoundError('Reserva não encontrada ou não pode ser cancelada');
    }

    // Reorganizar posições das outras reservas
    await prisma.reservation.updateMany({
      where: {
        bookId: reservation.bookId,
        position: { gt: reservation.position },
        status: {
          in: ['PENDING', 'NOTIFIED'],
        },
      },
      data: {
        position: {
          decrement: 1,
        },
      },
    });

    await prisma.reservation.update({
      where: { id: reservationId },
      data: { status: 'CANCELLED' },
    });

    return { message: 'Reserva cancelada com sucesso' };
  }

  async getReservationById(userId: string, reservationId: string) {
    const reservation = await prisma.reservation.findFirst({
      where: {
        id: reservationId,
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

    if (!reservation) {
      throw new NotFoundError('Reserva não encontrada');
    }

    return reservation as ReservationWithDetails;
  }

  // Método para expirar reservas antigas (será chamado por um job/cron)
  async expireOldReservations() {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const expiredReservations = await prisma.reservation.findMany({
      where: {
        status: 'NOTIFIED',
        updatedAt: {
          lt: twentyFourHoursAgo,
        },
      },
    });

    for (const reservation of expiredReservations) {
      // Reorganizar posições
      await prisma.reservation.updateMany({
        where: {
          bookId: reservation.bookId,
          position: { gt: reservation.position },
          status: {
            in: ['PENDING', 'NOTIFIED'],
          },
        },
        data: {
          position: {
            decrement: 1,
          },
        },
      });

      // Expirar a reserva
      await prisma.reservation.update({
        where: { id: reservation.id },
        data: { status: 'EXPIRED' },
      });

      console.log(`📧 Reserva expirada: ${reservation.id} - Livro ${reservation.bookId}`);
    }

    return expiredReservations.length;
  }
}
