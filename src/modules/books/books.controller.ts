import { Request, Response, NextFunction } from 'express';
import { BooksService } from './books.service';
import { CreateBookInput, UpdateBookInput, UpdateBookStockInput } from './dtos';

export class BooksController {
  private booksService: BooksService;

  constructor() {
    this.booksService = new BooksService();
  }

  createBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const bookData: CreateBookInput = req.body;
      const book = await this.booksService.createBook(bookData);
      res.status(201).json({ success: true, data: book });
    } catch (error) {
      next(error);
    }
  };

  getBookById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const book = await this.booksService.getBookById(id);
      res.json({ success: true, data: book });
    } catch (error) {
      next(error);
    }
  };

  getAllBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { search, page, limit } = req.query;
      const pageNumber = page ? Number(page) : 1;
      const limitNumber = limit ? Number(limit) : 10;

      const result = await this.booksService.getAllBooks(
        search as string,
        pageNumber,
        limitNumber
      );

      res.json({
        success: true,
        data: result.books,
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  };

  updateBookStock = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const stockData: UpdateBookStockInput = req.body;
      const book = await this.booksService.updateBookStock(id, stockData);
      res.json({ success: true, data: book });
    } catch (error) {
      next(error);
    }
  };

  updateBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const data: UpdateBookInput = req.body;
      const book = await this.booksService.updateBook(id, data);
      res.json({ success: true, data: book });
    } catch (error) {
      next(error);
    }
  };

  deleteBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      await this.booksService.deleteBook(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  searchGoogleBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = (req.query.q as string) || (req.query.query as string) || '';
      if (!query) {
        return res.status(400).json({
          success: false,
          message: 'Parâmetro "q" é obrigatório',
        });
      }
      const books = await this.booksService.searchGoogleBooks(query);
      res.json({ success: true, data: books });
    } catch (error) {
      next(error);
    }
  };

  getMetrics = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const metrics = await this.booksService.getMetrics();
      res.json({ success: true, data: metrics });
    } catch (error) {
      next(error);
    }
  };
}
