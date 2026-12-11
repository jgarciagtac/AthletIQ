# ADR-0020: Sincronización automática de 7 días al reloj e importación de 6 meses de historial

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Decisión

- La conexión del reloj es **opcional pero recomendada**; sin reloj, registro manual (duración, distancia y esfuerzo).
- Se mantienen sincronizados **los próximos 7 días** de entrenamientos en el reloj, y se actualizan cuando el plan cambia.
- Al conectar se importan **los últimos 6 meses** de historial para estimar la forma (CTL), las zonas y las marcas recientes.
- El atleta ve todo el camino hasta la carrera por fases, con **detalle completo solo en las próximas 2 semanas**.

## Consecuencias

- Hay que manejar la sincronización con Garmin (Training API) y con Apple (WorkoutKit, desde el dispositivo), y los entrenamientos obsoletos cuando el plan cambia.
- La importación de 6 meses corre en Trigger.dev y puede tardar; el primer plan puede generarse con datos parciales y recalcularse al terminar.
