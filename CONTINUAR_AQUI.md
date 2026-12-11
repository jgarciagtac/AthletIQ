# CONTINUAR AQUÍ

> **Para cualquier agente de IA:** este es el punto de partida. Léelo completo antes de hacer cualquier cosa y **reescríbelo al cerrar tu sesión** (protocolo en [AGENTS.md](AGENTS.md)).

- **Última actualización:** 2026-12-11, Claude Code (Opus 5.5)
- **Última sesión:** [2026-12-11 (2): Identidad visual, rondas 3 y 4](docs/bitacora/2026-12-11-identidad-visual-ronda-3.md)

## Estado en una frase

El stack, el flujo del MVP, el orden de los hitos y la base del sistema de diseño (paleta, tipografía y estilo de componentes) están decididos. **La identidad visual sigue en iteración:** la ronda 4 (logotipos Atleta, Medalla y Escudo con cinco letras deportivas; temporada en barras con horas o km; semana como en la ronda 2) espera la elección del dueño. Todavía no hay código de producto.

## ▶ Siguiente paso exacto

1. **Recoger la elección del dueño sobre la ronda 4** ([`ronda-4.html`](docs/diseno/propuestas-identidad/ronda-4.html), artifact de Deska "AthletIQ · Identidad visual"; para cambios, agregar una **nueva revisión a ese mismo artifact**).
   - Letra del nombre: Barlow Condensed, Kanit, Archivo, Sofia Sans o Teko. Nombre de un solo color.
   - Símbolo: Atleta (recomendado), Medalla o Escudo.
   - Temporada: ya elegida la vista de **barras por semana**, con selector horas/km (en km, un deporte a la vez). Confirmar que así queda.
   - Semana: regresa a la versión de la ronda 2 (al dueño no le gustó la versión pulida). Preguntar si el TSS se queda.
   - Base ya aprobada (no volver a decidir): la paleta de Carril (`#F3F7F7`, `#0D2B45`, `#CFE7EA`, `#1C6E7D`, `#F2C230` y `#06182A` para el modo oscuro), Barlow con Barlow Semi Condensed para cifras, botones y campos redondeados, íconos de Carril, la sesión en bloques al estilo TrainingPeaks, la vista semanal y la pantalla "Hoy".
   - Lo que pidió el dueño: lectura fácil, poco "diseño gráfico", nada de ilustraciones, cada número con su unidad, animaciones sutiles y un estilo propio. Los logotipos deben verse **deportivos, no tecnológicos** (rechazó las rondas 1 a 3 por eso o por genéricos), y sin "IQ" en otro color.
2. Con el diseño aprobado: actualizar `packages/design-tokens`, escribir `DESIGN.md` (documentador de la skill Impeccable) y empezar los componentes.
3. El dueño revisa y fusiona los PRs #1 y #2.
4. Empezar el **Hito 1: Acceso** en una rama `feat/acceso`: landing + lista de espera + invitaciones + login con Apple, Google y código + administración + eliminar y exportar cuenta.
   - Desarrollar con **Supabase local** (`npx supabase start`; Docker y la CLI funcionan en el equipo).
   - Ya decidido: correos con **Resend**, invitaciones con enlace y código de un solo uso, administrador definido por `ADMIN_EMAILS`.

## Pull Requests abiertos

