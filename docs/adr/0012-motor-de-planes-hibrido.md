# ADR-0012: Motor de planes híbrido: reglas con topes de seguridad + Claude personalizando

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

El plan debe ser personalizado y adaptativo, pero también seguro (prevenir lesiones y sobreentrenamiento), predecible y fácil de probar.

## Opciones consideradas

1. **Híbrido:** las reglas arman la estructura y fijan topes; Claude personaliza dentro de ellos.
2. **100% IA:** flexible, pero impredecible, difícil de probar y puede proponer cargas peligrosas.
3. **100% reglas con chat aparte:** predecible, pero sin la personalización que distingue a la app.

## Decisión

**Híbrido.** El motor de reglas (TypeScript puro, sin IA, con pruebas) define:

- Fases: base → construcción → pico → taper → carrera → recuperación, con semanas de descarga.
- La progresión de carga por semana y por disciplina, con **topes de seguridad** (incremento máximo por semana, mínimo de días de descanso, límites de intensidad).
- La integración de carreras B/C, y las pruebas de evaluación al inicio y al cerrar cada bloque.

Claude elige y ajusta sesiones concretas, explica, conversa y propone cambios. **Toda propuesta de Claude pasa por el motor**, que la valida antes de guardarla.

## Consecuencias

- Se necesita un paquete de motor (`packages/engine`) con pruebas unitarias exhaustivas.
- La lógica de seguridad no depende del comportamiento del modelo.
- La calidad del plan depende de que las reglas estén bien diseñadas: conviene validarlas con entrenadores o literatura.
