# 2026-12-11 (2): Identidad visual, rondas 3 y 4 (aprobada)

- **Agente / modelo:** Claude Code (Opus 5.5) con la skill de diseño Impeccable
- **Ramas:** `docs/producto-adrs-continuidad` (rondas y ADR-0023) y `feat/sistema-de-diseno` (tokens y `DESIGN.md`)
- **PRs:** [#1](https://github.com/jgarciagtac/AthletIQ/pull/1) y [#2](https://github.com/jgarciagtac/AthletIQ/pull/2), más el PR de `feat/sistema-de-diseno` (apilado sobre #2)

## Objetivo de la sesión

Entender por qué no convenció la ronda 2, iterar el diseño hasta aprobarlo y llevarlo al código.

## Qué dijo el dueño de la ronda 2

- **Logotipos:** muy genéricos; no transmiten qué es la app.
- **Temporada:** difícil de leer y demasiado ilustrada. Lo que más confunde: cada gráfica usaba una unidad distinta (sesiones, km, TSS, horas) y los números no se entendían; además "es demasiado y me pierdo".
- **Semana y "Hoy":** están bien, aunque pueden mejorar.
- **Ronda 3:** quiere varias opciones nuevas.

## Qué se hizo

- **Ronda 3:** [`ronda-3.html`](../diseno/propuestas-identidad/ronda-3.html), agregada como nueva revisión del artifact de Deska "AthletIQ · Identidad visual".
  - **Logotipos:** Dorsal, Pista y Cinta, con "IQ" en otro tono.
  - **Temporada:** todo en horas, en tres versiones (solo las fases, horas por semana y tabla de fases).
  - **Semana:** una versión pulida, sin TSS y con una barra segmentada.
- **Comentarios del dueño sobre la ronda 3:**
  - Logotipos: ninguno. "Se ve demasiado tecnológico y nada enfocado en deporte." No le gusta la letra ni que "IQ" vaya en otro color.
  - Temporada: eligió **horas por semana**, y quiere verla también en **km**.
  - Semana pulida: no. "Se veía mucho mejor como la mostrabas antes"; no le gustó la barra segmentada.
- **Ronda 4:** [`ronda-4.html`](../diseno/propuestas-identidad/ronda-4.html), otra revisión del mismo artifact.
  - Cinco letras deportivas para el nombre, que se pueden probar sobre los logotipos.
  - Tres símbolos de deporte: Atleta, Medalla y Escudo.
  - La temporada con selector **horas / km**. En km se ve un deporte a la vez, porque sumar km de distintos deportes no tiene sentido (decisión técnica del agente).
  - La semana regresa a la ronda 2.
- **Aprobación:** letra **Barlow Condensed**, símbolo **Atleta** y **el TSS se queda** en la semana.
- Se registró en **[ADR-0023](../adr/0023-identidad-visual.md)** y en `PRODUCT.md`.
- **En la rama `feat/sistema-de-diseno`:**
  - `packages/design-tokens` tiene la paleta aprobada:
    - Colores: `canvas`, `ink`, `water`, `pool`, `buoy`, `night`, `zone.1-5`, `success`, `warning` y `danger`.
    - Tipografías: `sans`, `numeric` y `brand`.
    - Radios: `control`, `card` y `pill`.
  - La web carga Barlow, Barlow Semi Condensed y Barlow Condensed con `next/font`.
  - Las pantallas de muestra (web y móvil) usan los tokens nuevos.
  - Se escribió [`DESIGN.md`](../../DESIGN.md).
  - `typecheck`, `lint` y `build` pasan.

## Decisiones tomadas

- ADR-0023: la identidad visual aprobada.
- Técnicas, del agente:
  - Los nombres de los tokens y la idea rectora de `DESIGN.md` ("El carril").
  - No se genera el archivo auxiliar `.impeccable/design.json`, porque los archivos de trabajo de la skill no se versionan.

## Problemas encontrados y cómo se resolvieron

| Problema                                                        | Solución                                                                                       |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| El logotipo "Pista" parecía una lupa (ícono de buscar)          | Se cambió la colita diagonal por una recta horizontal.                                         |
| El clic del navegador de Deska falló ("switch_workspace first") | Las pruebas de interacción se hicieron con `preview_evaluate`, haciendo clic desde JavaScript. |

## Quedó pendiente

- La app móvil todavía no carga las fuentes Barlow (hace falta `expo-font` con `@expo-google-fonts/barlow`, instalado con `pnpm exec expo install`); hoy usa la del sistema.
- Dibujar el logotipo final en sus tamaños (ícono de la app, favicon, claro y oscuro) como archivos SVG y PNG.

## Siguiente paso recomendado

Que el dueño fusione los PRs #1, #2 y el de `feat/sistema-de-diseno`. Después, arrancar el **Hito 1: Acceso** con la identidad nueva.

## Continuación: AGENTS.md y componentes atómicos con shadcn/ui

- **AGENTS.md reestructurado** (PR #4, rama `docs/agents-estructura`): incluye el mapa completo de carpetas, una tabla de dónde va cada cosa, las reglas de importación entre apps y paquetes, los comandos y el protocolo. Tiene menos de 200 líneas.
- **shadcn/ui en la web** (rama `feat/componentes-web`, [ADR-0024](../adr/0024-shadcn-ui-componentes-web.md)). Lo pidió el dueño; la variante Radix la eligió el agente.
  - Se inicializó con `shadcn@4.24.1 init -c apps/web -t next -b radix -p nova` y se instalaron 23 componentes atómicos.
  - El primer commit guarda los componentes tal como los instaló shadcn; el segundo los ajusta a `DESIGN.md`:
    - Botones, campos y selector de 52px.
    - Foco con borde Carril y halo Boya.
    - Variantes de estado en Badge.
    - Pestañas con la activa en Carril.
    - Interruptores, casillas y deslizador más grandes.
  - Los roles de color de shadcn se generan desde `semantic` en `packages/design-tokens`, mediante un plugin en `apps/web/tailwind.config.ts`.
  - El tema oscuro sigue el sistema; se quitó `@custom-variant dark`.
  - Catálogo interno en `/dev/componentes`, que en producción responde 404. Se revisó en los temas claro y oscuro: los colores, radios, alturas y fuentes calculados coinciden con los tokens.

### Problemas encontrados

| Problema                                                     | Solución                                                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `shadcn init` metió la fuente Geist y la paleta gris         | Se quitó Geist del layout y se reescribió `globals.css` sin valores; los colores salen de los tokens.              |
| Los componentes importan `cn` de un paquete npm llamado `cn` | Se verificó que es el paquete oficial de shadcn (`shadcn-ui/cn`). Los componentes ahora importan de `@/lib/utils`. |
| `rounded-lg` y `rounded-control` no se combinan bien en `cn` | Los componentes usan los radios de shadcn: `--radius` = 14px, `rounded-xl` ≈ 16px.                                 |
| El puerto 3000 lo usa otro proyecto del dueño (FuelRadar)    | `next dev` se levantó en el 3002 automáticamente; no se tocó el otro proceso.                                      |
| Advertencia de React: "value y defaultValue" en InputOTP     | Era del catálogo de ejemplo (`defaultValue` en InputOTP); se quitó.                                                |

### Pendiente

- Decidir el equivalente de shadcn para la app móvil (React Native Reusables u otro).
- La advertencia `MODULE_TYPELESS_PACKAGE_JSON` de `tailwind.config.ts` al construir la web ya existía; no afecta.
