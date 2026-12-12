import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

/**
 * Crea el cliente de base de datos. Úsalo solo en el servidor (API / jobs).
 * `prepare: false` es necesario con el pooler de transacciones de Supabase.
 */
export function createDb(databaseUrl: string) {
  const client = postgres(databaseUrl, { prepare: false });
  return drizzle(client, { schema });
}

export type Database = ReturnType<typeof createDb>;
export { schema };
