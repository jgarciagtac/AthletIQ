# 2026-12-11: Decisiones complementarias e identidad visual (rondas 1 y 2)

- **Agente / modelo:** Claude Code (Opus 5.5) con la skill de diseño Impeccable
- **Rama:** `docs/producto-adrs-continuidad`
- **PRs:** [#1](https://github.com/jgarciagtac/AthletIQ/pull/1) y [#2](https://github.com/jgarciagtac/AthletIQ/pull/2), los dos abiertos; #2 está apilado sobre #1

> Esta sesión continuó la del [2026-12-10](2026-12-10-stack-base-y-flujo-mvp.md) en el mismo hilo.

## Objetivo de la sesión

Cerrar las preguntas abiertas del MVP, confirmar el orden de los hitos y definir la identidad visual antes de construir la landing del Hito 1.

## Qué se hizo

- **Preguntas abiertas resueltas:** documentadas en [ADR-0022](../adr/0022-decisiones-complementarias-del-mvp.md).
  - PAR-Q de riesgo: el atleta continúa después de un aviso y el coach empieza más conservador.
  - Después de la carrera: recuperación, resumen y siguiente meta.
  - Fuerza y movilidad: biblioteca propia de ~40 ejercicios.
  - Alerta de costo de IA: 100 USD al mes.
  - Validación del motor: literatura publicada más un entrenador certificado.
  - Nombre: AthletIQ es definitivo.
- **Orden de los hitos confirmado** ([mvp-alcance.md](../producto/mvp-alcance.md#hitos-de-construcción)).
- **[PRODUCT.md](../../PRODUCT.md) creado:** registra los datos del producto que usa la skill Impeccable. La plataforma es adaptativa, la accesibilidad es WCAG 2.2 AA con contraste para leer a pleno sol y objetivos táctiles grandes, y no se inventan testimonios ni cifras.
- **Ronda 1 de identidad:** tres direcciones en [`docs/diseno/propuestas-identidad/`](../diseno/propuestas-identidad/index.html).
  - A · Carril: la alberca.
  - B · Programa: retícula de evento.
  - C · Estándar: el estándar de la categoría.
- **Comentarios del dueño sobre la ronda 1:**
  - Le gustó la sencillez y la lectura fácil, sin saturar.
  - De Carril tomó la paleta, la tipografía Barlow, los botones redondeados, los íconos y la pantalla "Hoy".
  - De Programa tomó la gráfica de sesión por bloques, al estilo TrainingPeaks, y la tabla de temporada.
  - De Estándar tomó los botones y campos sencillos.
  - No le gustó el logo de Carril ("se ve de tecnología, no deportivo") ni la barra de rayitas de progreso de Programa.
  - Pidió que la temporada se vea en el "terreno" de cada deporte, una vista semanal con cumplimiento, animaciones sutiles y un estilo propio que no sea genérico de fitness.
- **Ronda 2:** [`sistema.html`](../diseno/propuestas-identidad/sistema.html).
  - Cuatro logotipos: Zancada, Cima, Ritmo y Meta.
  - Componentes base.
  - Temporada por perfil, con pestañas: ruta, trail, bici, natación, natación + carrera y triatlón.
  - Semana con cumplimiento.
  - "Hoy" en tema claro y oscuro.
  - Animaciones sutiles.
- **Artifact de Deska:** "AthletIQ · Identidad visual", con las dos rondas.

## Decisiones tomadas

- ADR-0022 (preguntas abiertas).
- Orden de los hitos confirmado.
- **Base del sistema de diseño (confirmada por el dueño):**
  - Paleta de Carril: azulejo `#F3F7F7`, carril `#0D2B45`, agua `#CFE7EA`, fondo `#1C6E7D`, boya `#F2C230` y noche `#06182A`.
  - Tipografía Barlow, con Barlow Semi Condensed para las cifras.
  - Botones y campos con esquinas redondeadas.
  - Íconos de Carril.
  - Sesión dibujada en bloques cuya altura depende de la intensidad.
- **Mundo visual de la temporada:** el "terreno de cada deporte".
- Las referencias externas marcan el nivel de calidad, no un diseño a copiar. Al dueño las referencias que encontró le parecieron "demasiado diseño".

## Problemas encontrados y cómo se resolvieron

| Problema                                                                   | Solución                                                                                                                                                                           |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| El artifact se veía en blanco                                              | Los archivos estaban en `apps/web/.impeccable/` (carpeta oculta). Se movieron a `docs/diseno/propuestas-identidad/`.                                                               |
| Algunas preguntas de las tarjetas de opciones **no le aparecían** al dueño | Las que fallaban tenían el símbolo "→" y etiquetas muy largas. Usar etiquetas cortas, sin flechas, con el detalle en la descripción, y verificar que lleguen todas las respuestas. |
| El servicio de la skill Impeccable (`concept-seed`) no respondió           | La ronda se hizo "degradada", sin propuestas del catálogo; se le avisó al dueño.                                                                                                   |

## Quedó pendiente

- **Ronda 2 sin aprobar:** el dueño marcó "Ninguno todavía" en los logotipos y "Todavía no me convence" en el resto, **sin decir por qué** (cerró la sesión enseguida). Lo primero de la siguiente sesión es preguntarle qué no le convence de cada parte.
- Todo lo demás está en [CONTINUAR_AQUI.md](../../CONTINUAR_AQUI.md).

## Siguiente paso recomendado

Preguntar al dueño, con opciones cortas, qué no le convence de los logotipos y de la ronda 2. Iterar el diseño hasta aprobarlo y llevarlo a `packages/design-tokens` y `DESIGN.md`. Después, arrancar el Hito 1.
