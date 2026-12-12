# AGENTS.md: guía para agentes de IA (Claude, Codex, Gemini, Cursor…)

Este archivo es el protocolo obligatorio para cualquier agente que trabaje en AthletIQ. Su objetivo es que **cualquier modelo pueda retomar el trabajo donde lo dejó el anterior** y que **cada archivo nuevo quede en su lugar**.

AthletIQ es un coach de endurance con IA: arma el plan hacia la carrera del atleta, lo adapta con los datos del reloj y le envía los entrenamientos. Es un monorepo con Turborepo + pnpm y TypeScript estricto.

## 1. Al iniciar una sesión (siempre)

1. Lee [`CONTINUAR_AQUI.md`](CONTINUAR_AQUI.md): estado actual, siguiente paso, pendientes y preguntas abiertas.
2. Lee la entrada más reciente de [`docs/bitacora/`](docs/bitacora/).
3. Antes de decidir algo, revisa [`docs/producto/`](docs/producto/) y los [ADRs](docs/adr/README.md) relacionados.
4. Revisa la rama actual (`git status`, `git branch`) y los PRs abiertos (`gh pr list`).
5. Si vas a tocar `apps/mobile` o `apps/web`, lee también su `AGENTS.md`: Expo SDK 58 y Next.js 16 tienen cambios que no están en tu entrenamiento.
6. Si vas a tocar la interfaz, lee [`DESIGN.md`](DESIGN.md) y [`PRODUCT.md`](PRODUCT.md).

## 2. Mapa del repositorio

Lo marcado con _(planeado)_ todavía no existe; créalo ahí cuando toque.

```
AthletIQ/
├── AGENTS.md            Este protocolo (CLAUDE.md solo lo importa)
├── CONTINUAR_AQUI.md    Estado actual y siguiente paso: empieza aquí
├── PRODUCT.md           Usuarios, propósito, marca y principios (lo usa la skill de diseño)
├── DESIGN.md            Sistema de diseño: colores, tipografía, componentes y reglas
├── README.md            Presentación del proyecto, stack y comandos
├── .env.example         Variables de entorno (el .env real nunca se sube)
├── package.json         Scripts de la raíz (dev, build, lint, typecheck, db:*)
├── pnpm-workspace.yaml  Paquetes del monorepo, catálogo de versiones y políticas de pnpm
├── turbo.json           Tareas de Turborepo
│
├── apps/                Aplicaciones que se despliegan
│   ├── mobile/          App iOS y Android (Expo SDK 58 + Expo Router + NativeWind)
│   │   ├── src/app/         Rutas: cada archivo es una pantalla; _layout.tsx carga fuentes y navegación
│   │   ├── src/app/dev/     Catálogo interno de componentes (solo en desarrollo)
│   │   ├── src/components/ui/  Componentes atómicos de React Native Reusables ajustados a DESIGN.md (ADR-0025)
│   │   ├── src/components/  Componentes compuestos de la app (planeado)
│   │   ├── src/lib/         Lógica de la app; utils.ts (cn) y theme.ts (colores de la navegación)
│   │   ├── components.json  Configuración de React Native Reusables
│   │   ├── assets/images/   Íconos de la app, splash y favicon
│   │   └── app.json         Configuración de Expo (las carpetas ios/ y android/ se generan; no se editan)
│   ├── web/             Web de escritorio, landing y administración (Next.js 16.5 + Tailwind 4)
│   │   ├── src/app/         Rutas del App Router (layout.tsx, page.tsx, globals.css)
│   │   ├── src/components/ui/  Componentes atómicos de shadcn/ui ajustados a DESIGN.md (ADR-0024)
│   │   ├── src/components/  Componentes compuestos de la web (planeado)
│   │   ├── src/lib/         Lógica de la web; utils.ts tiene cn() para unir clases
│   │   ├── src/app/dev/     Catálogo interno de componentes (solo en desarrollo)
│   │   ├── components.json  Configuración de shadcn/ui
│   │   └── public/          Archivos estáticos: logotipo, imágenes (planeado)
│   ├── api/             API con Hono 5 (endpoints de la app, webhooks de Garmin, agente del coach)
│   │   └── src/             app.ts (rutas), env.ts (variables validadas), index.ts (servidor)
│   │       └── routes/      Un archivo por dominio: auth, plan, sesiones, coach… (planeado)
│   └── jobs/            Tareas en segundo plano con Trigger.dev
│       └── src/trigger/     Una tarea por archivo (recalcular planes, procesar sincronizaciones)
│
├── packages/            Código compartido (se consume como TypeScript directo, sin compilar)
│   ├── shared/          Tipos y esquemas Zod del dominio: deportes, fases, metas (domain.ts)
│   ├── engine/          Motor de reglas: periodización, topes de carga, TSS/CTL/ATL/TSB (planeado; ADR-0012 y 0013)
│   ├── db/              Base de datos con Drizzle
│   │   ├── src/schema/      Una tabla o grupo de tablas por archivo; index.ts las reexporta
│   │   └── drizzle/         Migraciones generadas con pnpm db:generate (no se editan a mano)
│   ├── api-client/      Cliente tipado de la API (usa el tipo AppType de apps/api)
│   ├── i18n/            Textos de la app
│   │   └── src/locales/     es.ts (fuente de verdad) y en.ts
│   ├── design-tokens/   Colores, tipografías y radios para Tailwind y NativeWind (index.js + index.d.ts)
│   └── tsconfig/        Configuración base de TypeScript (base.json, node.json)
│
└── docs/                Documentación (todo en español)
    ├── producto/        vision.md, mvp-alcance.md, flujos.md
    ├── arquitectura/    vision-general.md
    ├── adr/             Decisiones: NNNN-titulo.md, más README.md con el índice y 0000-plantilla.md
    ├── bitacora/        Una entrada por sesión: AAAA-MM-DD-tema.md, más README.md con el índice
    └── diseno/
        ├── propuestas-identidad/  Rondas de diseño mostradas al dueño (HTML autocontenido)
        └── marca/                 Archivos finales del logotipo: SVG y PNG (planeado)
```

