import type { AppType } from '@athletiq/api';
import { hc } from 'hono/client';

/** Cliente tipado de la API de AthletIQ, compartido por la web y la app móvil. */
export function createApiClient(
  baseUrl: string,
  init?: { headers?: () => Record<string, string> },
) {
  return hc<AppType>(baseUrl, { headers: init?.headers });
}

export type ApiClient = ReturnType<typeof createApiClient>;
