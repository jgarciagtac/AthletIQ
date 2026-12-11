# CONTINUAR AQUÍ

> **Para cualquier agente de IA:** este es el punto de partida. Léelo completo antes de hacer cualquier cosa y **reescríbelo al cerrar tu sesión** (protocolo en [AGENTS.md](AGENTS.md)).

- **Última actualización:** 2026-12-10, Claude Code (Opus 5.5)
- **Última sesión:** [2026-12-10: Stack, base del monorepo y flujo del MVP](docs/bitacora/2026-12-10-stack-base-y-flujo-mvp.md)

## Estado en una frase

Stack decidido, base del monorepo creada y verificada (sin funcionalidades todavía), flujo del MVP definido y documentado. **Todavía no hay código de producto.**

## ▶ Siguiente paso exacto

1. El dueño revisa y fusiona los PRs abiertos (primero #1, luego el de documentación).
2. Confirmar con el dueño el **orden de los hitos** propuesto en [mvp-alcance.md](docs/producto/mvp-alcance.md#hitos-de-construcción-sugeridos).
3. Empezar el **Hito 1: Acceso** (landing + lista de espera + invitaciones + login con Apple, Google y código + administración + eliminar y exportar cuenta) en una rama `feat/acceso`. Requiere el proyecto de Supabase (ver "Pendientes del dueño").

## Pull Requests abiertos

| PR                                                   | Rama                             | Contenido                                       |
| ---------------------------------------------------- | -------------------------------- | ----------------------------------------------- |
| [#1](https://github.com/jgarciagtac/AthletIQ/pull/1) | `feat/base-monorepo`             | Base del monorepo                               |
| PR de documentación                                  | `docs/producto-adrs-continuidad` | Producto, ADRs y continuidad (apilado sobre #1) |

## Pendientes del dueño (acciones humanas)

- [ ] **Solicitar el acceso al Garmin Connect Developer Program** (urgente: tarda semanas). Verificar si piden empresa constituida.
- [ ] Crear la cuenta de **Apple Developer** (necesaria para HealthKit, WorkoutKit, iniciar sesión con Apple y TestFlight). Definir si es persona física o moral.
- [ ] Crear los proyectos de **Supabase**, **Trigger.dev**, **Railway** y **Vercel**, y una llave de **Anthropic**. Llenar `.env` a partir de `.env.example`.
- [ ] Clientes OAuth de **Google** (iOS, Android, web).
- [ ] Dominio y correo de envío (invitaciones, códigos de acceso, alertas).
- [ ] Términos y condiciones y aviso de privacidad (datos de salud = datos sensibles, LFPDPPP), con asesoría legal.

## Preguntas abiertas (decisiones pendientes del dueño)

1. **Orden de los hitos** de construcción (propuesto en mvp-alcance.md).
2. **PAR-Q con respuesta de riesgo:** ¿se bloquea o se permite continuar con aviso? (propuesta: continuar con aviso).
3. **Después de la carrera A:** propuesta de recuperación + resumen + invitación a la siguiente meta.
4. **Fuerza y movilidad:** ¿video, ilustración o texto? ¿De dónde sale el contenido?
5. **Identidad visual:** logo, paleta definitiva, tipografía. La paleta actual (naranja `brand` + gris `ink`) es provisional.
6. **Umbral de la alerta de costo de IA** (monto mensual).
7. ¿Quién valida las reglas del motor de entrenamiento (entrenador certificado, literatura)?
8. Modelo concreto de Claude para el coach (decidir al construirlo, con la documentación vigente).

## Pendientes técnicos

- [ ] CI en GitHub Actions (typecheck, lint, build) + protección de rama en `master`.
- [ ] Crear `packages/engine` (motor de reglas, TypeScript puro y con pruebas): ADR-0012 y ADR-0013.
- [ ] Ampliar `packages/shared`: catálogo de competencias, tipos de sesión (incluidas fuerza y movilidad) y prioridades B/C ya modeladas.
- [ ] Esquema de base de datos para invitaciones, lista de espera, roles, plan, sesiones, actividades, retroalimentación, memoria del coach y costos de IA (el actual es inicial).
- [ ] Elegir la librería de i18n para web y móvil.
- [ ] Probar la app móvil en un dispositivo o simulador (NativeWind 4.2.7 no está probado oficialmente con el SDK 58).
- [ ] Configurar EAS (`eas.json`) y el identificador de la app (`ios.bundleIdentifier`, `android.package`).

## Avisos para el agente

- **Versiones:** Expo SDK 58, React Native 0.88, Next.js 16.5, Hono 5, TypeScript 6, Tailwind 4 (web) y Tailwind 3 (NativeWind), pnpm 12. **Consulta la documentación vigente; no confíes en tu memoria.**
- pnpm 12 rechaza paquetes publicados hace menos de un día; si falla una instalación por `minimumReleaseAge`, usa una versión anterior. **No desactives la política.**
- En `apps/mobile`, instala dependencias con `pnpm exec expo install`.
- La bitácora documenta problemas ya resueltos: revísala antes de volver a investigar uno.

## Mapa de documentación

- Producto: [visión](docs/producto/vision.md) · [alcance del MVP](docs/producto/mvp-alcance.md) · [flujos](docs/producto/flujos.md)
- Arquitectura: [vista general](docs/arquitectura/vision-general.md) · [ADRs](docs/adr/README.md)
- Historial: [bitácora](docs/bitacora/README.md)
