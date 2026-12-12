import { z } from 'zod';

/** Disciplinas de endurance que cubre AthletIQ. */
export const SPORTS = ['running', 'trail_running', 'cycling', 'swimming', 'triathlon'] as const;
export const sportSchema = z.enum(SPORTS);
export type Sport = z.infer<typeof sportSchema>;

/**
 * Fases de la periodización hacia una competencia:
 * base → construcción → pico (carga máxima) → descarga (taper) → carrera → recuperación.
 */
export const TRAINING_PHASES = ['base', 'build', 'peak', 'taper', 'race', 'recovery'] as const;
export const trainingPhaseSchema = z.enum(TRAINING_PHASES);
export type TrainingPhase = z.infer<typeof trainingPhaseSchema>;

/** Prioridad de la competencia: A = objetivo principal de la temporada. */
export const RACE_PRIORITIES = ['A', 'B', 'C'] as const;
export const racePrioritySchema = z.enum(RACE_PRIORITIES);
export type RacePriority = z.infer<typeof racePrioritySchema>;

/** Fuentes de datos de relojes / salud. */
export const WEARABLE_PROVIDERS = ['garmin', 'apple_health', 'health_connect'] as const;
export const wearableProviderSchema = z.enum(WEARABLE_PROVIDERS);
export type WearableProvider = z.infer<typeof wearableProviderSchema>;

/** Meta de competencia que define el atleta (ej. ultra de 100 km en marzo). */
export const raceGoalSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1).max(120),
  sport: sportSchema,
  distanceKm: z.number().positive(),
  raceDate: z.iso.date(),
  targetTimeSeconds: z.number().int().positive().nullable(),
  priority: racePrioritySchema,
});
export type RaceGoal = z.infer<typeof raceGoalSchema>;

export const createRaceGoalSchema = raceGoalSchema.omit({ id: true });
export type CreateRaceGoal = z.infer<typeof createRaceGoalSchema>;
