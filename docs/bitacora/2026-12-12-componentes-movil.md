# 2026-12-12: Componentes atómicos de la app móvil (React Native Reusables)

- **Agente / modelo:** Claude Code con Opus 5.5
- **Rama(s):** `feat/componentes-movil` (apilada sobre `feat/componentes-web`)
- **PRs:** #6 (abierto)

## Objetivo de la sesión

Dejar listos los componentes atómicos del teléfono, igual que la web (ADR-0024). El dueño eligió **React Native Reusables**.

## Qué se hizo

- **Base de RNR configurada a mano** en `apps/mobile`:
  - Metro con `inlineRem: 16`.
  - `tailwind.config.js`:
    - Roles semánticos en HSL generados desde `packages/design-tokens`.
    - `darkMode: 'class'` con `.dark:root`.
    - Radios a partir de `--radius` de 14px.
    - `tailwindcss-animate` y `hairlineWidth`.
  - `src/lib/utils.ts` (`cn`), `src/lib/theme.ts` (`NAV_THEME` con los tokens) y `components.json`.
  - `_layout.tsx`: carga Barlow (400/500/600/700), Barlow Semi Condensed 700 y Barlow Condensed 800 Italic con `expo-font` y la pantalla de inicio. También agrega `PortalHost`.
- **24 componentes instalados con el CLI.** Se guardaron primero sin modificar, en un commit propio.
- **Componentes ajustados a DESIGN.md** con las mismas medidas que la web:
  - Botón de 52px con las variantes `secondary`, `outline`, `ghost`, `destructive` y `link`; el deshabilitado va sin transparencia.
  - Badge de 28px con `success`, `warning`, `destructive`, `outline` y `today`.
  - Campos de 52px con borde de 1.5px.
  - Tarjeta plana de 16px.
  - Pestañas, toggles y grupo de toggles con el activo en Carril.
  - Casilla y radio de 20px, interruptor de 28×48px y progreso en Carril.
  - `Text` con la jerarquía de DESIGN.md como variantes.
- **Catálogo `/dev/componentes` en el teléfono**, solo en desarrollo. Se revisó en el navegador con react-native-web a 393px de ancho.
- **ADR-0025** y actualizaciones de ADR-0024, DESIGN.md y AGENTS.md (mapa, tabla y comandos).

## Decisiones tomadas

- React Native Reusables para el teléfono ([ADR-0025](../adr/0025-react-native-reusables-movil.md)). Lo eligió el dueño.
- **Decisiones técnicas** (ADR-0025):
  - Configuración base manual; el CLI solo para agregar componentes.
  - Variables de color generadas desde los tokens.
  - Clases de peso que cambian de archivo de fuente.

## Problemas encontrados y cómo se resolvieron

| Problema                                                                                               | Solución                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| En React Native cada peso de Barlow es una fuente aparte; `font-semibold` solo pedía un peso sintético | Se desactivó `fontWeight` de Tailwind y un plugin hace que `font-medium/semibold/bold` apunten al archivo correcto. En el CSS quedan después de `font-sans`, así que ganan. |
| RNR necesita los colores como canales HSL para las transparencias                                      | Conversión de hex a HSL dentro de `tailwind.config.js`, a partir de `tokens.semantic`                                                                                       |
| Tailwind 3 no tiene `h-13` (la web usa Tailwind 4)                                                     | Valores arbitrarios: `h-[52px]`                                                                                                                                             |
| `doctor` del CLI avisa que faltan variables de color                                                   | Es esperado: las busca en `global.css` y aquí se generan desde los tokens                                                                                                   |
| Python no está instalado en el equipo                                                                  | Las ediciones se hicieron con Node o con el editor                                                                                                                          |
| `preview_snapshot` de Deska pide cambiar de espacio de trabajo                                         | Se usó `preview_evaluate` y las capturas de la skill Impeccable                                                                                                             |
| El catálogo tiene su propio scroll y la captura de página completa salía cortada                       | Captura con una ventana de 393×2100                                                                                                                                         |

## Quedó pendiente

- **Probar en un dispositivo o simulador real** (iOS y Android): fuentes, `PortalHost` (Select, Tooltip, Dialog) y tema oscuro.
- En react-native-web el tema oscuro no sigue al sistema porque `darkMode` es `class`. En el teléfono sí lo sigue. No afecta al producto: la web de escritorio es Next.js.

## Siguiente paso recomendado

El dueño fusiona los PRs #1 a #6 en orden. Después: Hito 1 (Acceso) en `feat/acceso`.
