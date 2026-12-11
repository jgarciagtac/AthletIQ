import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { env } from './env';

export const app = new Hono()
  .use(logger())
  .use('*', cors({ origin: env.CORS_ORIGINS.split(',').map((o) => o.trim()) }))
  .get('/health', (c) => c.json({ status: 'ok', service: 'athletiq-api' }));

/** Tipo de la API para el cliente tipado (@athletiq/api-client). */
export type AppType = typeof app;
