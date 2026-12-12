# ADR-0004: Supabase (Postgres, Auth, Storage) + Drizzle ORM

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decidido por:** dueño del producto

## Contexto

El dominio es relacional (atletas, metas, planes, sesiones, actividades y, más adelante, matches y viajes). Hace falta login con Apple, Google y código por correo, y almacenamiento de archivos (notas de voz, exportaciones).

## Opciones consideradas

1. **Supabase + API propia:** Postgres administrado, Auth y Storage; la lógica pesada va en la API.
2. **Todo en Supabase (Edge Functions):** las funciones tienen límite de tiempo y no alcanzan para el agente.
3. **Firebase:** su base de datos no es relacional y se complica con matches y reportes.
4. **Convex:** ecosistema más chico y más dependencia de un solo proveedor.

Para el acceso a datos: **Drizzle** (tipos exactos, cercano a SQL, migraciones versionadas), **Prisma** (más pesado) o **supabase-js** (los tipos se complican conforme crece el modelo).

## Decisión

**Supabase** para Postgres, Auth y Storage, y **Drizzle ORM** para el esquema y las consultas desde la API y los jobs. Conexión mediante el pooler de transacciones (`prepare: false`).

## Consecuencias

- Los enums de la base de datos se generan desde `@athletiq/shared`.
- Drizzle solo administra el esquema `public`; los de Supabase (auth, storage) no se tocan.
- Hay que definir políticas RLS si algún cliente lee Supabase directo; por regla, los datos de negocio pasan por la API.
