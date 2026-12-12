# ADR-0006: Trigger.dev para tareas en segundo plano

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

Hay trabajo largo o diferido: importar 6 meses de historial, calcular la carga, recalcular y adaptar el plan, correr el agente (puede tardar minutos), sincronizar 7 días al reloj, enviar notificaciones y el resumen semanal.

## Opciones consideradas

1. **Trigger.dev:** tareas en TypeScript con reintentos, programación y monitoreo listos.
2. **Inngest:** similar, orientado a eventos y pasos.
3. **BullMQ + Redis propio:** control total, pero infraestructura que mantener.

## Decisión

**Trigger.dev v4** en `apps/jobs`.

## Consecuencias

- La API encola y responde rápido.
- Hace falta una cuenta y un proyecto en Trigger.dev (`TRIGGER_PROJECT_REF`, `TRIGGER_SECRET_KEY`).
