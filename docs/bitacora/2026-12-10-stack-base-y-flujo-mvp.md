# 2026-12-10: Stack, base del monorepo y flujo del MVP

- **Agente / modelo:** Claude Code (Opus 5.5)
- **Ramas:** `feat/base-monorepo`, `docs/producto-adrs-continuidad`
- **PRs:** [#1 Base del monorepo](https://github.com/jgarciagtac/AthletIQ/pull/1) (abierto), [#2 Documentación](https://github.com/jgarciagtac/AthletIQ/pull/2) (abierto, apilado sobre #1)

## Objetivo de la sesión

1. Decidir en qué plataforma se desarrolla AthletIQ.
2. Crear la base del proyecto.
3. Definir el flujo completo de la app para el MVP mediante rondas de preguntas.
4. Documentarlo todo en documentos de producto, ADRs y archivos de continuidad entre sesiones.

## Qué se hizo

- **Plataforma:** 3 rondas de preguntas → stack confirmado (ADR-0002 a ADR-0011).
- **Base del monorepo** (PR #1): Turborepo + pnpm; `apps/mobile` (Expo SDK 58 + NativeWind), `apps/web` (Next.js 16 + Tailwind 4), `apps/api` (Hono 5), `apps/jobs` (Trigger.dev v4); `packages/` shared, db, api-client, i18n, design-tokens, tsconfig.
  - Verificado: typecheck, lint y build pasan; `GET /health` responde 200; la web carga en español con los tokens; `expo export` genera los bundles de iOS y Android con los estilos de NativeWind compilados. **No se probó en un simulador ni en un dispositivo.**
- **Flujo del MVP:** 4 rondas de preguntas → [flujos.md](../producto/flujos.md), [mvp-alcance.md](../producto/mvp-alcance.md), [vision.md](../producto/vision.md), ADR-0012 a ADR-0021.
- **Continuidad:** `CONTINUAR_AQUI.md`, `AGENTS.md`, `CLAUDE.md`, esta bitácora (ADR-0001).

## Decisiones tomadas

Todas en [`docs/adr/`](../adr/README.md) (0001-0021). Las más relevantes:

- Expo + Next.js con interfaz separada (el dueño pidió **"lo mejor, no lo más rápido"**).
- El MVP incluye **todas las disciplinas** (running, trail, triatlón, ciclismo, natación) + fuerza y movilidad. Se había recomendado solo running; el dueño eligió todas.
- **Cero fricción** como principio rector (comentario del dueño: si toma mucho tiempo meter información, se descarta).
- **IA sin límites en la beta** (el dueño rechazó el límite diario recomendado): solo un tablero de costos y una alerta para el administrador.
- Orden después del MVP: nutrición → social/ranking → cobro → viajes.

## Problemas encontrados y cómo se resolvieron

| Problema                                                                                              | Solución                                                                                            |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| pnpm no estaba instalado y `corepack enable` falló por permisos (`C:\Program Files\nodejs`)           | `npm i -g pnpm` (quedó la v12.29.0)                                                                 |
| pnpm 12 rechaza paquetes publicados hace menos de un día (`minimumReleaseAge`): hono 5.0.1 y rolldown | Rangos `hono ^5.0.0` y regenerar el lockfile (`pnpm clean --lockfile`); la política no se desactivó |
| pnpm 12 bloquea scripts de instalación                                                                | `allowBuilds` en `pnpm-workspace.yaml` (esbuild y @depot/cli permitidos)                            |
| Metro no resolvía `react-native-css-interop/jsx-runtime` (aislamiento de pnpm)                        | Declarado como dependencia directa de `apps/mobile` (0.2.7, la versión de NativeWind 4.2.7)         |
| `expo lint` fallaba con ESLint 10 (`eslint-plugin-react` incompatible)                                | ESLint `^9` en `apps/mobile`                                                                        |
| TypeScript 6 marca error en `import '../global.css'`                                                  | `apps/mobile/css.d.ts` con `declare module '*.css'`                                                 |
| tsdown genera `dist/index.mjs`, no `.js`                                                              | Script `start` de la API apunta a `dist/index.mjs`                                                  |
| No hay Python en el equipo                                                                            | Scripts auxiliares con Node                                                                         |

## Quedó pendiente

Ver la lista vigente en [CONTINUAR_AQUI.md](../../CONTINUAR_AQUI.md).

## Siguiente paso recomendado

Revisar y fusionar los PRs, confirmar el orden de los hitos de construcción y empezar el **Hito 1: Acceso** (requiere un proyecto de Supabase).
