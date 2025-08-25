import { z } from 'zod';

export const createBookSchema = z.object({
  body: z.object({
    isbn13: z.string().optional(),
    title: z.string().min(1, 'Título é obrigatório'),
    authors: z.array(z.string()).min(1, 'Pelo menos um autor é obrigatório'),
    description: z.string().optional(),
    thumbnail: z.string().url('URL da imagem inválida').optional(),
    copiesTotal: z.number().int().min(0, 'Quantidade total deve ser maior ou igual a 0').default(0),
  }),
});

export const updateBookStockSchema = z.object({
  body: z.object({
    copiesTotal: z.number().int().min(0, 'Quantidade total deve ser maior ou igual a 0'),
  }),
});

export const getBookSchema = z.object({
  params: z.object({
    id: z.string().cuid('ID inválido'),
  }),
});

export const searchBooksSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    page: z.string().transform(Number).default('1'),
    limit: z.string().transform(Number).default('10'),
  }),
});

export type CreateBookInput = z.infer<typeof createBookSchema>['body'];
export type UpdateBookStockInput = z.infer<typeof updateBookStockSchema>['body'];
