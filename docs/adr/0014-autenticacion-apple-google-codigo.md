# ADR-0014: Login con Apple, Google y código de un solo uso por correo

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

El registro debe ser rápido desde el teléfono. Apple exige ofrecer "Iniciar sesión con Apple" si la app tiene login social.

## Opciones consideradas

1. **Apple + Google + código por correo (sin contraseña).**
2. Apple + Google + correo con contraseña: hace falta recuperar contraseñas y hay más fricción.
3. Solo correo con contraseña: la mayor fricción.

## Decisión

**Opción 1**, con Supabase Auth, en el teléfono y en la web.

## Consecuencias

- Hay que configurar los proveedores (Apple Developer: Services ID y llave; Google Cloud: clientes OAuth para iOS, Android y web).
- El registro exige una invitación válida (ADR-0015).
