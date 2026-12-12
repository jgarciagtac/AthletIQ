---
name: AthletIQ
description: Coach de endurance con IA. Deportivo, claro y fácil de leer.
colors:
  canvas: '#f3f7f7'
  canvas-line: '#dfe9ea'
  ink: '#0d2b45'
  ink-soft: '#46627a'
  ink-muted: '#7b93a5'
  water: '#cfe7ea'
  water-strong: '#9fd0d6'
  pool: '#1c6e7d'
  buoy: '#f2c230'
  night: '#06182a'
  night-surface: '#0c2236'
  night-line: '#17324a'
  night-ink: '#e8f1f2'
  night-soft: '#9fbccb'
  zone-1: '#b9dde1'
  zone-2: '#6fbac3'
  zone-3: '#2c8a98'
  zone-4: '#0d2b45'
  zone-5: '#f2c230'
  success: '#145c3c'
  success-soft: '#dcefe5'
  warning: '#7a4d00'
  warning-soft: '#f8ecd2'
  danger: '#8a2f28'
  danger-soft: '#f6dedb'
typography:
  brand:
    fontFamily: 'Barlow Condensed, Barlow, system-ui, sans-serif'
    fontWeight: 800
    letterSpacing: '-0.005em'
  display:
    fontFamily: 'Barlow, system-ui, sans-serif'
    fontSize: '2.875rem'
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: '-0.025em'
  headline:
    fontFamily: 'Barlow, system-ui, sans-serif'
    fontSize: '2.125rem'
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: '-0.02em'
  title:
    fontFamily: 'Barlow, system-ui, sans-serif'
    fontSize: '1.375rem'
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: '-0.01em'
  body:
    fontFamily: 'Barlow, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: 'Barlow, system-ui, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 600
    lineHeight: 1.2
  numeric:
    fontFamily: 'Barlow Semi Condensed, Barlow, system-ui, sans-serif'
    fontWeight: 700
    fontFeature: "'tnum' 1"
rounded:
  control: '14px'
  card: '16px'
  pill: '9999px'
spacing:
  xs: '4px'
  sm: '8px'
  md: '16px'
  lg: '24px'
  xl: '48px'
  section: '72px'
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.canvas}'
    rounded: '{rounded.control}'
    height: '52px'
    padding: '0 22px'
  button-secondary:
    backgroundColor: '{colors.water}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    height: '52px'
    padding: '0 22px'
  input:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    height: '52px'
    padding: '0 14px'
  chip-today:
    backgroundColor: '{colors.buoy}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    height: '28px'
  card:
    backgroundColor: '#ffffff'
    textColor: '{colors.ink}'
    rounded: '{rounded.card}'
    padding: '22px'
  coach-note:
    backgroundColor: '{colors.water}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: '14px 16px'
---

# Sistema de diseño: AthletIQ

> Fuente de los tokens: [`packages/design-tokens`](packages/design-tokens/index.js). Decisión: [ADR-0023](docs/adr/0023-identidad-visual.md). Referencia visual: [`docs/diseno/propuestas-identidad/ronda-4.html`](docs/diseno/propuestas-identidad/ronda-4.html) (logotipo, temporada) y [`sistema.html`](docs/diseno/propuestas-identidad/sistema.html) (componentes, semana y "Hoy").

## Overview

**Idea rectora: "El carril"**

AthletIQ se ve como el carril de una alberca a primera hora: agua clara, líneas azul marino y una boya amarilla que marca dónde estás. Es una herramienta deportiva que se consulta con prisa, al aire libre y con las manos sudadas, así que se lee antes de que se admire. La energía la pone la marca (el atleta en zancada y la letra condensada e inclinada); la interfaz es calmada, con mucho espacio y números grandes.

El dueño del producto rechazó explícitamente lo que se ve **tecnológico** (líneas finas, circuitos, "IQ" destacado en otro color), lo **genérico de fitness** y lo **ilustrado** (dibujos de terreno, escenas). Pidió lectura fácil y animaciones sutiles.

**Rasgos clave:**

- Tema claro como identidad principal; el oscuro sigue la configuración del sistema.
- Un solo acento cálido (la boya) para "hoy" y "estás aquí".
- Números grandes en Barlow Semi Condensed, **siempre con su unidad**.
- Sesiones dibujadas como bloques cuya altura es la intensidad.
- Esquinas redondeadas y blandas; nada de bordes duros.

## Colors

Fríos y de agua, con un solo acento cálido.

### Primary

- **Carril** (`#0d2b45`): texto principal, botón principal, semanas y sesiones hechas, el símbolo de la marca.
- **Boya** (`#f2c230`): solo para "hoy", "esta semana", "estás aquí" y la cabeza del símbolo Atleta. Sobre la boya el texto es Carril, nunca blanco.

