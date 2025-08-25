import { Router } from 'express';
import { LoansController } from './loans.controller';
import { validate } from '../../shared/middlewares/validation';
import { authenticate, requireMember } from '../../shared/middlewares/auth';
import {
  createLoanSchema,
  getLoanSchema,
  returnLoanSchema,
  renewLoanSchema,
} from './dtos';

const router = Router();
const loansController = new LoansController();

// Todas as rotas de empréstimos requerem autenticação
router.use(authenticate, requireMember);

router.post('/', validate(createLoanSchema), loansController.createLoan);
router.get('/', loansController.getUserLoans);
router.get('/:id', validate(getLoanSchema), loansController.getLoanById);
router.patch('/:id/return', validate(returnLoanSchema), loansController.returnLoan);
router.post('/:id/renew', validate(renewLoanSchema), loansController.renewLoan);

export { router as loansRoutes };
