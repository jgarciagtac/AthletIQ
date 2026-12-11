# ADR-0013: Carga por sesión (TSS) + modelo de forma y fatiga (CTL/ATL/TSB)

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

El motor necesita medir la carga de cada sesión y el estado de forma y fatiga para controlar la progresión, las descargas y el taper, en varios deportes.

## Opciones consideradas

1. **TSS + CTL/ATL/TSB** con respaldos por tipo de dato: estándar del endurance.
2. **Solo sRPE** (esfuerzo × duración): simple, pero desaprovecha el reloj y depende de que el atleta responda.
3. **Un modelo propio con IA:** sin respaldo científico ni forma de validarlo.

## Decisión

Carga por sesión, en orden de preferencia según los datos disponibles:

1. Potencia (ciclismo) → TSS.
2. Ritmo (carrera: rTSS; natación: sTSS con el ritmo crítico, CSS).
3. Frecuencia cardiaca → hrTSS.
4. Esfuerzo (1-10) × duración (sRPE) → sesiones manuales, de fuerza o movilidad.

Forma y fatiga: **CTL** (forma, ~42 días), **ATL** (fatiga, ~7 días) y **TSB = CTL − ATL** (frescura).

## Consecuencias

- Las zonas (umbral, FTP, CSS) son críticas; de ahí las pruebas de evaluación (ADR-0016).
- Hay que normalizar las escalas entre fuentes para que la carga sea comparable entre disciplinas.