## 3. Dónde va cada cosa

| Si vas a crear…                                   | Va en                                                                               |
| ------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Una pantalla del teléfono                         | `apps/mobile/src/app/` (las pestañas, en un grupo `(tabs)/`)                        |
| Una página web, de la landing o de administración | `apps/web/src/app/` (grupos de rutas `(marketing)`, `(app)`, `admin`)               |
| Un componente atómico de la web                   | `pnpm dlx shadcn@latest add -c apps/web <nombre>` y ajustarlo a `DESIGN.md`         |
| Un componente atómico del teléfono                | `pnpm dlx @react-native-reusables/cli@0.7.1 add -c apps/mobile <nombre>` (ADR-0025) |
| Un componente visual compuesto                    | `src/components/` de su app (web y móvil no comparten componentes; ADR-0003)        |
| Un endpoint de la API                             | `apps/api/src/routes/<dominio>.ts`, montado en `app.ts`                             |
| Una tarea programada o pesada                     | `apps/jobs/src/trigger/<tarea>.ts`                                                  |
| Una regla de entrenamiento o un cálculo de carga  | `packages/engine` (TypeScript puro, con pruebas junto: `*.test.ts`)                 |
| Un tipo o validación Zod que usan varias apps     | `packages/shared/src/`                                                              |
| Una tabla de la base de datos                     | `packages/db/src/schema/<tabla>.ts` y luego `pnpm db:generate`                      |
| Un texto que ve el usuario                        | `packages/i18n/src/locales/es.ts` (y su traducción en `en.ts`)                      |
| Un color, una fuente o un radio                   | `packages/design-tokens/index.js` + `index.d.ts`, y documentarlo en `DESIGN.md`     |
| Una variable de entorno                           | `.env.example` (con comentario) y la validación en `env.ts` de su app               |
| Una decisión importante                           | `docs/adr/NNNN-titulo.md` con la plantilla, y actualizar el índice                  |
| Una propuesta de diseño para el dueño             | `docs/diseno/` (nunca en carpetas ocultas: el artifact se ve en blanco)             |

**No crees carpetas nuevas en la raíz, en `apps/` ni en `packages/` sin un ADR.** Dentro de una app o un paquete, sigue la estructura de arriba.

## 4. Quién puede importar a quién

- Las **apps** importan **paquetes**; un paquete **nunca** importa una app. La única excepción es `api-client`, que solo importa el **tipo** `AppType` de `apps/api`.
- `shared` no depende de ningún otro paquete interno. `engine` solo dependerá de `shared`.
- `db` solo lo usan `api` y `jobs`: **web y móvil nunca leen ni escriben datos de negocio directo**, sino a través de la API (`api-client`). La única excepción es Supabase Auth, que se usa directo para iniciar sesión.
- Las llaves secretas (Anthropic, Garmin y la de servicio de Supabase) solo viven en `api` y `jobs`.

