import { Router } from 'express';
import { UsersController } from './users.controller';
import { validate } from '../../shared/middlewares/validation';
import { authenticate, requireAdmin } from '../../shared/middlewares/auth';
import {
  createUserSchema,
  updateUserSchema,
  getUserSchema,
} from './dtos';

const router = Router();
const usersController = new UsersController();

// Rotas públicas
router.post('/', validate(createUserSchema), usersController.createUser);

// Rotas protegidas
router.use(authenticate);

router.get('/me', usersController.getMe);
router.get('/:id', validate(getUserSchema), usersController.getUserById);
router.patch('/:id', validate(updateUserSchema), usersController.updateUser);

// Rotas apenas para ADMIN
router.get('/', requireAdmin, usersController.getAllUsers);

export { router as usersRoutes };
