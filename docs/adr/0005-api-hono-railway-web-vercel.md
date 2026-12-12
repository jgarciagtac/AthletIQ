# ADR-0005: API en Hono desplegada en Railway; web en Vercel

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

La API recibe webhooks de Garmin (que exigen una respuesta rápida), hace streaming del chat del coach y expone los endpoints de la app. La web es Next.js.

## Opciones consideradas

- Framework: **Hono** (ligero; tipos compartidos con el cliente mediante RPC), **NestJS** (estructurado pero con mucho código repetitivo), **Fastify**.
- Hosting: **Vercel (web) + Railway (API como proceso continuo)**, todo en Vercel (las funciones tienen límite de tiempo), Fly.io/Render, AWS (complejo).

## Decisión

**Hono** sobre Node (`@hono/node-server`) en **Railway**; **Next.js en Vercel**. Las apps consumen la API con un cliente tipado (`@athletiq/api-client`, basado en `hono/client`).

## Consecuencias

- El tipo `AppType` de la API es el contrato entre el servidor y los clientes.
- El build de la API empaqueta los paquetes internos con `tsdown`.
