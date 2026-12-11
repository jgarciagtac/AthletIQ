# Instrucciones para agentes de IA (Claude, Codex, Gemini, Cursor…)

Este archivo es el protocolo obligatorio para cualquier agente que trabaje en AthletIQ. Su objetivo es que **cualquier modelo pueda retomar el trabajo donde lo dejó el anterior**.

## 1. Al iniciar una sesión (siempre)

1. Lee **[`CONTINUAR_AQUI.md`](CONTINUAR_AQUI.md)**: estado actual, siguiente paso, pendientes y preguntas abiertas.
2. Lee la entrada más reciente de **[`docs/bitacora/`](docs/bitacora/)**.
3. Antes de decidir algo, revisa **[`docs/producto/`](docs/producto/)** y los **[ADRs](docs/adr/README.md)** relacionados.
4. Revisa la rama actual (`git status`, `git branch`) y los PRs abiertos (`gh pr list`).
5. Si vas a tocar `apps/mobile` o `apps/web`, lee también su `AGENTS.md`: Expo SDK 58 y Next.js 16 tienen cambios que no están en tu entrenamiento.

## 2. Durante la sesión

- **No vuelvas a decidir lo que ya tiene un ADR aceptado.** Si crees que hay que cambiarlo, propónlo al dueño del producto y, si lo aprueba, crea un ADR nuevo que reemplace al anterior.
- **Las decisiones de producto son del dueño.** Pregúntale con **opciones seleccionables**, marcando una opción recomendada y su porqué; no inventes requisitos. Lo que sea estándar técnico lo puedes decidir tú, pero dilo explícitamente.
- Toda decisión nueva e importante → un ADR en `docs/adr/` (usa `0000-plantilla.md` y actualiza el índice).
- **Git:** cada cambio en su rama (`feat/…`, `fix/…`, `docs/…`, `chore/…`) con un PR hacia `master`. Nunca hagas commit directo a `master` (ADR-0011).
- **Antes de dar algo por terminado:** `pnpm typecheck`, `pnpm lint` y `pnpm build` deben pasar.
- **Idioma:** código (identificadores) en inglés; comentarios, documentación y textos de la app en español (ADR-0010). Los textos van en `packages/i18n`.
- **Dependencias de la app móvil:** `pnpm exec expo install <paquete>` (no `pnpm add`).
- **Seguridad:** nunca subas `.env` ni secretos. Las llaves de Anthropic, Garmin y Supabase (secreta) solo se usan en el servidor.
- **Principios de producto:** respeta [los principios de la visión](docs/producto/vision.md#principios-de-producto), sobre todo **cero fricción** y que **el motor de reglas manda sobre la IA**.

## 3. Al cerrar la sesión (siempre, aunque el trabajo quede a medias)

1. Crea **`docs/bitacora/AAAA-MM-DD-tema-corto.md`** con la plantilla de [`docs/bitacora/README.md`](docs/bitacora/README.md). Si ya hay uno de ese día, agrega un sufijo (`-2`).
2. **Reescribe [`CONTINUAR_AQUI.md`](CONTINUAR_AQUI.md)** con el estado real: qué se hizo, qué quedó a medias (con archivos y rama), el siguiente paso exacto, los pendientes y las preguntas abiertas.
3. Si hubo ADRs nuevos, actualiza el índice en `docs/adr/README.md`.
4. Haz commit de esos cambios en la rama de trabajo y súbela.

## Mapa del repositorio

```
CONTINUAR_AQUI.md     ← empieza aquí
AGENTS.md             ← este archivo
docs/
  producto/           visión, alcance del MVP, flujos
  arquitectura/       vista general técnica
  adr/                decisiones (una por archivo)
  bitacora/           una entrada por sesión
apps/                 mobile (Expo), web (Next.js), api (Hono), jobs (Trigger.dev)
packages/             shared, db, api-client, i18n, design-tokens, tsconfig
```
