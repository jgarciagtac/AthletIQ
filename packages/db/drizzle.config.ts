import { existsSync } from 'node:fs';
import { defineConfig } from 'drizzle-kit';

// Las variables de entorno viven en el .env de la raíz del monorepo.
if (existsSync('../../.env')) process.loadEnvFile('../../.env');

const url = process.env.DATABASE_URL;
if (!url) throw new Error('Falta DATABASE_URL en el .env de la raíz.');

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/schema/index.ts',
  out: './drizzle',
  dbCredentials: { url },
  // Supabase administra sus propios esquemas (auth, storage…); solo gestionamos "public".
  schemaFilter: ['public'],
});
