# ADR-0007: Anthropic (Claude) como proveedor de IA del coach

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

El coach es el núcleo de la app: conversa, personaliza el plan con herramientas, valida metas y extrae preferencias. Más adelante buscará vuelos y hospedaje.

## Opciones consideradas

Anthropic (Claude), OpenAI (GPT), Google (Gemini), o una capa intermedia para cambiar de proveedor.

## Decisión

**Anthropic (Claude)**. El modelo concreto se elige al construir el agente, revisando la documentación vigente de modelos y precios.

## Consecuencias

- Claude opera con herramientas de la API, nunca directo sobre la base de datos (ver ADR-0012).
- El costo por usuario se mide desde el día uno (ver ADR-0015).
