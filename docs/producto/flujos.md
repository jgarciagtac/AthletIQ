# Flujos de la aplicación (MVP)

Este documento describe cómo se mueve el atleta por AthletIQ, desde que se entera de la beta hasta el día de la carrera. Las decisiones detrás de cada flujo están en [`docs/adr/`](../adr/README.md).

> Lo marcado como **(propuesto)** todavía no está confirmado por el dueño del producto.

## Mapa general

```mermaid
flowchart TD
    A[Landing] --> B[Lista de espera]
    B -->|Admin aprueba| C[Invitación]
    I[Invitación de otro beta tester] --> C
    C --> D[Registro: Apple / Google / código por correo]
    D --> E[Verificación: 18+, PAR-Q, aviso médico]
    E --> F[Onboarding ~2 min]
    F --> G{¿Conecta reloj?}
    G -->|Garmin / Apple Health / Health Connect| H[Importar 6 meses]
    G -->|Ahora no| J[Registro manual]
    H --> K[Validar meta y generar plan]
    J --> K
    K --> L[Semanas 1-2: pruebas de evaluación]
    L --> M[Ciclo diario: Hoy → entrenar → esfuerzo → adaptar]
    M --> M
    M --> N[Carrera A]
```

## 1. Acceso a la beta

1. El visitante deja su correo en la **lista de espera** de la landing (web).
2. El administrador lo aprueba en la **sección de administración** y el sistema envía la invitación por correo.
3. Cada beta tester tiene **3 invitaciones** para su club o equipo. Una invitación de otro beta tester da acceso directo, sin pasar por la lista de espera.
4. Sin invitación válida no se puede crear la cuenta.

## 2. Registro e inicio de sesión

- Métodos: **Iniciar sesión con Apple**, **Google** o **código de un solo uso por correo**. No hay contraseñas.
- Funciona igual en el teléfono y en la web (Supabase Auth).
- Primer ingreso:
  1. Confirmar que tiene **18 años o más**.
  2. Responder el **PAR-Q**. Si alguna respuesta indica riesgo, la app recomienda consultar a un médico antes de entrenar fuerte y lo registra. Puede continuar después de aceptar el aviso y el coach empieza más conservador ([ADR-0022](../adr/0022-decisiones-complementarias-del-mvp.md)).
  3. Aceptar el aviso de que AthletIQ no sustituye a un médico, los términos y el aviso de privacidad.

## 3. Onboarding (~2 minutos)

Lo **obligatorio** se responde en una pantalla por tema, con opciones para tocar en lugar de escribir:

| Paso           | Qué se pregunta                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Deportes       | Running, trail/ultra, triatlón, ciclismo, natación (varias opciones).                                                     |
| Meta           | Carrera A del catálogo (o distancia personalizada) con fecha y, opcionalmente, tiempo objetivo. O "aún no tengo carrera". |
| Experiencia    | Años entrenando y nivel percibido.                                                                                        |
| Volumen actual | Horas o km por semana en las últimas semanas, por disciplina.                                                             |
| Disponibilidad | Días y horas por semana, si puede entrenar dos veces al día, y día preferido para la sesión larga.                        |
| Molestias      | Lesiones o molestias actuales (sí/no y dónde).                                                                            |

Lo **opcional** son campos rápidos que mejoran el primer plan y se pueden saltar:

- Marcas personales por distancia (5K, 10K, medio maratón, maratón…).
- Tiempo en 100 m de natación.
- Cuántas carreras, triatlones o competencias ha hecho.

Sin carrera, el atleta entra a un **plan de base** y la app le sugiere carreras acordes a su nivel y disciplina.

## 4. Conexión de relojes

- Se ofrece al final del onboarding y después desde ajustes. Es **opcional pero recomendada**, y la app explica que con el reloj el plan se adapta mucho mejor.
- **Garmin:** OAuth con Garmin Connect, desde el teléfono o la web.
- **Apple Watch:** permiso de HealthKit, **solo desde el iPhone**. En la web aparece "Conéctalo desde la app de iPhone".
- **Android:** permiso de Health Connect.
- Al conectar se importan los **últimos 6 meses**. Con eso se estiman la forma actual (CTL), las zonas y las marcas recientes.
- Sin reloj: **registro manual** de duración, distancia y esfuerzo (1-10).

## 5. Generación del plan

```mermaid
flowchart LR
    P[Perfil + historial + meta] --> V{¿Meta realista?}
    V -->|Sí| R[Motor de reglas: fases, carga, topes]
    V -->|No| W[Aviso con datos + meta alternativa]
    W -->|Acepta alternativa| R
    W -->|Mantiene su meta| R2[Mejor plan posible con topes de seguridad]
    R --> IA[Claude personaliza dentro de los límites]
    R2 --> IA
    IA --> PL[Plan: fases hasta la carrera, detalle de 2 semanas]
```

- **Validación de la meta:** se compara la fecha, el volumen actual y el tiempo objetivo con lo alcanzable. Si no es realista, el coach lo explica con datos (por ejemplo: "un Ironman en 5 semanas partiendo de 3 h semanales es de alto riesgo") y propone otro tiempo u otra carrera. El atleta decide; si mantiene su meta, el plan respeta los topes de seguridad.
- **Estructura:** base → construcción → pico → taper → carrera → recuperación, con semanas de descarga. Las carreras **B/C** se integran como preparación, con miniaperturas o descansos según su prioridad.
- **Lo que ve el atleta:** todas las fases y semanas hasta la carrera; detalle completo (sesiones con bloques, zonas y objetivos) solo en las **próximas 2 semanas**.
- **Sesiones de fuerza y movilidad** guiadas, desde una biblioteca propia (~40 ejercicios iniciales) con ilustración o animación corta y texto, series y repeticiones.

