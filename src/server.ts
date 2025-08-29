import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

import { env } from './config/env';
import { logger } from './config/logger';
import { errorHandler } from './shared/middlewares/errorHandler';

// Importar rotas
import { authRoutes } from './modules/auth/auth.routes';
import { usersRoutes } from './modules/users/users.routes';
import { booksRoutes } from './modules/books/books.routes';
import { loansRoutes } from './modules/loans/loans.routes';
import { reservationsRoutes } from './modules/reservations/reservations.routes';

const app = express();

// Configuração do Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Biblioteca Online API',
      version: '1.0.0',
      description: 'API para sistema de biblioteca online',
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}`,
        description: 'Servidor de desenvolvimento',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/modules/**/*.ts'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // limite de 100 requisições por IP
  message: {
    success: false,
    message: 'Muitas requisições deste IP, tente novamente mais tarde.',
  },
});

// Middlewares
app.use(helmet());
app.use(cors());
app.use(limiter);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Servidor funcionando corretamente',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
  });
});

// Documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/books', booksRoutes);
app.use('/api/loans', loansRoutes);
app.use('/api/reservations', reservationsRoutes);

// Rota para documentação
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Biblioteca Online API',
    version: '1.0.0',
    documentation: '/api-docs',
    health: '/health',
  });
});

// Middleware de tratamento de erros (deve ser o último)
app.use(errorHandler);

// Tratamento de rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada',
  });
});

// Exportar app para testes
export { app };

// Iniciar servidor apenas se não estiver em teste
if (process.env.NODE_ENV !== 'test') {
  const startServer = async () => {
    try {
      app.listen(env.PORT, () => {
        logger.info(`🚀 Servidor rodando na porta ${env.PORT}`);
        logger.info(`📚 Biblioteca Online API v1.0.0`);
        logger.info(`📖 Documentação: http://localhost:${env.PORT}/api-docs`);
        logger.info(`🏥 Health Check: http://localhost:${env.PORT}/health`);
      });
    } catch (error) {
      logger.error('Erro ao iniciar servidor:', error);
      process.exit(1);
    }
  };

  startServer();
}
