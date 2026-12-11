# 2026-12-11 (2): Identidad visual, ronda 3

- **Agente / modelo:** Claude Code (Opus 5.5) con la skill de diseño Impeccable
- **Rama:** `docs/producto-adrs-continuidad`
- **PRs:** [#1](https://github.com/jgarciagtac/AthletIQ/pull/1) y [#2](https://github.com/jgarciagtac/AthletIQ/pull/2), los dos abiertos

## Objetivo de la sesión

Entender por qué no convenció la ronda 2 e iterar el diseño.

## Qué dijo el dueño de la ronda 2

- **Logotipos:** muy genéricos; no transmiten qué es la app.
- **Temporada:** difícil de leer y demasiado ilustrada. Lo que más confunde: cada gráfica usaba una unidad distinta (sesiones, km, TSS, horas) y los números no se entendían; además "es demasiado y me pierdo".
- **Semana y "Hoy":** están bien, aunque pueden mejorar.
- **Ronda 3:** quiere varias opciones nuevas.

## Qué se hizo

- **Ronda 3:** [`ronda-3.html`](../diseno/propuestas-identidad/ronda-3.html), agregada como nueva revisión del artifact de Deska "AthletIQ · Identidad visual". También se actualizó `index.html`.
  - **Logotipos:** tres conceptos que salen de objetos de una carrera de resistencia.
    - **Dorsal** (recomendado): un dorsal con una A, la "carrera A".
    - **Pista:** la Q de IQ como pista con dos carriles y una recta de salida.
    - **Cinta:** una A que cruza la cinta de meta.
    - El nombre se escribe con "IQ" en otro tono.
  - **Temporada:** una sola unidad para todos los deportes (**horas por semana**) y cada número con su unidad. Tres versiones: A · Solo las fases, B · Horas por semana (interactiva, con detalle por semana) y C · Tabla de fases. Ya no se usa el "terreno de cada deporte" ni las pestañas por perfil.
  - **Semana:** sin TSS, el tiempo de la semana en una sola barra segmentada, la duración en el mismo formato todos los días, sin etiqueta en los días que faltan, y una versión para teléfono en lista.

## Decisiones tomadas

- Regla de diseño: **una sola unidad (horas) en las vistas de temporada y semana, y cada número con su unidad**. Se deriva del comentario del dueño; falta que la confirme al elegir.
- El "mundo visual" de la temporada como terreno de cada deporte queda descartado por el comentario del dueño ("demasiado ilustrada").

## Quedó pendiente

- Que el dueño elija logotipo y versión de temporada de la ronda 3, y diga si la semana pulida queda aprobada.

## Siguiente paso recomendado

Con lo elegido: pulir el logotipo, actualizar `packages/design-tokens`, escribir `DESIGN.md` y empezar el Hito 1.