| App      | Usa                                             |
| -------- | ----------------------------------------------- |
| `mobile` | `api-client`, `i18n`, `shared`, `design-tokens` |
| `web`    | `api-client`, `i18n`, `shared`, `design-tokens` |
| `api`    | `db`, `shared` (y `engine` cuando exista)       |
| `jobs`   | `db`, `shared` (y `engine` cuando exista)       |

## 5. Comandos

| Comando                                         | Qué hace                                        |
| ----------------------------------------------- | ----------------------------------------------- |
| `pnpm install`                                  | Instala todo (Node 24+, pnpm 12)                |
| `pnpm dev:web` · `dev:api` · `dev:mobile`       | Levanta una app (web :3000, API :8787, Expo)    |
| `pnpm typecheck` · `lint` · `build`             | **Deben pasar antes de dar algo por terminado** |
| `pnpm format`                                   | Formatea con Prettier                           |
| `pnpm db:generate` · `db:migrate` · `db:studio` | Migraciones y explorador de la base de datos    |
| `npx supabase start`                            | Supabase local (Docker) para desarrollar        |

- **shadcn/ui (web):** el CLI sobrescribe archivos, así que haz commit antes de `add`. Los colores de shadcn (`--primary`…) se cambian en `semantic` de `packages/design-tokens`, nunca en `globals.css`.
- **React Native Reusables (móvil):** también sobrescribe archivos (commit antes de `add`). Sus variables de color se generan en `apps/mobile/tailwind.config.js` desde los mismos tokens. Cada peso de Barlow es una fuente aparte: usa `font-semibold`, `font-bold`… (ya apuntan al archivo correcto) y no combines `font-numeric` con un peso. Su `doctor` avisa de variables "faltantes": es esperado.
- **Dependencias de la app móvil:** `pnpm exec expo install <paquete>` (no `pnpm add`).
- **Versiones compartidas** (TypeScript, Zod, `@types/node`): en el `catalog` de `pnpm-workspace.yaml`, y en cada `package.json` con `"catalog:"`.
- pnpm 12 rechaza paquetes publicados hace menos de un día. Si falla por `minimumReleaseAge`, usa una versión anterior; **no desactives la política**.

## 6. Reglas de trabajo

- **No vuelvas a decidir lo que ya tiene un ADR aceptado.** Si crees que hay que cambiarlo, propónselo al dueño y, si lo aprueba, crea un ADR nuevo que reemplace al anterior.
- **Las decisiones de producto son del dueño.** Pregúntale con **opciones seleccionables**, con etiquetas cortas y sin el símbolo "→", marcando una opción recomendada y su porqué. No inventes requisitos. Lo que sea estándar técnico lo puedes decidir tú, pero dilo explícitamente.
- **Git:** cada cambio en su rama (`feat/…`, `fix/…`, `docs/…`, `chore/…`) con un PR hacia `master`. Nunca hagas commit directo a `master` (ADR-0011).
- **Idioma:** el código (identificadores) va en inglés; los comentarios, la documentación y los textos de la app, en español (ADR-0010). Los textos van en `packages/i18n`, nunca escritos dentro de los componentes.
- **Seguridad:** nunca subas `.env` ni secretos.
- **Producto:** respeta [los principios de la visión](docs/producto/vision.md#principios-de-producto), sobre todo **cero fricción** y que **el motor de reglas manda sobre la IA**.
- **Diseño:** usa la skill Impeccable con `PRODUCT.md` y `DESIGN.md`. La identidad está aprobada (ADR-0023): se ve deportiva, no tecnológica; cada número lleva su unidad; nada de ilustraciones. Los archivos de trabajo de la skill (`.impeccable/`) no se versionan.
- **Documentación vigente:** Expo SDK 58, React Native 0.88, Next.js 16.5, Hono 5, TypeScript 6, Tailwind 4 (web) y Tailwind 3 (NativeWind). **Consulta la documentación actual; no confíes en tu memoria.**

## 7. Al cerrar la sesión (siempre, aunque el trabajo quede a medias)

1. Crea `docs/bitacora/AAAA-MM-DD-tema-corto.md` con la plantilla de [`docs/bitacora/README.md`](docs/bitacora/README.md). Si ya hay una de ese día, agrega un sufijo (`-2`).
2. **Reescribe [`CONTINUAR_AQUI.md`](CONTINUAR_AQUI.md)** con el estado real: qué se hizo, qué quedó a medias (con archivos y rama), el siguiente paso exacto, los pendientes y las preguntas abiertas.
3. Si hubo ADRs nuevos, actualiza el índice en `docs/adr/README.md`. Si cambió la estructura de carpetas, actualiza la sección 2 de este archivo.
4. Haz commit de esos cambios en la rama de trabajo y súbela.
