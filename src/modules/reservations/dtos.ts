import { z } from 'zod';

export const createReservationSchema = z.object({
  body: z.object({
    bookId: z.string().cuid('ID do livro inválido'),
  }),
});

export const getReservationSchema = z.object({
  params: z.object({
    id: z.string().cuid('ID inválido'),
  }),
});

export const cancelReservationSchema = z.object({
  params: z.object({
    id: z.string().cuid('ID inválido'),
  }),
});

export type CreateReservationInput = z.infer<typeof createReservationSchema>['body'];