| PR                                                   | Rama                             | Contenido                                                                         |
| ---------------------------------------------------- | -------------------------------- | --------------------------------------------------------------------------------- |
| [#1](https://github.com/jgarciagtac/AthletIQ/pull/1) | `feat/base-monorepo`             | Base del monorepo                                                                 |
| [#2](https://github.com/jgarciagtac/AthletIQ/pull/2) | `docs/producto-adrs-continuidad` | Producto, ADRs, continuidad, PRODUCT.md y propuestas de diseño (apilado sobre #1) |

## Pendientes del dueño (acciones humanas)

- [ ] **Solicitar el acceso al Garmin Connect Developer Program** (urgente: tarda semanas). Verificar si piden empresa constituida.
- [ ] Crear la cuenta de **Apple Developer** (HealthKit, WorkoutKit, iniciar sesión con Apple, TestFlight). Definir si es persona física o moral.
- [ ] Crear los proyectos de **Supabase**, **Trigger.dev**, **Railway** y **Vercel**, y una llave de **Anthropic**. Llenar `.env` a partir de `.env.example`.
- [ ] Clientes OAuth de **Google** (iOS, Android, web).
- [ ] **Comprar el dominio de AthletIQ** y asegurar el nombre en tiendas y redes. Cuenta de **Resend**.
- [ ] Buscar un **entrenador certificado** que revise las reglas del motor antes de abrir la beta.
- [ ] Términos y condiciones y aviso de privacidad (datos de salud = datos sensibles, LFPDPPP), con asesoría legal.

## Preguntas abiertas (decisiones pendientes del dueño)

1. **Identidad visual:** letra y símbolo del logotipo (ronda 4) y si el TSS se queda en la semana. La paleta naranja/gris que hoy está en `packages/design-tokens` es provisional y será reemplazada por la de Carril.
2. Modelo concreto de Claude para el coach (decidir al construirlo, con la documentación vigente).

## Pendientes técnicos

- [ ] CI en GitHub Actions (typecheck, lint, build) + protección de rama en `master`.
- [ ] Crear `packages/engine` (motor de reglas, TypeScript puro y con pruebas): ADR-0012 y ADR-0013.
- [ ] Ampliar `packages/shared`: catálogo de competencias y tipos de sesión (incluidas fuerza y movilidad).
- [ ] Esquema de base de datos para invitaciones, lista de espera, roles, plan, sesiones, actividades, retroalimentación, memoria del coach y costos de IA.
- [ ] Elegir la librería de i18n para web y móvil.
- [ ] Probar la app móvil en un dispositivo o simulador (NativeWind 4.2.7 no está probado oficialmente con el SDK 58).
- [ ] Configurar EAS (`eas.json`) y el identificador de la app.

## Avisos para el agente

- **Preguntas al dueño:** siempre como opciones seleccionables, con **etiquetas cortas y sin el símbolo "→"** (las tarjetas con flechas o textos largos no le aparecen). Verifica que lleguen todas las respuestas y repite las que falten.
- **Diseño:** usa la skill Impeccable con `PRODUCT.md`. Los archivos de trabajo de la skill (`apps/web/.impeccable/`) no se versionan. Las propuestas para el dueño van en `docs/diseno/`, nunca en carpetas ocultas (el artifact se ve en blanco).
- **Versiones:** Expo SDK 58, React Native 0.88, Next.js 16.5, Hono 5, TypeScript 6, Tailwind 4 (web) y Tailwind 3 (NativeWind), pnpm 12. **Consulta la documentación vigente; no confíes en tu memoria.**
- pnpm 12 rechaza paquetes publicados hace menos de un día; si falla una instalación por `minimumReleaseAge`, usa una versión anterior. **No desactives la política.**
- En `apps/mobile`, instala dependencias con `pnpm exec expo install`.
- La bitácora documenta problemas ya resueltos: revísala antes de volver a investigar uno.

## Mapa de documentación

- Producto: [PRODUCT.md](PRODUCT.md) · [visión](docs/producto/vision.md) · [alcance del MVP](docs/producto/mvp-alcance.md) · [flujos](docs/producto/flujos.md)
- Diseño: [propuestas de identidad](docs/diseno/propuestas-identidad/index.html) · [ronda 4](docs/diseno/propuestas-identidad/ronda-4.html)
- Arquitectura: [vista general](docs/arquitectura/vision-general.md) · [ADRs](docs/adr/README.md)
- Historial: [bitácora](docs/bitacora/README.md)
