# ADR-0017: Autonomía del coach: los ajustes menores se aplican solos y los grandes requieren aprobación

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Decisión

| Tipo   | Ejemplos                                                                                                 | Comportamiento                |
| ------ | -------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Menor  | Mover un entrenamiento de día, bajar la intensidad de un día, acortar una sesión                         | Se aplica solo y se avisa     |
| Grande | Cambiar el volumen de la semana, saltarse una sesión clave, reestructurar una fase, cambiar la carrera A | Se propone; el atleta aprueba |

Ante una **molestia reportada**, bajar la carga es inmediato (seguridad) y el coach sugiere ver a un profesional.

Si la **meta no es realista**, el coach avisa con datos y propone una alternativa; el atleta decide y, si mantiene su meta, el plan respeta los topes.

## Consecuencias

- El motor debe clasificar cada cambio como menor o grande con reglas explícitas.
- Hacen falta un registro de cambios del plan (quién, qué, por qué) y una interfaz de propuestas pendientes.
