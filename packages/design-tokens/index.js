// Tokens de diseño compartidos entre la web (Tailwind) y la app móvil (NativeWind).
// Fuente única de verdad: cualquier color, tipografía o radio se define aquí.
// Identidad aprobada en ADR-0023; el detalle de uso está en DESIGN.md.

const colors = {
  // Azulejo: fondo de la app en tema claro. "field" es el borde de los campos.
  canvas: { DEFAULT: '#f3f7f7', line: '#dfe9ea', field: '#a9bfcc' },
  // Carril: texto principal y acción principal.
  ink: { DEFAULT: '#0d2b45', soft: '#46627a', muted: '#7b93a5' },
  // Agua: superficies suaves (notas del coach, botón secundario).
  water: { DEFAULT: '#cfe7ea', strong: '#9fd0d6' },
  // Fondo de alberca: acento frío.
  pool: '#1c6e7d',
  // Boya: acento cálido; marca "hoy", el foco y la cabeza del símbolo.
  buoy: '#f2c230',
  // Noche: tema oscuro.
  night: {
    DEFAULT: '#06182a',
    surface: '#0c2236',
    line: '#17324a',
    field: '#2b4a63',
    water: '#0f3a4a',
    ink: '#e8f1f2',
    soft: '#9fbccb',
  },
  // Intensidad de la sesión en bloques (zona 1 a 5).
  zone: { 1: '#b9dde1', 2: '#6fbac3', 3: '#2c8a98', 4: '#0d2b45', 5: '#f2c230' },
  // Estados de una sesión: texto (DEFAULT) sobre fondo suave (soft).
  success: { DEFAULT: '#145c3c', soft: '#dcefe5' },
  warning: { DEFAULT: '#7a4d00', soft: '#f8ecd2' },
  danger: { DEFAULT: '#8a2f28', soft: '#f6dedb' },
};

// Roles semánticos que usan los componentes de shadcn/ui (web) como variables CSS
// (--background, --primary…). Se generan en apps/web/tailwind.config.ts; el tema
// oscuro sigue la configuración del sistema.
const semantic = {
  light: {
    background: colors.canvas.DEFAULT,
    foreground: colors.ink.DEFAULT,
    card: '#ffffff',
    'card-foreground': colors.ink.DEFAULT,
    popover: '#ffffff',
    'popover-foreground': colors.ink.DEFAULT,
    primary: colors.ink.DEFAULT,
    'primary-foreground': '#ffffff',
    secondary: colors.water.DEFAULT,
    'secondary-foreground': colors.ink.DEFAULT,
    muted: colors.canvas.line,
    'muted-foreground': colors.ink.soft,
    accent: colors.water.DEFAULT,
    'accent-foreground': colors.ink.DEFAULT,
    destructive: colors.danger.DEFAULT,
    border: colors.canvas.line,
    input: colors.canvas.field,
    ring: colors.buoy,
    'chart-1': colors.zone[1],
    'chart-2': colors.zone[2],
    'chart-3': colors.zone[3],
    'chart-4': colors.zone[4],
    'chart-5': colors.zone[5],
    sidebar: '#ffffff',
    'sidebar-foreground': colors.ink.DEFAULT,
    'sidebar-primary': colors.ink.DEFAULT,
    'sidebar-primary-foreground': '#ffffff',
    'sidebar-accent': colors.water.DEFAULT,
    'sidebar-accent-foreground': colors.ink.DEFAULT,
    'sidebar-border': colors.canvas.line,
    'sidebar-ring': colors.buoy,
  },
  dark: {
    background: colors.night.DEFAULT,
    foreground: colors.night.ink,
    card: colors.night.surface,
    'card-foreground': colors.night.ink,
    popover: colors.night.surface,
    'popover-foreground': colors.night.ink,
    primary: colors.night.ink,
    'primary-foreground': colors.night.DEFAULT,
    secondary: colors.night.water,
    'secondary-foreground': colors.night.ink,
    muted: colors.night.line,
    'muted-foreground': colors.night.soft,
    accent: colors.night.water,
    'accent-foreground': colors.night.ink,
    destructive: colors.danger.soft,
    border: colors.night.line,
    input: colors.night.field,
    ring: colors.buoy,
    'chart-1': '#3d6f80',
    'chart-2': '#4f9aa5',
    'chart-3': colors.zone[3],
    'chart-4': colors.night.ink,
    'chart-5': colors.zone[5],
    sidebar: colors.night.surface,
    'sidebar-foreground': colors.night.ink,
    'sidebar-primary': colors.night.ink,
    'sidebar-primary-foreground': colors.night.DEFAULT,
    'sidebar-accent': colors.night.water,
    'sidebar-accent-foreground': colors.night.ink,
    'sidebar-border': colors.night.line,
    'sidebar-ring': colors.buoy,
  },
};

/** @type {import('./index').DesignTokens} */
const tokens = {
  colors,
  semantic,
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
