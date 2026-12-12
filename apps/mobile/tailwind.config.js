const tokens = require('@athletiq/design-tokens');
const { hairlineWidth } = require('nativewind/theme');

// "#0d2b45" -> "208 68% 16%": React Native Reusables usa hsl(var(--x) / <alpha-value>)
// para poder aplicar transparencias (bg-primary/80).
function hexToHslChannels(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  const f = (x) => Math.round(x * 10) / 10;
  return `${f(h)} ${f(s * 100)}% ${f(l * 100)}%`;
}

const toVars = (roles) =>
  Object.fromEntries(
    Object.entries(roles).map(([role, hex]) => [`--${role}`, hexToHslChannels(hex)]),
  );

const role = (name) => `hsl(var(--${name}) / <alpha-value>)`;

// Mismos tokens que usa la web (apps/web/tailwind.config.ts). Los roles semánticos
// (primary, muted, ring…) los usan los componentes de React Native Reusables (ADR-0025).
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ...tokens.colors,
        border: role('border'),
        input: role('input'),
        ring: role('ring'),
        background: role('background'),
        foreground: role('foreground'),
        primary: { DEFAULT: role('primary'), foreground: role('primary-foreground') },
        secondary: { DEFAULT: role('secondary'), foreground: role('secondary-foreground') },
        destructive: { DEFAULT: role('destructive'), foreground: role('primary-foreground') },
        muted: { DEFAULT: role('muted'), foreground: role('muted-foreground') },
        accent: { DEFAULT: role('accent'), foreground: role('accent-foreground') },
        popover: { DEFAULT: role('popover'), foreground: role('popover-foreground') },
        card: { DEFAULT: role('card'), foreground: role('card-foreground') },
      },
      // Nombres con los que expo-font registra cada archivo (ver src/app/_layout.tsx).
      // font-numeric y font-brand ya traen su peso: no se combinan con font-bold.
      fontFamily: {
        sans: ['Barlow_400Regular'],
        numeric: ['BarlowSemiCondensed_700Bold'],
        brand: ['BarlowCondensed_800ExtraBold_Italic'],
      },
      borderRadius: {
        ...tokens.borderRadius,
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xl: tokens.borderRadius.card,
      },
      borderWidth: { hairline: hairlineWidth() },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  future: { hoverOnlyWhenSupported: true },
  // En React Native cada peso de Barlow es una fuente distinta: las clases de peso
  // (font-semibold…) cambian de archivo en lugar de pedir un peso sintético.
  corePlugins: { fontWeight: false },
  plugins: [
    require('tailwindcss-animate'),
    ({ addUtilities }) =>
      addUtilities({
        '.font-normal': { fontFamily: 'Barlow_400Regular' },
        '.font-medium': { fontFamily: 'Barlow_500Medium' },
        '.font-semibold': { fontFamily: 'Barlow_600SemiBold' },
        '.font-bold': { fontFamily: 'Barlow_700Bold' },
        '.font-extrabold': { fontFamily: 'Barlow_700Bold' },
      }),
    // Variables de los roles semánticos generadas desde packages/design-tokens.
    // ".dark:root" es la forma que NativeWind entiende para el tema oscuro.
    ({ addBase }) =>
      addBase({
        ':root': { ...toVars(tokens.semantic.light), '--radius': tokens.borderRadius.control },
        '.dark:root': toVars(tokens.semantic.dark),
      }),
  ],
};
