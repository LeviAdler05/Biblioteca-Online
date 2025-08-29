import { Request, Response, NextFunction } from 'express';
import { LoansService } from './loans.service';
import { CreateLoanInput } from './dtos';
import { AuthenticatedRequest } from '../../shared/types';

export class LoansController {
  private loansService: LoansService;

  constructor() {
    this.loansService = new LoansService();
  }

  createLoan = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;
      const loanData: CreateLoanInput = req.body;

      const loan = await this.loansService.createLoan(userId, loanData);

      res.status(201).json({
        success: true,
        data: loan,
      });
    } catch (error) {
      next(error);
    }
  };

  returnLoan = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;
      const { id } = req.params;

      const loan = await this.loansService.returnLoan(userId, id);

      res.json({
        success: true,
        data: loan,
      });
    } catch (error) {
      next(error);
    }
  };

  renewLoan = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;
      const { id } = req.params;

      const loan = await this.loansService.renewLoan(userId, id);

      res.json({
        success: true,
        data: loan,
      });
    } catch (error) {
      next(error);
    }
  };

  getUserLoans = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;

      const loans = await this.loansService.getUserLoans(userId);

      res.json({
        success: true,
        data: loans,
      });
    } catch (error) {
      next(error);
    }
  };

  getLoanById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;
      const { id } = req.params;

      const loan = await this.loansService.getLoanById(userId, id);

      res.json({
        success: true,
        data: loan,
      });
    } catch (error) {
      next(error);
    }
  };
}
