import { RACE_PRIORITIES, SPORTS, WEARABLE_PROVIDERS } from '@athletiq/shared';
import { pgEnum } from 'drizzle-orm/pg-core';

// Los valores salen de @athletiq/shared para que la BD, la API y las apps usen los mismos.
export const sportEnum = pgEnum('sport', SPORTS);
export const racePriorityEnum = pgEnum('race_priority', RACE_PRIORITIES);
export const wearableProviderEnum = pgEnum('wearable_provider', WEARABLE_PROVIDERS);
