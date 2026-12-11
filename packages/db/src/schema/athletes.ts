import {
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
  date,
  unique,
} from 'drizzle-orm/pg-core';
import { racePriorityEnum, sportEnum, wearableProviderEnum } from './enums';

/** Perfil del atleta. El id es el mismo que el del usuario en Supabase Auth. */
export const athletes = pgTable('athletes', {
  id: uuid('id').primaryKey(),
  displayName: text('display_name').notNull(),
  locale: text('locale').notNull().default('es'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

/** Competencias objetivo del atleta; el plan de entrenamiento se construye hacia ellas. */
export const raceGoals = pgTable('race_goals', {
  id: uuid('id').primaryKey().defaultRandom(),
  athleteId: uuid('athlete_id')
    .notNull()
    .references(() => athletes.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  sport: sportEnum('sport').notNull(),
  distanceKm: numeric('distance_km', { precision: 7, scale: 2, mode: 'number' }).notNull(),
  raceDate: date('race_date').notNull(),
  targetTimeSeconds: integer('target_time_seconds'),
  priority: racePriorityEnum('priority').notNull().default('A'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

/** Conexiones del atleta con Garmin / Apple Health / Health Connect. */
export const wearableConnections = pgTable(
  'wearable_connections',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    athleteId: uuid('athlete_id')
      .notNull()
      .references(() => athletes.id, { onDelete: 'cascade' }),
    provider: wearableProviderEnum('provider').notNull(),
    externalUserId: text('external_user_id'),
    connectedAt: timestamp('connected_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique().on(t.athleteId, t.provider)],
);