### Secondary

- **Agua** (`#cfe7ea`) y **Agua intensa** (`#9fd0d6`): notas del coach, botón secundario, lo planeado que todavía no se hace.
- **Fondo de alberca** (`#1c6e7d`): acento frío secundario y zona 3 de intensidad.

### Neutral

- **Azulejo** (`#f3f7f7`): fondo de la app. Las tarjetas van en blanco encima.
- **Junta** (`#dfe9ea`): bordes y divisores.
- **Carril suave** (`#46627a`): texto secundario (cumple 4.5:1 sobre Azulejo y blanco).
- **Noche** (`#06182a`), con sus superficies `#0c2236` y bordes `#17324a`: tema oscuro. Texto `#e8f1f2` y secundario `#9fbccb`.

### Estados de una sesión

Cumplida (`#145c3c` sobre `#dcefe5`), Parcial (`#7a4d00` sobre `#f8ecd2`), No hecha (`#8a2f28` sobre `#f6dedb`), Descanso (Carril suave sobre blanco con borde), Hoy (Carril sobre Boya). Siempre llevan ícono además del color.

### Intensidad (zonas 1 a 5)

`#b9dde1`, `#6fbac3`, `#2c8a98`, `#0d2b45` y `#f2c230`. En la sesión en bloques la altura también sube con la zona, para que no dependa solo del color.

**La regla de la boya.** El amarillo marca un único lugar por pantalla: dónde estás hoy. Si hay dos cosas amarillas, una sobra.

## Typography

- **Interfaz:** Barlow (400, 500, 600, 700).
- **Cifras:** Barlow Semi Condensed (500, 600, 700) con números tabulares.
- **Marca:** Barlow Condensed ExtraBold Italic, **solo** en el logotipo.

**Carácter:** la misma familia en tres anchos. Barlow viene de la señalética de carreteras: se lee rápido y de lejos.

### Jerarquía

- **Display** (600, 46px, 1.04): título de página en escritorio.
- **Headline** (600, 34px, 1.1): títulos de sección. En el teléfono, el título de "Hoy" va en 700 y 34px.
- **Title** (600, 22px, 1.2): títulos de tarjeta y de sesión.
- **Body** (400, 16–18px, 1.45–1.5): textos y notas del coach, con un máximo de unos 70 caracteres por línea.
- **Label** (600, 13–14px): etiquetas, estados y días.
- **Cifras** (700, 30–42px): tiempos, distancias y días que faltan.

**La regla de la unidad.** Ningún número aparece sin su unidad: `8 h 40`, `50 min`, `28 km`, `52 días`. Los tiempos se escriben `50 min` cuando son menos de una hora y `1 h 40` cuando son más. No se mezclan unidades en la misma gráfica.

## Layout

- Escritorio: contenedor de 1328px como máximo, con 56px de margen lateral. Las secciones se separan 72px.
- Teléfono: 18–20px de margen lateral. Barra de pestañas inferior con Hoy, Plan, Coach y Perfil.
- Ritmo de espacios de 4/8/16/24/48px: grupos apretados y separaciones generosas.
- Las vistas de datos (temporada, semana) van en una tarjeta blanca sobre Azulejo, con el detalle a la derecha en escritorio y debajo en el teléfono.

## Elevation & Depth

Plano por defecto: la profundidad viene del contraste entre el Azulejo del fondo y el blanco de las tarjetas, más un borde de 1px `#dfe9ea`. La sombra aparece solo como respuesta a una interacción.

- **Elevación al pasar el cursor** (`box-shadow: 0 12px 22px -16px rgba(13,43,69,.5)` más `translateY(-2px)`): tarjetas de día y botones principales.
- **Teléfono de muestra** (`0 30px 60px -30px rgba(6,24,42,.5)`): solo en documentación.

## Shapes

- Controles (botones, campos): 14px. Tarjetas: 16px (18px en tarjetas grandes de datos). Etiquetas de estado y chips: forma de píldora.
- Los botones y campos miden 52px de alto (objetivo táctil grande, para usarse con guantes); los pequeños, 40px.
- Los bloques de sesión tienen 2–4px de radio; las barras de la temporada, 6px solo arriba.

## Components

**Implementación en la web:** shadcn/ui con Radix ([ADR-0024](docs/adr/0024-shadcn-ui-componentes-web.md)), en `apps/web/src/components/ui/`. Los roles de shadcn salen de `semantic` en `packages/design-tokens`:

- `primary` es Carril y `secondary`/`accent` son Agua.
- `muted` es la Junta y `ring` es la Boya.
- `destructive` es el rojo de "No hecha".

