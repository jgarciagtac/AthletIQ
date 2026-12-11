# CONTINUAR AQUÍ

> **Para cualquier agente de IA:** este es el punto de partida. Léelo completo antes de hacer cualquier cosa y **reescríbelo al cerrar tu sesión** (protocolo en [AGENTS.md](AGENTS.md)).

- **Última actualización:** 2026-12-10 (noche), Claude Code (Opus 5.5)
- **Última sesión:** [2026-12-10: Stack, base del monorepo y flujo del MVP](docs/bitacora/2026-12-10-stack-base-y-flujo-mvp.md)

## Estado en una frase

Stack decidido, base del monorepo creada y verificada (sin funcionalidades todavía), flujo del MVP definido y documentado. **Todavía no hay código de producto.**

## ▶ Siguiente paso exacto

1. El dueño revisa y fusiona los PRs abiertos (primero #1, luego #2).
2. ~~Confirmar el orden de los hitos~~: confirmado (ver [mvp-alcance.md](docs/producto/mvp-alcance.md#hitos-de-construcción)).
3. **Sesión de diseño (en curso, ronda 2):** el dueño eligió como base del sistema la paleta y tipografía (Barlow) de "Carril", botones redondeados, íconos de Carril, la gráfica de sesión por bloques (estilo TrainingPeaks) de "Programa" y campos sencillos de "Estándar". Rechazó el logo de Carril (se ve de tecnología, no deportivo) y la barra de rayitas de Programa. Pidió: temporada en el "terreno" de cada deporte (ruta: marcas de km; trail: perfil de desnivel; bici: perfil de puerto; natación: carriles; triatlón: los tres tramos), vista semanal con cumplimiento, animaciones sutiles, estilo propio (no genérico de fitness) y lectura fácil. Ronda 2 en [`docs/diseno/propuestas-identidad/sistema.html`](docs/diseno/propuestas-identidad/sistema.html) (también artifact de Deska) con 4 logotipos (Zancada, Cima, Ritmo, Meta). **Falta: que elija logotipo y valide la ronda 2.** Después: llevar a `packages/design-tokens`, escribir `DESIGN.md` y construir componentes.
4. Empezar el **Hito 1: Acceso** (landing + lista de espera + invitaciones + login con Apple, Google y código + administración + eliminar y exportar cuenta) en una rama `feat/acceso`.
   - Desarrollar con **Supabase local** (`npx supabase start`; Docker y la CLI ya funcionan en el equipo). El proyecto en la nube se conecta después.
   - Ya decidido para este hito: correos con **Resend**, invitaciones con enlace y código de un solo uso, administrador definido por la variable `ADMIN_EMAILS`.

## Pull Requests abiertos

| PR                                                   | Rama                             | Contenido                                       |
| ---------------------------------------------------- | -------------------------------- | ----------------------------------------------- |
| [#1](https://github.com/jgarciagtac/AthletIQ/pull/1) | `feat/base-monorepo`             | Base del monorepo                               |
| [#2](https://github.com/jgarciagtac/AthletIQ/pull/2) | `docs/producto-adrs-continuidad` | Producto, ADRs y continuidad (apilado sobre #1) |

## Pendientes del dueño (acciones humanas)

- [ ] **Solicitar el acceso al Garmin Connect Developer Program** (urgente: tarda semanas). Verificar si piden empresa constituida.
- [ ] Crear la cuenta de **Apple Developer** (necesaria para HealthKit, WorkoutKit, iniciar sesión con Apple y TestFlight). Definir si es persona física o moral.
- [ ] Crear los proyectos de **Supabase**, **Trigger.dev**, **Railway** y **Vercel**, y una llave de **Anthropic**. Llenar `.env` a partir de `.env.example`.
- [ ] Clientes OAuth de **Google** (iOS, Android, web).
- [ ] **Comprar el dominio de AthletIQ** (el nombre es definitivo) y asegurar el nombre en tiendas y redes. Cuenta de **Resend** para el correo de envío.
- [ ] Buscar un **entrenador certificado** que revise las reglas del motor antes de abrir la beta.
- [ ] Términos y condiciones y aviso de privacidad (datos de salud = datos sensibles, LFPDPPP), con asesoría legal.

## Preguntas abiertas (decisiones pendientes del dueño)

1. **Identidad visual** (se resuelve en la sesión de diseño). La paleta actual (naranja `brand` + gris `ink`) es provisional.
2. Modelo concreto de Claude para el coach (decidir al construirlo, con la documentación vigente).

Resueltas el 2026-12-10 en [ADR-0022](docs/adr/0022-decisiones-complementarias-del-mvp.md): PAR-Q de riesgo, después de la carrera A, formato de fuerza y movilidad, umbral de la alerta de costo (100 USD), validación del motor y nombre definitivo.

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
