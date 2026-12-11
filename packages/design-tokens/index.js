// Tokens de diseño compartidos entre la web (Tailwind) y la app móvil (NativeWind).
// Fuente única de verdad: cualquier color, tipografía o radio se define aquí.
// Paleta provisional; se reemplaza cuando exista la identidad visual de AthletIQ.

/** @type {import('./index').DesignTokens} */
const tokens = {
  colors: {
    brand: {
      50: '#fff4ed',
      100: '#ffe6d4',
      200: '#ffc9a8',
      300: '#ffa270',
      400: '#ff7037',
      500: '#fe4a11',
      600: '#ef3007',
      700: '#c62108',
      800: '#9d1c0f',
      900: '#7e1a10',
    },
    ink: {
      50: '#f6f7f9',
      100: '#eceef2',
      200: '#d5d9e2',
      300: '#b0b8c9',
      400: '#8592ab',
      500: '#667491',
      600: '#515d78',
      700: '#434c62',
      800: '#3a4253',
      900: '#13161d',
    },
    success: '#16a34a',
    warning: '#d97706',
    danger: '#dc2626',
  },
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['ui-monospace', 'monospace'],
  },
  borderRadius: {
    card: '16px',
    pill: '9999px',
  },
};

module.exports = tokens;
module.exports.default = tokens;
