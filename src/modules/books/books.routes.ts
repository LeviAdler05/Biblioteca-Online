import { Router } from 'express';
import { BooksController } from './books.controller';
import { validate } from '../../shared/middlewares/validation';
import { authenticate, requireAdmin } from '../../shared/middlewares/auth';
import {
  createBookSchema,
  updateBookStockSchema,
  getBookSchema,
  searchBooksSchema,
  updateBookSchema,
} from './dtos';

const router = Router();
const booksController = new BooksController();

// Rotas públicas
router.get('/', validate(searchBooksSchema), booksController.getAllBooks);
router.get('/metrics', booksController.getMetrics);
// mais específico antes do param
router.get('/search/google', booksController.searchGoogleBooks);
router.get('/:id', validate(getBookSchema), booksController.getBookById);

// Rotas protegidas (apenas ADMIN)
router.use(authenticate, requireAdmin);

router.post('/', validate(createBookSchema), booksController.createBook);
router.patch('/:id', validate(updateBookSchema), booksController.updateBook);
router.delete('/:id', validate(getBookSchema), booksController.deleteBook);
router.patch('/:id/stock', validate(updateBookStockSchema), booksController.updateBookStock);

export { router as booksRoutes };
