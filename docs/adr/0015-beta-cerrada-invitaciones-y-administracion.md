# ADR-0015: Beta cerrada gratuita: lista de espera, invitaciones, sin límites de IA y administración en la web

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

Hay que validar el coach con atletas reales antes de cobrar. La IA cuesta por uso, pero el coach es lo central de la app y la experiencia no debe recortarse.

## Decisión

- **Beta cerrada gratuita**, con la base técnica lista para suscripciones (fase 4).
- **Acceso:** lista de espera en la landing → el administrador aprueba → cada beta tester recibe **3 invitaciones**.
- **IA sin límites de uso para el atleta.** Para el administrador: tablero de costo de IA por usuario y total, y **alerta por correo** al pasar un umbral mensual. Nada se corta automáticamente.
- **Sección de administración** dentro de la web, solo para cuentas con rol de administrador.

## Opciones descartadas

Límite diario de mensajes (el dueño lo rechazó: recorta la experiencia central), presupuesto por usuario, administrar desde el panel de Supabase o Retool.

## Consecuencias

- Hay que registrar los tokens y el costo de cada llamada a Claude por usuario.
- Riesgo de gasto alto si un usuario abusa; se mitiga con la alerta y la revisión manual.