## 6. Semanas de evaluación (1-2)

- Las primeras 1-2 semanas incluyen pruebas por disciplina para calibrar las zonas:
  - Running: prueba de 30 min para el umbral (ritmo y frecuencia cardiaca).
  - Ciclismo: FTP de 20 min o prueba de rampa.
  - Natación: prueba de 400/200 m para el ritmo crítico (CSS).
- Cada prueba **se salta** si el reloj ya tiene el dato o el atleta dio una marca reciente.
- Se repiten al **cerrar cada bloque** (~6-8 semanas) para recalibrar.

## 7. Día a día: pantalla "Hoy"

- Al abrir la app: el **entrenamiento del día** (objetivo, bloques, zonas y por qué se hace) y el **coach a un toque**.
- Los entrenamientos de los **próximos 7 días** ya están en el reloj. Si el plan cambia, se actualizan solos.
- El atleta entrena con su reloj y la actividad llega sola (webhook de Garmin, HealthKit o Health Connect).

## 8. Después de entrenar

```mermaid
sequenceDiagram
    participant R as Reloj
    participant API as API / Jobs
    participant App as App
    participant At as Atleta
    R->>API: Actividad sincronizada
    API->>API: Calcula TSS, cumplimiento y actualiza CTL/ATL/TSB
    API->>App: Notificación "¿Qué tan duro fue?"
    At->>App: Un toque: esfuerzo 1-10 (+ molestia opcional)
    App->>API: Retroalimentación
    API->>API: Evalúa si hay que adaptar el plan
```

- **Un toque** para el esfuerzo (1-10) y un botón opcional de **molestia** (dónde e intensidad).
- Sueño, variabilidad cardiaca y fatiga **salen del reloj**. Solo se preguntan si el reloj no tiene ese dato.

## 9. Adaptación del plan

| Tipo de cambio                                                                                 | Quién decide                              |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **Menor:** mover un entrenamiento de día, bajar la intensidad de un día, acortar una sesión    | Se aplica solo y se avisa                 |
| **Grande:** cambiar el volumen de la semana, saltarse una sesión clave, reestructurar una fase | El coach lo propone; el atleta lo aprueba |

Disparadores: entrenamiento no hecho, cumplimiento bajo o alto, esfuerzo mayor al esperado, fatiga (TSB, variabilidad cardiaca, sueño), molestia reportada, cambio de disponibilidad o de meta.

**Ante una molestia:** el coach baja la carga de inmediato y sugiere ver a un profesional. Si es recurrente o fuerte, propone una pausa.

## 10. Chat con el coach

- **Texto o nota de voz** (se transcribe). Ejemplo: "Esta semana viajo y solo tengo 3 días" → el coach propone la semana reajustada.
- El coach puede consultar métricas, el plan y el historial, y proponer o aplicar cambios con las reglas del punto 9. **Nunca puede saltarse los topes del motor.**
- Tono **directo y técnico**, que explica el porqué; el atleta lo puede ajustar en ajustes.
- **Sin límites de uso** en la beta.

## 11. "Lo que sé de ti"

- El coach detecta preferencias en el chat y en el uso (por ejemplo: entrena temprano, odia la caminadora, alberca de 25 m, tirada larga en domingo).
- Se muestran en una sección **editable**: el atleta corrige o borra lo que esté mal, y el coach lo respeta.

## 12. Notificaciones

| Notificación          | Cuándo                                  |
| --------------------- | --------------------------------------- |
| Entrenamiento del día | Por la mañana                           |
| Pedido de esfuerzo    | Al sincronizar una actividad            |
| Cambio en el plan     | Cuando se aplica o se propone un ajuste |
| Resumen semanal       | Domingo                                 |

Cada una se puede apagar por separado y hay **horario de silencio**.

## 13. Metas y carreras

- El atleta puede agregar carreras **B/C**, cambiar la fecha o la carrera A, o marcar una carrera como cancelada. Cualquier cambio en la A es un **cambio grande** y regenera el plan desde la fase actual.
- **Después de la carrera A:** 1-2 semanas de recuperación, resumen de la carrera contra el objetivo, y el coach propone la siguiente meta.

## 14. Web

- Lo mismo que el teléfono: onboarding, Hoy, plan, calendario, chat y conexión con Garmin.
- Además: gráficas de carga (CTL/ATL/TSB), progreso por disciplina y vista de varias semanas.
- Apple Health solo desde el iPhone.

## 15. Cuenta y datos

- **Exportar mis datos:** descarga de perfil, metas, plan, actividades y conversaciones (JSON/CSV).
- **Eliminar mi cuenta:** desde la app y la web. Borra los datos y revoca las conexiones con Garmin y otros servicios.
- Desconectar un reloj en cualquier momento.

## 16. Administración (solo el administrador)

- Lista de espera: aprobar o rechazar.
- Atletas: listado, estado, reloj conectado, actividad reciente.
- Costo de IA por usuario y total del mes; **alerta por correo** si se pasa el umbral configurado. No hay cortes automáticos.
- Invitaciones: cuántas usó cada beta tester.
