const tokens = require('@athletiq/design-tokens');

// Mismos tokens que usa la web (apps/web/tailwind.config.ts).
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: tokens.colors,
      fontFamily: tokens.fontFamily,
      borderRadius: tokens.borderRadius,
    },
  },
  plugins: [],
};
