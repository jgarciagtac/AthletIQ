# Arquitectura: vista general

```mermaid
flowchart LR
    subgraph Clientes
        M[App móvil<br/>Expo · iOS/Android]
        W[Web<br/>Next.js · Vercel]
    end
    subgraph Relojes
        G[Garmin Connect]
        HK[HealthKit / WorkoutKit<br/>en el iPhone]
        HC[Health Connect<br/>en Android]
    end
    subgraph Backend
        API[API Hono<br/>Railway]
        J[Jobs<br/>Trigger.dev]
        DB[(Supabase<br/>Postgres + Auth + Storage)]
    end
    AI[Claude<br/>Anthropic]

    M -- api-client tipado --> API
    W -- api-client tipado --> API
    M -- login --> DB
    W -- login --> DB
    M <-- lee/programa --> HK
    M <-- lee --> HC
    G -- webhooks --> API
    API -- Training API --> G
    API --> DB
    API -- encola --> J
    J --> DB
    J --> AI
    API --> AI
```

## Responsabilidades

| Pieza             | Qué hace                                                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/mobile`     | Experiencia diaria. Es el **único** lugar que puede leer HealthKit/Health Connect y programar entrenamientos con WorkoutKit; sube esos datos a la API.                                            |
| `apps/web`        | La app completa en escritorio + landing + sección de administración.                                                                                                                              |
| `apps/api`        | Punto de entrada único: endpoints de la app, webhooks de Garmin, OAuth de Garmin, chat del coach (streaming). Valida con los esquemas Zod de `@athletiq/shared`.                                  |
| `apps/jobs`       | Trabajo pesado o diferido: importar historial, calcular carga, recalcular y adaptar el plan, sincronizar 7 días al reloj, notificaciones y resumen semanal.                                       |
| `packages/shared` | Dominio: tipos y esquemas Zod. **El motor de reglas vivirá aquí o en un paquete propio (`packages/engine`)**, para poder probarlo aislado.                                                        |
| `packages/db`     | Esquema Drizzle y migraciones. Solo lo usan la API y los jobs (nunca los clientes).                                                                                                               |
| Supabase          | Postgres, Auth (Apple, Google, código por correo) y Storage (notas de voz, exportaciones).                                                                                                        |
| Claude            | Personaliza el plan dentro de los límites del motor, conversa, valida metas y extrae preferencias. **No escribe directo en la base de datos:** usa herramientas de la API que aplican las reglas. |

## Reglas de arquitectura

1. **El motor de reglas manda sobre la IA.** Cualquier cambio que proponga Claude pasa por el motor, que valida los topes de seguridad antes de guardarlo.
2. **Los clientes no tocan la base de datos directo** para datos de negocio: todo pasa por la API. (Supabase Auth sí se usa directo desde los clientes para iniciar sesión.)
3. **Un solo lenguaje de dominio.** Los enums y esquemas viven en `@athletiq/shared` y la base de datos los reutiliza.
4. **Lo lento va a Trigger.dev.** La API responde rápido (Garmin exige una respuesta rápida a sus webhooks) y encola el resto.
5. **Secretos solo en el servidor.** Las llaves de Anthropic, Garmin y Supabase (secreta) nunca llegan a los clientes.
