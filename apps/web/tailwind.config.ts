import tokens from '@athletiq/design-tokens';
import type { Config } from 'tailwindcss';

// Mismos tokens que usa la app móvil (apps/mobile/tailwind.config.js).
export default {
  theme: {
    extend: {
      colors: tokens.colors,
      fontFamily: {
        ...tokens.fontFamily,
        // next/font expone Inter como variable CSS con un nombre de familia generado.
        sans: ['var(--font-inter)', ...tokens.fontFamily.sans],
      },
      borderRadius: tokens.borderRadius,
    },
  },
} satisfies Config;
