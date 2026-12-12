# Registro de decisiones de arquitectura (ADR)

Cada decisión importante queda en un archivo `NNNN-titulo.md` con contexto, opciones, decisión y consecuencias. Usa [0000-plantilla.md](0000-plantilla.md) para crear una nueva.

**Reglas:** los ADR aceptados no se reescriben. Si una decisión cambia, se crea un ADR nuevo que la reemplaza y el anterior se marca como "Reemplazado por ADR-XXXX".

| ADR                                                          | Decisión                                                                                          | Estado   |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- | -------- |
| [0001](0001-registro-de-decisiones-y-continuidad.md)         | ADRs + `CONTINUAR_AQUI.md` + bitácora para continuidad                                            | Aceptado |
| [0002](0002-monorepo-turborepo-pnpm.md)                      | Monorepo Turborepo + pnpm, TypeScript estricto                                                    | Aceptado |
| [0003](0003-expo-y-nextjs-con-interfaz-separada.md)          | Expo (móvil) + Next.js (web) con interfaz propia por plataforma                                   | Aceptado |
| [0004](0004-supabase-y-drizzle.md)                           | Supabase + Drizzle ORM                                                                            | Aceptado |
| [0005](0005-api-hono-railway-web-vercel.md)                  | API Hono en Railway; web en Vercel                                                                | Aceptado |
| [0006](0006-trigger-dev-para-tareas-en-segundo-plano.md)     | Trigger.dev para tareas en segundo plano                                                          | Aceptado |
| [0007](0007-anthropic-claude-como-ia-del-coach.md)           | Claude como IA del coach                                                                          | Aceptado |
| [0008](0008-integracion-directa-con-relojes.md)              | Integración directa: Garmin + HealthKit/WorkoutKit + Health Connect                               | Aceptado |
| [0009](0009-estilos-tailwind-nativewind-tokens.md)           | Tailwind + NativeWind con tokens compartidos                                                      | Aceptado |
| [0010](0010-idioma-espanol-base-ingles.md)                   | Español base, i18n lista para inglés; código en inglés                                            | Aceptado |
| [0011](0011-flujo-git-ramas-y-pull-requests.md)              | Rama + Pull Request por cambio                                                                    | Aceptado |
| [0012](0012-motor-de-planes-hibrido.md)                      | Motor híbrido: reglas con topes + Claude                                                          | Aceptado |
| [0013](0013-modelo-de-carga-tss-ctl-atl-tsb.md)              | Carga TSS + CTL/ATL/TSB                                                                           | Aceptado |
| [0014](0014-autenticacion-apple-google-codigo.md)            | Login con Apple, Google y código por correo                                                       | Aceptado |
| [0015](0015-beta-cerrada-invitaciones-y-administracion.md)   | Beta cerrada, invitaciones, IA sin límites, administración                                        | Aceptado |
| [0016](0016-cero-friccion-onboarding-y-retroalimentacion.md) | Cero fricción: onboarding, pruebas y retroalimentación de un toque                                | Aceptado |
| [0017](0017-autonomia-del-coach.md)                          | Ajustes menores automáticos, grandes con aprobación                                               | Aceptado |
| [0018](0018-salud-y-seguridad.md)                            | 18+, PAR-Q, aviso médico, molestias                                                               | Aceptado |
| [0019](0019-alcance-multideporte-del-mvp.md)                 | MVP multideporte + fuerza y movilidad                                                             | Aceptado |
| [0020](0020-sincronizacion-relojes-e-historial.md)           | Sincronización de 7 días e importación de 6 meses                                                 | Aceptado |
| [0021](0021-orden-de-fases-post-mvp.md)                      | Orden de las fases después del MVP                                                                | Aceptado |
| [0022](0022-decisiones-complementarias-del-mvp.md)           | PAR-Q de riesgo, post-carrera, biblioteca de fuerza, alerta 100 USD, validación del motor, nombre | Aceptado |
| [0023](0023-identidad-visual.md)                             | Identidad visual: logotipo Atleta, paleta de Carril, Barlow, temporada en horas o km              | Aceptado |
| [0024](0024-shadcn-ui-componentes-web.md)                    | shadcn/ui (Radix) para los componentes atómicos de la web                                         | Aceptado |
| [0025](0025-react-native-reusables-movil.md)                 | React Native Reusables para los componentes atómicos de la app móvil                              | Aceptado |
