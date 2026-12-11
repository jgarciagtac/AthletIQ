# ADR-0001: Registrar decisiones en ADRs y mantener la continuidad entre sesiones

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

El proyecto se desarrolla con agentes de IA en distintas sesiones e hilos, y quizá con distintos modelos (Claude, Codex, Gemini, Cursor). Cada sesión empieza sin memoria de la anterior: hace falta una fuente única y portable de "qué se decidió, qué se hizo y dónde quedamos".

## Opciones consideradas

1. **Memoria propia de cada herramienta:** no es portable entre modelos y no queda en el repositorio.
2. **Un solo documento largo:** se vuelve inmanejable y mezcla estado con historia.
3. **ADRs + archivo de estado + bitácora en el repositorio:** portable, versionado y con roles separados.

## Decisión

- `docs/adr/`: un ADR por decisión importante (contexto, opciones, decisión y consecuencias). Nunca se edita el fondo de un ADR aceptado; si cambia la decisión, se crea uno nuevo que lo reemplaza.
- `CONTINUAR_AQUI.md` (raíz): estado actual, lo último que se hizo, lo pendiente y el siguiente paso. **Se reescribe** al cerrar cada sesión.
- `docs/bitacora/AAAA-MM-DD-tema.md`: un archivo por sesión. **Solo se agregan** archivos nuevos.
- `AGENTS.md` (y `CLAUDE.md`, que lo importa): protocolo obligatorio de inicio y cierre de sesión para cualquier agente.

## Consecuencias

- Cualquier modelo puede retomar el trabajo leyendo `CONTINUAR_AQUI.md`.
- Cerrar cada sesión cuesta unos minutos extra (actualizar el estado y la bitácora).
- Las decisiones quedan auditables y con su porqué.
