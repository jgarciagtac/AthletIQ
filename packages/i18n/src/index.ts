import { en } from './locales/en';
import { es, type Messages } from './locales/es';

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

export const messages: Record<Locale, Messages> = { es, en };

export function getMessages(locale: Locale = DEFAULT_LOCALE): Messages {
  return messages[locale];
}

export type { Messages };