Las variantes propias son:

- Badge: `success`, `warning`, `destructive`, `outline` (descanso) y `today`.
- Button: `default`, `secondary`, `outline` (fantasma), `ghost`, `destructive` y `link`.

**Implementación en el teléfono:** React Native Reusables, la versión de shadcn para React Native ([ADR-0025](docs/adr/0025-react-native-reusables-movil.md)), en `apps/mobile/src/components/ui/`. Usa los mismos roles, variantes y medidas que la web. Diferencias propias del teléfono: el campo enfocado solo cambia el borde a Carril (React Native no dibuja el halo Boya), y `Text` trae la jerarquía como variantes (`display`, `headline`, `title`, `lead`, `label`, `small`, `muted`, `numeric`).

Puedes ver todos los componentes en `/dev/componentes`, solo en desarrollo, tanto en la web como en el teléfono.

### Logotipo

Símbolo **Atleta**: un corredor en zancada, dibujado como un pictograma de trazo grueso y puntas redondas, cuyas piernas forman la A; la cabeza va en Boya. Junto al nombre **AthletIQ** en Barlow Condensed ExtraBold Italic, todo en Carril (o en `#e8f1f2` sobre Noche). Ícono de la app: el símbolo en blanco sobre un cuadrado Carril. Archivo de referencia: `#m-atleta` en `ronda-4.html`.

### Botones

- **Principal:** fondo Carril y texto blanco, 52px, radio de 14px, texto en 600 a 17px. Al pasar el cursor sube 1px y gana sombra.
- **Secundario:** fondo Agua; al pasar el cursor, Agua intensa.
- **Fantasma:** contorno Carril de 1.5px.
- **Deshabilitado:** fondo `#dfe7ea` y texto `#7b93a5`.
- **Foco:** contorno Boya de 3px con 3px de separación.

### Campos

Fondo Azulejo, borde de 1.5px `#a9bfcc` y radio de 14px. Al enfocarse: borde Carril y halo Boya (`0 0 0 4px rgba(242,194,48,.55)`). Con error: borde `#b4423a` y un mensaje debajo que dice cómo corregirlo.

### Estados y chips

Píldoras de 28px con ícono y texto (Cumplida, Parcial, No hecha, Descanso, Hoy). Los chips de deporte llevan ícono y nombre; el seleccionado va en Carril sólido.

### Sesión en bloques (componente distintivo)

Cada bloque de la sesión se dibuja como una barra cuyo ancho es la duración y cuya altura y color son la zona de intensidad. Se usa en "Hoy" (grande, con su eje de tiempo y la lista de pasos) y en cada día de la semana (en miniatura).

### Temporada

Barras por semana agrupadas por fase (Base, Construcción, Pico, Taper):

- **Hecho:** Carril.
- **Esta semana:** Boya.
- **Planeado:** Agua intensa.

Lleva un selector **Horas / Km**. En horas se suman todos los deportes; en km se ve un deporte a la vez. Solo se rotula la semana seleccionada, y al tocar una barra su detalle (fechas, total y reparto por deporte) aparece en un panel lateral.

### Semana

- Encabezado con la semana y la fase, más tres indicadores con barra simple: sesiones, tiempo y carga (TSS).
- Siete tarjetas de día con el deporte, el tiempo hecho y el planeado, el estado y la sesión en miniatura. El día de hoy va en blanco con borde Carril de 2px.
- Una nota del coach en Agua.

### Nota del coach

Fondo Agua, ícono de globo de diálogo y texto en primera persona del coach que explica el porqué.

## Do's and Don'ts

### Do:

- **Do** pon cada número con su unidad y usa una sola unidad por gráfica.
- **Do** usa la Boya solo para "hoy" o "estás aquí".
- **Do** acompaña siempre el color de un estado con un ícono y un texto.
- **Do** mantén las animaciones sutiles: entradas cortas con `cubic-bezier(.16, 1, .3, 1)` y nada en bucle salvo el indicador de "hoy". Respeta la reducción de movimiento.
- **Do** usa objetivos táctiles de 52px o más en las acciones principales.

### Don't:

- **Don't** uses líneas finas, circuitos, brillos ni estética de tecnología (lo rechazó el dueño).
- **Don't** pongas "IQ" en otro color ni separes el nombre.
- **Don't** dibujes ilustraciones ni escenas (terreno, montañas, albercas dibujadas) para mostrar datos.
- **Don't** mezcles sesiones, km, TSS y horas en la misma gráfica.
- **Don't** uses la letra de la marca (Barlow Condensed Italic) en la interfaz.
- **Don't** inventes testimonios, cifras de atletas ni logos de marcas como aval.
