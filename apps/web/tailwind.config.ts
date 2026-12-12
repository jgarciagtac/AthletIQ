import tokens from '@athletiq/design-tokens';
import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const toVars = (roles: Record<string, string>) =>
  Object.fromEntries(Object.entries(roles).map(([role, value]) => [`--${role}`, value]));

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
  plugins: [
    // Variables CSS de shadcn/ui (--background, --primary…) generadas desde los tokens.
    // El tema oscuro sigue la configuración del sistema (PRODUCT.md).
    plugin(({ addBase }) => {
      addBase({
        ':root': { ...toVars(tokens.semantic.light), '--radius': tokens.borderRadius.control },
        '@media (prefers-color-scheme: dark)': { ':root': toVars(tokens.semantic.dark) },
      });
    }),
  ],
} satisfies Config;
