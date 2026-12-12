# ADR-0024: shadcn/ui (Radix) para los componentes atómicos de la web

- **Estado:** Aceptado
- **Fecha:** 2026-12-11
- **Decidido por:** dueño del producto (pidió usar shadcn); Claude Code eligió la variante y la integración

## Contexto

Con la identidad aprobada ([ADR-0023](0023-identidad-visual.md)) hacen falta los componentes atómicos de la web (botones, campos, selectores…) para empezar el Hito 1. El dueño pidió construirlos con shadcn/ui. La web usa Next.js 16.5, React 19.3 y Tailwind 4, y sus tokens viven en `packages/design-tokens` (ADR-0009).

## Opciones consideradas

1. **shadcn/ui:** el código de cada componente se copia al proyecto, así que podemos ajustarlo a `DESIGN.md` sin pelear con una librería. Es accesible y funciona con Tailwind 4. Su CLI 4.24 ofrece tres bases:
   - **Radix:** la más madura y documentada.
   - **Base UI:** la nueva opción por defecto.
   - **React Aria.**
2. **Componentes propios desde cero:** control total, pero hay que resolver solos la accesibilidad (foco, teclado, lectores de pantalla).
3. **Una librería cerrada (MUI, Chakra…):** más difícil de llevar a nuestra identidad.

## Decisión

**shadcn/ui con base Radix** (estilo `radix-nova`), instalado en `apps/web`:

- **Componentes** en `apps/web/src/components/ui/`, ajustados a `DESIGN.md` después de instalarlos.
- **Colores:** los roles semánticos de shadcn (`--background`, `--primary`, `--ring`…) se definen en `packages/design-tokens` (`semantic.light` y `semantic.dark`). `apps/web/tailwind.config.ts` los genera como variables CSS, así que **no se escriben a mano en `globals.css`**.
- **Tema oscuro:** sigue la configuración del sistema (`prefers-color-scheme`). No se usa la clase `.dark` ni `next-themes`.
- **Radios:** `--radius` vale 14px (radio de los controles). `rounded-lg` equivale al control y `rounded-xl` a la tarjeta.
- **Íconos:** `lucide-react`. **Unión de clases:** el paquete oficial `cn` de shadcn, reexportado desde `@/lib/utils`.

Se eligió **Radix** sobre Base UI por madurez y documentación, y porque React Native Reusables, la versión de shadcn para React Native, sigue la misma API de Radix. Eso facilita la paridad con la app móvil si se adopta.

## Consecuencias

- Agregar un componente: `pnpm dlx shadcn@latest add -c apps/web <componente>`. Después hay que ajustarlo a `DESIGN.md` (alturas táctiles, foco Boya, estados con ícono). **El CLI sobrescribe archivos: haz commit antes.**
- **Componentes instalados (23):**
  - Botones y estados: button y badge.
  - Campos: input, textarea, label, field e input-otp.
  - Selección: checkbox, radio-group, switch, select, slider, toggle, toggle-group y tabs.
  - Progreso y carga: progress, skeleton y spinner.
  - Otros: separator, avatar, tooltip, kbd y card.
- Los componentes compuestos (dialog, sheet, dropdown-menu, sonner…) se agregan cuando una pantalla los necesite.
- shadcn es solo para la web. El equivalente de la app móvil es React Native Reusables ([ADR-0025](0025-react-native-reusables-movil.md)).
- Catálogo interno, solo en desarrollo: `/dev/componentes`.
