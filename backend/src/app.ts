import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import { env } from './config/env';
import { requestLogger } from './utils/logger';
import routes from './routes';
import { notFound } from './middlewares/notFound';
import { errorHandler } from './middlewares/errorHandler';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());
  app.use(requestLogger);

  app.use('/api/v1', routes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}