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
