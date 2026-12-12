# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

Web (Next.js, `apps/web`) más iOS y Android (Expo, `apps/mobile`). Cada plataforma tiene su propia interfaz y comparte la lógica, los textos y los tokens de diseño (`packages/design-tokens`). Ver ADR-0003.

## Users

Atletas de endurance con una **meta ambiciosa y con fecha**: maratón, ultra de 50/100 km o 100 millas, triatlón (sprint a Ironman), gran fondo y natación en aguas abiertas. Sus metas son de rendimiento, no de bajar de peso.

Situación de uso: revisan la app en el teléfono de madrugada antes de entrenar, entre series o al aire libre (con sol, sudor y prisa); después de entrenar responden con un toque; en escritorio analizan su progreso y su plan con calma.

También hay un administrador (el dueño del producto) que gestiona la beta cerrada desde la web.

## Product Purpose

Un coach de endurance con IA que arma el plan de entrenamiento hacia la carrera objetivo, lo adapta con los datos del reloj (Garmin, Apple Watch) y con cómo se siente el atleta, y le envía los entrenamientos al reloj.

Éxito: el atleta llega a su carrera en la mejor forma posible y sin lesiones, y usa la app a diario sin que le cueste tiempo.

## Positioning

Un motor de periodización con topes de seguridad (carga TSS + CTL/ATL/TSB, fases, taper) que la IA no puede saltarse, más un coach que explica el porqué de cada sesión, aprende los gustos del atleta y se adapta sin pedirle que llene formularios. Multideporte (running, trail/ultra, triatlón, ciclismo, natación) con fuerza y movilidad guiadas.

## Operating Context

- Pantalla principal "Hoy": el entrenamiento del día y el coach a un toque.
- Los entrenamientos de los próximos 7 días se sincronizan solos al reloj; las actividades vuelven solas del reloj.
- Retroalimentación de un toque (esfuerzo 1-10 + molestia opcional) después de cada entrenamiento.
- Chat con el coach por texto o nota de voz.
- Acceso a la beta: lista de espera en la landing → aprobación → invitación (3 invitaciones por beta tester).
- Español al lanzar; base lista para inglés. Unidades métricas por defecto.

## Capabilities and Constraints

- El alcance completo del MVP, los flujos y las decisiones están en `docs/producto/` y `docs/adr/` (fuente de verdad).
- Apple Health solo se conecta desde el iPhone; la web muestra los datos ya sincronizados.
- Solo mayores de 18, con cuestionario PAR-Q y aviso de que no sustituye a un médico.
- Fuera del MVP: nutrición, comunidad y ranking, cobros, agente de viajes.

## Brand Commitments

- **Nombre:** AthletIQ (definitivo).
- **Voz:** directa y técnica, que explica el porqué, cercana sin ser cursi; el atleta puede ajustar el tono del coach.
- **Personalidad:** "élite y técnica" (laboratorio de rendimiento, basada en datos, sobria) + "premium minimalista" (limpia, calmada, con mucho espacio y detalles finos). Elegida por el dueño el 2026-12-10.
- **Tema:** claro como identidad principal; oscuro disponible según la configuración del sistema.
- **Marca:** símbolo + logotipo completos (no solo tipográfico): el símbolo **Atleta** y el nombre en Barlow Condensed ExtraBold Italic, de un solo color ([ADR-0023](docs/adr/0023-identidad-visual.md)).
- **Carácter visual (pedido por el dueño):** deportivo, no tecnológico; lectura fácil, sin ilustraciones; cada número con su unidad; animaciones sutiles.

## Evidence on Hand

Ninguna todavía: no hay usuarios, testimonios, cifras de resultados, prensa ni alianzas. No se deben inventar testimonios, cantidades de atletas, resultados ni logos de marcas o relojes como aval.

## Product Principles

1. La competencia es el centro: todo se organiza hacia la carrera objetivo.
2. Cero fricción: lo que da el reloj no se pregunta; lo manual toma segundos o se descarta.
3. Primero la seguridad: el motor de reglas manda sobre la IA.
4. Un coach, no un formulario: explica, aprende y se adapta.
5. El atleta tiene el control: los cambios grandes se aprueban y lo que el coach sabe es visible y editable.

## Accessibility & Inclusion

- **WCAG 2.2 AA** en web y móvil.
- **Contraste extra** para leer a pleno sol (uso al aire libre).
- **Objetivos táctiles grandes** para usarse con guantes, en movimiento o con las manos sudadas.
- Respetar la reducción de movimiento y el tamaño de texto del sistema.
