import { z } from 'zod';

export const createLoanSchema = z.object({
  body: z.object({
    bookId: z.string().cuid('ID do livro inválido'),
  }),
});

export const getLoanSchema = z.object({
  params: z.object({
    id: z.string().cuid('ID inválido'),
  }),
});

export const returnLoanSchema = z.object({
  params: z.object({
    id: z.string().cuid('ID inválido'),
  }),
});

export const renewLoanSchema = z.object({
  params: z.object({
    id: z.string().cuid('ID inválido'),
  }),
});

export type CreateLoanInput = z.infer<typeof createLoanSchema>['body'];
