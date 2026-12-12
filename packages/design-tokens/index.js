// Tokens de diseño compartidos entre la web (Tailwind) y la app móvil (NativeWind).
// Fuente única de verdad: cualquier color, tipografía o radio se define aquí.
// Identidad aprobada en ADR-0023; el detalle de uso está en DESIGN.md.

/** @type {import('./index').DesignTokens} */
const tokens = {
  colors: {
    // Azulejo: fondo de la app en tema claro.
    canvas: { DEFAULT: '#f3f7f7', line: '#dfe9ea' },
    // Carril: texto principal y acción principal.
    ink: { DEFAULT: '#0d2b45', soft: '#46627a', muted: '#7b93a5' },
    // Agua: superficies suaves (notas del coach, botón secundario).
    water: { DEFAULT: '#cfe7ea', strong: '#9fd0d6' },
    // Fondo de alberca: acento frío.
    pool: '#1c6e7d',
    // Boya: acento cálido; marca "hoy" y la cabeza del símbolo.
    buoy: '#f2c230',
    // Noche: tema oscuro.
    night: {
      DEFAULT: '#06182a',
      surface: '#0c2236',
      line: '#17324a',
      ink: '#e8f1f2',
      soft: '#9fbccb',
    },
    // Intensidad de la sesión en bloques (zona 1 a 5).
    zone: { 1: '#b9dde1', 2: '#6fbac3', 3: '#2c8a98', 4: '#0d2b45', 5: '#f2c230' },
    // Estados de una sesión: texto (DEFAULT) sobre fondo suave (soft).
    success: { DEFAULT: '#145c3c', soft: '#dcefe5' },
    warning: { DEFAULT: '#7a4d00', soft: '#f8ecd2' },
    danger: { DEFAULT: '#8a2f28', soft: '#f6dedb' },
  },
  fontFamily: {
    // Interfaz.
    sans: ['Barlow', 'system-ui', 'sans-serif'],
    // Cifras: tiempos, distancias, ritmos.
    numeric: ['Barlow Semi Condensed', 'Barlow', 'system-ui', 'sans-serif'],
    // Solo para la marca (logotipo), en ExtraBold Italic.
    brand: ['Barlow Condensed', 'Barlow', 'system-ui', 'sans-serif'],
    mono: ['ui-monospace', 'monospace'],
  },
  borderRadius: {
    control: '14px',
    card: '16px',
    pill: '9999px',
  },
};

module.exports = tokens;
module.exports.default = tokens;
