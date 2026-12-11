# AthletIQ

Coach de endurance con IA: adapta tu plan de entrenamiento hacia tu próxima competencia (maratón, ultra de 50/100 km, triatlón) con los datos de tu Garmin o Apple Watch.

> **¿Retomas el trabajo?** Empieza por [`CONTINUAR_AQUI.md`](CONTINUAR_AQUI.md). Los agentes de IA siguen el protocolo de [`AGENTS.md`](AGENTS.md).

## Documentación

- [Visión de producto](docs/producto/vision.md) · [Alcance del MVP](docs/producto/mvp-alcance.md) · [Flujos de la app](docs/producto/flujos.md)
- [Arquitectura](docs/arquitectura/vision-general.md) · [Decisiones (ADRs)](docs/adr/README.md) · [Bitácora de sesiones](docs/bitacora/README.md)

## Stack

| Capa                           | Tecnología                                                                               |
| ------------------------------ | ---------------------------------------------------------------------------------------- |
| Monorepo                       | Turborepo + pnpm, TypeScript estricto                                                    |
| App móvil (iOS y Android)      | Expo (React Native) + Expo Router + NativeWind                                           |
| Web (escritorio + landing)     | Next.js + Tailwind CSS, desplegada en Vercel                                             |
| API                            | Hono sobre Node, desplegada en Railway                                                   |
| Base de datos, login, archivos | Supabase (Postgres) + Drizzle ORM                                                        |
| Tareas en segundo plano        | Trigger.dev                                                                              |
| IA del coach                   | Anthropic (Claude)                                                                       |
| Relojes                        | Garmin Connect Developer Program + HealthKit/WorkoutKit (iOS) + Health Connect (Android) |
| Idiomas                        | Español al lanzar, base lista para inglés                                                |

## Estructura

```
apps/
  mobile/   App Expo (iOS / Android). Rutas en src/app/
  web/      App Next.js. Rutas en src/app/
  api/      API Hono (webhooks de Garmin, agente, endpoints de la app)
  jobs/     Tareas de Trigger.dev (recalcular planes, procesar sincronizaciones)
packages/
  shared/         Tipos y esquemas Zod del dominio (deportes, fases, metas)
  db/             Esquema Drizzle, migraciones y cliente de Postgres
  api-client/     Cliente tipado de la API (lo usan web y móvil)
  i18n/           Textos de la app (es / en)
  design-tokens/  Colores, tipografías y radios compartidos por Tailwind y NativeWind
  tsconfig/       Configuración base de TypeScript
```

Los paquetes internos se consumen como TypeScript directo (sin paso de build); la API los empaqueta con `tsdown` al construir.

## Primeros pasos

Requisitos: Node 24+ y pnpm (`npm i -g pnpm`).

```bash
pnpm install
cp .env.example .env      # y llena los valores
```

| Comando            | Qué hace                                        |
| ------------------ | ----------------------------------------------- |
| `pnpm dev:web`     | Web en http://localhost:3000                    |
| `pnpm dev:api`     | API en http://localhost:8787 (`/health`)        |
| `pnpm dev:mobile`  | Servidor de Expo (abre en Expo Go o simulador)  |
| `pnpm dev`         | Todo lo anterior a la vez                       |
| `pnpm typecheck`   | Revisión de tipos en todo el monorepo           |
| `pnpm lint`        | Lint en todo el monorepo                        |
| `pnpm build`       | Build de producción (web y API)                 |
| `pnpm db:generate` | Genera migraciones a partir del esquema Drizzle |
| `pnpm db:migrate`  | Aplica las migraciones en Supabase              |
| `pnpm db:studio`   | Explorador visual de la base de datos           |

Trigger.dev se corre aparte: `pnpm --filter @athletiq/jobs dev:trigger` (requiere `npx trigger.dev login` y el `TRIGGER_PROJECT_REF`).

## Notas

- **Apple Watch** solo se puede leer y recibir entrenamientos desde la app de iPhone (HealthKit/WorkoutKit no tienen API web). Para eso se necesita un _development build_ de Expo (no Expo Go) y una Mac o EAS Build.
- **Garmin** requiere aprobación en el [Garmin Connect Developer Program](https://developer.garmin.com/gc-developer-program/); conviene solicitarla cuanto antes.
- **Diseño:** cualquier color o tipografía se cambia en `packages/design-tokens/index.js` y aplica en web y móvil.
- **Textos:** se agregan primero en `packages/i18n/src/locales/es.ts`; TypeScript obliga a traducirlos en `en.ts`.
- **Dependencias en la app móvil:** instálalas con `pnpm exec expo install <paquete>` para que coincidan con el SDK de Expo.
