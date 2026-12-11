# ADR-0011: Cada cambio en su rama + Pull Request; master siempre lista para producción

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

Vercel y Railway van a desplegar `master` automáticamente. El repositorio está en GitHub (`jgarciagtac/AthletIQ`).

## Decisión

- Todo cambio va en una rama (`feat/…`, `fix/…`, `docs/…`, `chore/…`) con un Pull Request hacia `master`.
- `master` siempre debe pasar `pnpm typecheck`, `pnpm lint` y `pnpm build`.
- Los agentes de IA **no** hacen commit directo a `master`.

## Consecuencias

- Cada cambio se revisa antes de llegar a producción.
- Se recomienda activar la protección de rama en GitHub y CI (GitHub Actions) con typecheck, lint y build.
