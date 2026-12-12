# ADR-0019: El MVP cubre running, trail/ultra, triatlón, ciclismo y natación, con fuerza y movilidad

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

La recomendación inicial era running primero y triatlón en la fase 2, para reducir la complejidad. El dueño del producto eligió todas las disciplinas desde el MVP.

## Decisión

- Disciplinas: **running en ruta, trail/ultra, triatlón, ciclismo y natación**.
- Catálogo de competencias con distancias estándar más **distancia personalizada**.
- Una carrera **A** más carreras **B/C** de preparación.
- **Fuerza y movilidad guiadas** como sesiones del plan.
- Nutrición e hidratación fuera del MVP.

## Consecuencias

- El motor debe repartir la carga entre disciplinas (y sesiones dobles en triatlón): es la parte más compleja del MVP.
- Se sugiere construir el motor por etapas (primero running, luego multideporte) sin cambiar el alcance del lanzamiento.
- Hace falta una biblioteca de ejercicios de fuerza y movilidad (contenido).
