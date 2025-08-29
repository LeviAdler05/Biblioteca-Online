import { Router } from 'express';
import { ReservationsController } from './reservations.controller';
import { validate } from '../../shared/middlewares/validation';
import { authenticate, requireMember } from '../../shared/middlewares/auth';
import {
  createReservationSchema,
  getReservationSchema,
  cancelReservationSchema,
} from './dtos';

const router = Router();
const reservationsController = new ReservationsController();

// Todas as rotas de reservas requerem autenticação
router.use(authenticate, requireMember);

router.post('/', validate(createReservationSchema), reservationsController.createReservation);
router.get('/my', reservationsController.getUserReservations);
router.get('/:id', validate(getReservationSchema), reservationsController.getReservationById);
router.delete('/:id', validate(cancelReservationSchema), reservationsController.cancelReservation);

export { router as reservationsRoutes };
