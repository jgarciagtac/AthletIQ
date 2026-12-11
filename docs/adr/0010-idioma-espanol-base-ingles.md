# ADR-0010: Español al lanzar, base i18n lista para inglés; código en inglés

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

El mercado inicial es de habla hispana (México), y agregar idiomas después obliga a tocar todas las pantallas.

## Decisión

- Textos de la app en `packages/i18n` con **español como idioma base**. El tipo `Messages` obliga a que el inglés tenga las mismas llaves.
- **Código** (identificadores) en **inglés**; **comentarios, documentación y textos de la app** en **español**.
- Unidades métricas por defecto, con opción de millas en ajustes.

## Consecuencias

- La librería de i18n de cada cliente (por ejemplo next-intl o i18next) se elige al construir las primeras pantallas reales.
