import { defineConfig } from '@trigger.dev/sdk';

export default defineConfig({
  // Se obtiene al crear el proyecto en cloud.trigger.dev (formato "proj_xxxx").
  project: process.env.TRIGGER_PROJECT_REF ?? 'proj_pendiente',
  runtime: 'node',
  dirs: ['./src/trigger'],
  // El agente puede tardar varios minutos; tope de 1 hora por tarea.
  maxDuration: 3600,
  retries: {
    enabledInDev: false,
    default: {
      maxAttempts: 3,
      minTimeoutInMs: 1000,
      maxTimeoutInMs: 10000,
      factor: 2,
      randomize: true,
    },
  },
});
