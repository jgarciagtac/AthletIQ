import tokens from '@athletiq/design-tokens';
import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';

const { light, dark } = tokens.semantic;

// Colores de la navegación (encabezados, fondo entre pantallas) con los mismos
// roles semánticos que usan los componentes (ADR-0025).
export const NAV_THEME: Record<'light' | 'dark', Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      background: light.background,
      border: light.border,
      card: light.card,
      notification: light.destructive,
      primary: light.primary,
      text: light.foreground,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      background: dark.background,
      border: dark.border,
      card: dark.card,
      notification: dark.destructive,
      primary: dark.primary,
      text: dark.foreground,
    },
  },
};
