# ADR-0008: Integración directa con relojes (Garmin + HealthKit/WorkoutKit + Health Connect)

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

El MVP debe leer actividades y salud, y **enviar** entrenamientos al Garmin y al Apple Watch. Strava restringe el uso de sus datos en modelos de IA, así que no sirve como fuente.

## Opciones consideradas

1. **Integración directa:** sin costo por usuario y con control total del envío de entrenamientos.
2. **Agregador (Terra, Rook, Junction):** arranque más rápido, pero cobra por usuario al mes y el envío de entrenamientos suele quedar limitado. Para Apple Watch igual necesita un SDK dentro de la app.
3. **Agregador primero y migrar a directo después:** la integración se hace dos veces.

## Decisión

**Directo:**

- **Garmin Connect Developer Program:** lectura de actividades y salud (webhooks) y envío de entrenamientos (Training API).
- **HealthKit** (lectura) + **WorkoutKit** (programar entrenamientos) desde la app de iPhone.
- **Health Connect** (lectura) en Android.

Sin app propia para watchOS en el MVP.

## Consecuencias

- **Acción urgente:** Garmin debe aprobar el acceso al programa (tarda semanas).
- Hace falta una cuenta de **Apple Developer** y _development builds_ para probar HealthKit y WorkoutKit.
- Al conectar se importan 6 meses de historial (ver ADR-0020).
