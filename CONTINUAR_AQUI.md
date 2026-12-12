# CONTINUAR AQUÍ

> **Para cualquier agente de IA:** este es el punto de partida. Léelo completo antes de hacer cualquier cosa y **reescríbelo al cerrar tu sesión** (protocolo en [AGENTS.md](AGENTS.md)).

- **Última actualización:** 2026-12-12, Claude Code (Opus 5.5)
- **Última sesión:** [2026-12-12: Componentes atómicos de la app móvil](docs/bitacora/2026-12-12-componentes-movil.md)

## Estado en una frase

El stack, el flujo del MVP, el orden de los hitos y **la identidad visual** están decididos ([ADR-0023](docs/adr/0023-identidad-visual.md)). Los tokens de diseño y `DESIGN.md` están en el PR #3, el nuevo `AGENTS.md` (mapa de carpetas y dónde va cada cosa) en el #4, los **componentes atómicos de la web con shadcn/ui** (ADR-0024) en el #5 y los **del teléfono con React Native Reusables** (ADR-0025) en el #6. Todavía no hay código de producto.

## ▶ Siguiente paso exacto

1. **El dueño revisa y fusiona los PRs #1 a #6, en ese orden** (están apilados). Puede ver los componentes en `/dev/componentes`: en la web con `pnpm dev:web` y en el teléfono con `pnpm dev:mobile`.
2. **Probar la app móvil en un dispositivo o simulador** (iOS y Android): fuentes Barlow, menús que usan `PortalHost` (Select, Tooltip, Dialog) y tema oscuro.
3. Empezar el **Hito 1: Acceso** en una rama `feat/acceso` (desde `master` ya fusionado, o apilada sobre #5): landing + lista de espera + invitaciones + login con Apple, Google y código + administración + eliminar y exportar cuenta.
   - **Diseño:** sigue [`DESIGN.md`](DESIGN.md) y la skill Impeccable. La landing es una superficie "Persuade": hay que proponerle al dueño la estructura antes de construirla.
   - Desarrollar con **Supabase local** (`npx supabase start`; Docker y la CLI funcionan en el equipo).
   - Ya decidido: correos con **Resend**, invitaciones con enlace y código de un solo uso, administrador definido por `ADMIN_EMAILS`.
4. Antes o durante el Hito 1 (pendientes del sistema de diseño):
   - Producir los archivos del logotipo: SVG y PNG del símbolo Atleta con el nombre, ícono de la app, favicon y versiones clara y oscura. La referencia es `#m-atleta` en [`ronda-4.html`](docs/diseno/propuestas-identidad/ronda-4.html).

## Identidad visual aprobada (no volver a decidir)

- **Logotipo:** símbolo **Atleta** (un corredor en zancada cuyas piernas forman la A, con la cabeza amarilla) más **AthletIQ** en Barlow Condensed ExtraBold Italic, de un solo color.
- **Paleta:** `#F3F7F7`, `#0D2B45`, `#CFE7EA`, `#1C6E7D`, `#F2C230` y `#06182A` (modo oscuro).
- **Tipografía:** Barlow para la interfaz y Barlow Semi Condensed para las cifras.
- **Temporada:** barras por semana con selector horas/km.
- **Semana:** la vista de la ronda 2, con sesiones, tiempo y TSS.
- **"Hoy":** la de la ronda 2.
- **Lo que pidió el dueño:**
  - Que se vea deportivo, no tecnológico.
  - Lectura fácil, sin ilustraciones.
  - Cada número con su unidad.
  - Animaciones sutiles.
  - Sin "IQ" en otro color.

## Pull Requests abiertos

| PR                                                   | Rama                             | Contenido                                                                                                          |
| ---------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [#1](https://github.com/jgarciagtac/AthletIQ/pull/1) | `feat/base-monorepo`             | Base del monorepo                                                                                                  |
| [#2](https://github.com/jgarciagtac/AthletIQ/pull/2) | `docs/producto-adrs-continuidad` | Producto, ADRs (hasta el 0023), continuidad, PRODUCT.md y propuestas de diseño (apilado sobre #1)                  |
| [#3](https://github.com/jgarciagtac/AthletIQ/pull/3) | `feat/sistema-de-diseno`         | Tokens de diseño aprobados, Barlow en la web y DESIGN.md (apilado sobre #2)                                        |
| [#4](https://github.com/jgarciagtac/AthletIQ/pull/4) | `docs/agents-estructura`         | AGENTS.md con el mapa de carpetas, dónde va cada cosa y reglas de importación (apilado sobre #3)                   |
| [#5](https://github.com/jgarciagtac/AthletIQ/pull/5) | `feat/componentes-web`           | shadcn/ui (Radix): 23 componentes atómicos ajustados a DESIGN.md y catálogo en /dev/componentes (apilado sobre #4) |
| [#6](https://github.com/jgarciagtac/AthletIQ/pull/6) | `feat/componentes-movil`         | React Native Reusables: 24 componentes atómicos, Barlow cargada y catálogo en /dev/componentes (apilado sobre #5)  |

## Pendientes del dueño (acciones humanas)

- [ ] **Solicitar el acceso al Garmin Connect Developer Program** (urgente: tarda semanas). Verificar si piden empresa constituida.
- [ ] Crear la cuenta de **Apple Developer** (HealthKit, WorkoutKit, iniciar sesión con Apple, TestFlight). Definir si es persona física o moral.
- [ ] Crear los proyectos de **Supabase**, **Trigger.dev**, **Railway** y **Vercel**, y una llave de **Anthropic**. Llenar `.env` a partir de `.env.example`.
- [ ] Clientes OAuth de **Google** (iOS, Android, web).
- [ ] **Comprar el dominio de AthletIQ** y asegurar el nombre en tiendas y redes. Cuenta de **Resend**.
- [ ] Buscar un **entrenador certificado** que revise las reglas del motor antes de abrir la beta.
- [ ] Términos y condiciones y aviso de privacidad (datos de salud = datos sensibles, LFPDPPP), con asesoría legal.

## Preguntas abiertas (decisiones pendientes del dueño)

1. Modelo concreto de Claude para el coach (decidir al construirlo, con la documentación vigente).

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
- **Diseño:** usa la skill Impeccable con `PRODUCT.md`. Los archivos de trabajo de la skill (`.impeccable/`) no se versionan. Las propuestas para el dueño van en `docs/diseno/`, nunca en carpetas ocultas (el artifact se ve en blanco).
- **Versiones:** Expo SDK 58, React Native 0.88, Next.js 16.5, Hono 5, TypeScript 6, Tailwind 4 (web) y Tailwind 3 (NativeWind), pnpm 12. **Consulta la documentación vigente; no confíes en tu memoria.**
- pnpm 12 rechaza paquetes publicados hace menos de un día; si falla una instalación por `minimumReleaseAge`, usa una versión anterior. **No desactives la política.**
- En `apps/mobile`, instala dependencias con `pnpm exec expo install`. Los componentes atómicos se agregan con el CLI de React Native Reusables (ver AGENTS.md); haz commit antes, porque sobrescribe archivos.
- La bitácora documenta problemas ya resueltos: revísala antes de volver a investigar uno.

## Mapa de documentación

- Producto: [PRODUCT.md](PRODUCT.md) · [visión](docs/producto/vision.md) · [alcance del MVP](docs/producto/mvp-alcance.md) · [flujos](docs/producto/flujos.md)
- Diseño: [DESIGN.md](DESIGN.md) · [ADR-0023](docs/adr/0023-identidad-visual.md) · [propuestas de identidad](docs/diseno/propuestas-identidad/index.html) · [ronda 4](docs/diseno/propuestas-identidad/ronda-4.html)
- Arquitectura: [vista general](docs/arquitectura/vision-general.md) · [ADRs](docs/adr/README.md)
- Historial: [bitácora](docs/bitacora/README.md)
