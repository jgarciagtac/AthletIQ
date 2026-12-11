import tokens from '@athletiq/design-tokens';
import type { Config } from 'tailwindcss';

// Mismos tokens que usa la app móvil (apps/mobile/tailwind.config.js).
export default {
  theme: {
    extend: {
      colors: tokens.colors,
      fontFamily: {
        ...tokens.fontFamily,
        // next/font expone cada familia como variable CSS con un nombre generado.
        sans: ['var(--font-barlow)', ...tokens.fontFamily.sans],
        numeric: ['var(--font-barlow-numeric)', ...tokens.fontFamily.numeric],
        brand: ['var(--font-barlow-brand)', ...tokens.fontFamily.brand],
      },
      borderRadius: tokens.borderRadius,
    },
  },
} satisfies Config;
