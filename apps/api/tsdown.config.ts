import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  platform: 'node',
  // Los paquetes internos se publican como TypeScript: se empaquetan dentro del build.
  noExternal: [/^@athletiq\//],
});
