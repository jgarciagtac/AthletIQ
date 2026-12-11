import { logger, task } from '@trigger.dev/sdk';

/** Tarea mínima para comprobar que Trigger.dev está conectado. */
export const ping = task({
  id: 'ping',
  run: async () => {
    logger.info('pong');
    return { ok: true };
  },
});
