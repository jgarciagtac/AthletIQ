# ADR-0009: Tailwind (web) + NativeWind (móvil) con tokens de diseño compartidos

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

Dos interfaces (ADR-0003) que deben verse como un solo producto.

## Opciones consideradas

1. **Tailwind + NativeWind con tokens compartidos:** mismo lenguaje de estilos y un solo sistema de diseño.
2. **Tamagui en ambas:** más componentes compartidos, curva de aprendizaje alta y dependencia de la librería.
3. **Estilos separados:** el diseño se desalinea con el tiempo.

## Decisión

**Opción 1.** Los tokens (colores, tipografías, radios) viven en `packages/design-tokens` y los consumen `apps/web/tailwind.config.ts` (Tailwind 4 vía `@config`) y `apps/mobile/tailwind.config.js` (NativeWind).

## Consecuencias

- Se usa **NativeWind 4.2.7 (estable, Tailwind 3)**, probado oficialmente hasta el SDK 57 de Expo; aquí corre con el SDK 58. NativeWind 5 (Tailwind 4) sigue en versión candidata: evaluar la migración cuando salga estable.
- La paleta actual es provisional hasta definir la identidad visual.
