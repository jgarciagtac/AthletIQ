# ADR-0025: React Native Reusables para los componentes atómicos de la app móvil

- **Estado:** Aceptado
- **Fecha:** 2026-12-12
- **Decidido por:** dueño del producto (con Claude Code)

## Contexto

La web ya tiene sus componentes atómicos con shadcn/ui y Radix ([ADR-0024](0024-shadcn-ui-componentes-web.md)). La app móvil (Expo SDK 58, NativeWind 4 con Tailwind 3) necesitaba su equivalente. Las dos apps no comparten componentes ([ADR-0003](0003-expo-y-nextjs-con-interfaz-separada.md)), pero sí deben verse y comportarse igual según [`DESIGN.md`](../../DESIGN.md).

## Opciones consideradas

1. **React Native Reusables (RNR):** la versión de shadcn para React Native. Usa NativeWind, las primitivas `@rn-primitives` (misma API que Radix) y los mismos nombres de roles (`primary`, `muted`, `ring`…). Copia el código al proyecto, igual que shadcn. Contras: su CLI (0.7.1) es anterior al SDK 58 y su configuración trae colores de shadcn que hay que reemplazar.
2. **Componentes propios desde cero:** control total, pero más trabajo y sin paridad automática con la web.
3. **Una librería con su propio sistema de estilos** (Tamagui, Gluestack): obligaría a mantener dos sistemas de tokens.

## Decisión

Se usa **React Native Reusables** con NativeWind. El dueño lo eligió. Los componentes viven en `apps/mobile/src/components/ui/` y se agregan con:

```
pnpm dlx @react-native-reusables/cli@0.7.1 add -c apps/mobile <componente>
```

Detalles de la integración (decisiones técnicas):

- **Colores:** las variables de los roles (`--primary`…) se generan en `apps/mobile/tailwind.config.js` desde `semantic` de `packages/design-tokens`, convertidas a canales HSL para que funcionen las transparencias (`bg-primary/90`). El tema oscuro usa `.dark:root` y sigue al sistema. No se escriben colores en `global.css`.
- **Fuentes:** Barlow, Barlow Semi Condensed y Barlow Condensed se cargan con `expo-font` en `src/app/_layout.tsx`. En React Native cada peso es un archivo aparte, así que las clases `font-medium`, `font-semibold` y `font-bold` cambian de archivo y no piden un peso sintético. `font-numeric` y `font-brand` ya traen su peso.
- **Configuración manual:** la base se hizo a mano siguiendo la instalación manual de RNR, y el CLI solo se usa para agregar componentes.
- **Componentes instalados (24):** alert, alert-dialog, avatar, badge, button, card, checkbox, dialog, icon, input, label, progress, radio-group, select, separator, skeleton, switch, tabs, text, textarea, toggle, toggle-group, tooltip y su ayudante native-only-animated-view.
- **Ajustes:** mismas medidas y variantes que la web:
  - Controles de 52px y radio de 14px.
  - Estados con ícono.
  - Pestaña y toggle activos en Carril.
  - Deshabilitado sin transparencia.
  - `Text` con la jerarquía de DESIGN.md como variantes.
- **Catálogo:** la pantalla `/dev/componentes` muestra todos los componentes, solo en desarrollo.

## Consecuencias

- **Paridad web y móvil:** los mismos roles, variantes y medidas, y una API casi idéntica a la de la web.
- **Mantenimiento del código copiado:** el código es nuestro. Las mejoras de RNR no llegan solas y hay que reaplicar los ajustes si se reinstala un componente.
- **Diagnóstico del CLI:** `doctor` avisa que faltan variables de color porque las busca en `global.css`. Es esperado: se generan desde los tokens.
- **Foco en los campos:** React Native no dibuja el halo Boya; el campo enfocado solo cambia el borde a Carril.
- **Pendiente:** probar en un dispositivo o simulador real. Hasta ahora se revisó en el navegador con react-native-web, y NativeWind 4.2.7 no está probado oficialmente con el SDK 58.
