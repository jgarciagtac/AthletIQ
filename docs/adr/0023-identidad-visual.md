# ADR-0023: Identidad visual y sistema de diseño base

- **Estado:** Aceptado
- **Fecha:** 2026-12-11
- **Decidido por:** dueño del producto (propuestas de Claude Code con la skill Impeccable, en cuatro rondas)

## Contexto

La paleta de `packages/design-tokens` (naranja y gris con Inter) era provisional. Antes de construir la landing del Hito 1 hacía falta una identidad visual: logotipo, paleta, tipografía, estilo de componentes y la forma de mostrar la temporada y la semana. Las propuestas están en [`docs/diseno/propuestas-identidad/`](../diseno/propuestas-identidad/index.html) y en el artifact de Deska "AthletIQ · Identidad visual".

## Opciones consideradas

1. **Ronda 1, tres direcciones:** Carril (la alberca), Programa (retícula de evento) y Estándar (lo común de la categoría). De Carril quedaron la paleta, la tipografía, los botones y los íconos; de Programa, la sesión en bloques. Su logotipo se veía "de tecnología, no deportivo".
2. **Ronda 2:** logotipos Zancada, Cima, Ritmo y Meta (genéricos) y la temporada dibujada sobre el "terreno de cada deporte". Era difícil de leer, demasiado ilustrada y mezclaba unidades (sesiones, km, TSS, horas).
3. **Ronda 3:** logotipos Dorsal, Pista y Cinta, rechazados por verse tecnológicos; tampoco gustaron la letra ni el "IQ" en otro color. La temporada pasó a horas. La versión pulida de la semana no gustó y se regresó a la de la ronda 2.
4. **Ronda 4:** símbolos con lenguaje de deporte (Atleta, Medalla y Escudo), cinco letras deportivas para el nombre y la temporada con selector de horas y km.

## Decisión

- **Logotipo:** el símbolo **Atleta** (un pictograma de corredor en zancada cuyas piernas forman la A, con la cabeza en amarillo) más el nombre **AthletIQ** en **Barlow Condensed ExtraBold Italic**, todo de **un solo color** (sin destacar "IQ"). Referencia: [`ronda-4.html`](../diseno/propuestas-identidad/ronda-4.html).
- **Paleta:**
  - Azulejo `#F3F7F7` (fondo)
  - Carril `#0D2B45` (texto y acción principal)
  - Agua `#CFE7EA`
  - Fondo de alberca `#1C6E7D`
  - Boya `#F2C230` (acento, "hoy")
  - Noche `#06182A` (modo oscuro)
- **Tipografía:** Barlow para la interfaz, Barlow Semi Condensed para las cifras y Barlow Condensed ExtraBold Italic solo para la marca.
- **Componentes:** botones y campos con esquinas redondeadas, los íconos de Carril y la sesión dibujada en bloques cuya altura depende de la intensidad (al estilo TrainingPeaks).
- **Temporada:** barras por semana con selector **horas / km**. En horas se suma todo lo que se entrena; en km se ve un deporte a la vez. Las barras se agrupan por fases (Base, Construcción, Pico, Taper), y al tocar una semana se ve su detalle.
- **Semana:** la vista de la ronda 2, con tres indicadores: sesiones, tiempo y carga (TSS). Siete días con su estado y la forma de la sesión, más una nota del coach.
- **Reglas que pidió el dueño:**
  - Lectura fácil y poco "diseño gráfico".
  - Nada de ilustraciones.
  - Cada número con su unidad.
  - Animaciones sutiles.
  - Que se vea deportivo, no tecnológico.

## Consecuencias

- La paleta provisional de `packages/design-tokens` se reemplaza por la de este ADR.
- Hay que escribir `DESIGN.md` (sistema de diseño completo) y dibujar el logotipo final en sus tamaños (ícono de la app, favicon, versión clara y oscura).
- El símbolo Atleta es un pictograma de corredor: es claro, aunque menos único que una marca abstracta. Antes del lanzamiento público conviene que lo revise un diseñador y verificar que no choque con marcas registradas.
- La pantalla "Hoy" se queda como en la ronda 2.
