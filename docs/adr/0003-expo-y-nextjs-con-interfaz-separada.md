# ADR-0003: Expo (iOS/Android) + Next.js (web) con interfaz propia por plataforma

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

- Apple Watch **no tiene API web**: HealthKit y WorkoutKit solo funcionan desde una app de iPhone.
- El uso diario es en el teléfono, pero la app completa también debe usarse bien en escritorio.
- Se busca **la mejor experiencia**, no la más rápida de construir.

## Opciones consideradas

1. **Expo universal (un solo código para iOS, Android y web):** menos trabajo; en escritorio se siente como una app de teléfono estirada y el SEO es limitado.
2. **Expo + Next.js con interfaz separada y lógica compartida:** la mejor experiencia en cada plataforma; las pantallas se diseñan dos veces.
3. **Expo + Next.js compartiendo componentes (Solito/Tamagui):** ahorra trabajo, pero suma complejidad y te ata a esas librerías.
4. **Next.js + Capacitor:** HealthKit/WorkoutKit y la experiencia nativa quedan limitados.
5. **Flutter:** no es TypeScript/React.

## Decisión

**Opción 2.** `apps/mobile` con Expo + Expo Router y `apps/web` con Next.js (App Router). Comparten tipos, esquemas, lógica de dominio, cliente de API, textos y tokens de diseño.

## Consecuencias

- Las integraciones con HealthKit/WorkoutKit requieren módulos nativos y un _development build_ (no Expo Go), además de una Mac o EAS Build para iOS.
- Cada pantalla tiene dos implementaciones de UI; la lógica no se duplica.
