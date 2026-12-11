# ADR-0002: Monorepo con Turborepo + pnpm y TypeScript de punta a punta

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

Hay app móvil, web, API y jobs. Lo desarrolla una persona con apoyo de IA, en TypeScript/React.

## Opciones consideradas

1. **Un repositorio por app:** duplica tipos y lógica; los cambios cruzados son lentos.
2. **Monorepo con Turborepo + pnpm:** tipos, esquemas y lógica compartidos; builds con caché.
3. **Monorepo con Nx:** más potente, pero más complejo de lo necesario.

## Decisión

Monorepo con **Turborepo + pnpm workspaces**, **TypeScript estricto** en todo, **Zod** para esquemas compartidos y un **catálogo de pnpm** para fijar versiones comunes. Los paquetes internos se consumen como TypeScript directo, sin paso de build.

## Consecuencias

- Un cambio de dominio se propaga con revisión de tipos a la app, la web y la API.
- pnpm 12 aplica una antigüedad mínima de publicación: paquetes publicados hace menos de un día se rechazan (por seguridad; no se desactiva).
- En Expo hay que declarar explícitamente las dependencias transitivas que Metro necesita (por ejemplo `react-native-css-interop`).
