# Alcance del MVP (beta cerrada)

## Dentro del MVP

### Acceso y cuenta

- Lista de espera en la landing; el administrador aprueba quién entra. Cada beta tester recibe **3 invitaciones**.
- Login con **Apple, Google o código de un solo uso por correo** (sin contraseña).
- Solo **mayores de 18**, cuestionario de salud **PAR-Q** y aviso de que la app no sustituye a un médico.
- **Eliminar la cuenta** desde la app (lo exige Apple) y **exportar los datos** (ley de protección de datos).

### Deportes y competencias

- Disciplinas: **running en ruta, trail/ultra, triatlón, ciclismo y natación**.
- Catálogo de competencias con distancias estándar más distancia personalizada:
  - Running: 5K, 10K, medio maratón, maratón, ultra 50K, 100K y 100 millas (con desnivel para trail).
  - Triatlón: sprint, olímpico, 70.3 e Ironman.
  - Ciclismo: gran fondo / ruta.
  - Natación: aguas abiertas.
- Una **carrera principal (A)** más carreras intermedias opcionales **(B/C)** que el plan usa como preparación.

### Plan de entrenamiento

- **Motor híbrido:** un motor de reglas arma la estructura (fases, progresión, descargas, taper, topes de seguridad) y Claude personaliza dentro de esos límites.
- **Modelo de carga:** TSS por sesión + CTL/ATL/TSB.
- **Sesiones:** natación, ciclismo, carrera y también **fuerza y movilidad guiadas** (biblioteca propia de ~40 ejercicios con ilustración o animación y texto).
- **Pruebas de evaluación** en las semanas 1-2, opcionales por disciplina si ya hay datos recientes. Se repiten al cerrar cada bloque.
- **Validación de la meta:** si es poco realista, la app avisa con datos y propone una alternativa; el atleta decide.
- **Visibilidad:** todo el camino por fases y semanas, con detalle completo solo en las próximas 2 semanas.

### Relojes

- **Garmin** (Connect Developer Program: lectura de actividades y salud, envío de entrenamientos con la Training API).
- **Apple Watch** (HealthKit para leer, WorkoutKit para programar entrenamientos). Solo desde la app de iPhone.
- **Android:** Health Connect para leer.
- Conexión **opcional pero recomendada**; sin reloj, registro manual (duración, distancia y esfuerzo).
- Al conectar, se importan los **últimos 6 meses** de historial.
- **Sincronización automática** de los próximos 7 días; se actualiza si el plan cambia.
- Sin app propia para watchOS: los entrenamientos llegan a la app nativa de Entrenamiento / Garmin Connect.

### Día a día

- Pantalla principal **"Hoy"** con el entrenamiento del día y el coach a un toque.
- Después de entrenar: una notificación con **un toque para el esfuerzo (1-10)** y un botón opcional de **molestia**. Sueño, variabilidad cardiaca y fatiga salen del reloj.
- **Autonomía del coach:** los ajustes menores se aplican solos (con aviso) y los grandes los aprueba el atleta.
- **Notificaciones:** entrenamiento del día, pedido de esfuerzo, cambios en el plan y resumen semanal del domingo; cada una se puede apagar por separado y hay horario de silencio.

### Coach con IA

- Chat de **texto y notas de voz**.
- Tono directo y técnico, que el atleta puede ajustar.
- Memoria visible y editable: **"Lo que sé de ti"**.
- **Sin límites de uso en la beta.** El administrador ve el costo de IA por usuario y recibe una alerta si el gasto del mes pasa un umbral (100 USD al inicio, editable).

### Plataformas

- **App móvil (iOS y Android)** con todo lo anterior.
- **Web:** lo mismo que el teléfono más vistas amplias de análisis (gráficas de carga, progreso por disciplina, vista de varias semanas). Apple Health solo se conecta desde el iPhone.
- **Sección de administración** en la web (solo la cuenta del administrador): lista de espera, atletas, costos de IA y alertas.
- Español al lanzar, con la base lista para inglés. Unidades métricas por defecto, con millas en ajustes.

## Fuera del MVP

- Nutrición e hidratación (fase 2).
- Match social, comunidad y ranking (fase 3).
- Suscripciones y cobro (fase 4).
- Agente de viajes y gastos compartidos (fase 5).
- App propia para watchOS o Wear OS.
- Menores de 18.

## Hitos de construcción

> **Orden confirmado por el dueño del producto el 2026-12-10.** Cada hito deja algo usable y prepara el siguiente.

1. **Acceso:** landing + lista de espera + invitaciones + login (Apple/Google/código) + sección de administración + eliminar y exportar cuenta.
2. **Perfil y metas:** onboarding corto, PAR-Q, catálogo de competencias, carreras A/B/C.
3. **Motor de reglas v0:** periodización y carga (TSS/CTL/ATL/TSB) para running, con topes de seguridad y pruebas de evaluación. Pantalla "Hoy" y plan por fases.
4. **Garmin:** OAuth, importación de 6 meses, webhooks de actividades, envío de 7 días con la Training API.
5. **Apple Health / Health Connect:** lectura con HealthKit/Health Connect y programación con WorkoutKit (requiere un _development build_).
6. **Retroalimentación y adaptación:** pedido de esfuerzo, molestias, ajustes automáticos y aprobaciones.
7. **Coach con IA:** chat de texto y voz, herramientas sobre el plan, "Lo que sé de ti", validación de metas.
8. **Multideporte:** natación, ciclismo y triatlón en el motor; fuerza y movilidad guiadas.
9. **Notificaciones, análisis web y pulido de la beta.**
