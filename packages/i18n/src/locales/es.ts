// Idioma base. Toda llave nueva se agrega aquí primero; el tipo obliga a traducirla en los demás idiomas.
export const es = {
  app: {
    name: 'AthletIQ',
    tagline: 'Tu coach de endurance que se adapta a cada entrenamiento.',
  },
  home: {
    title: 'Tu próxima meta empieza aquí',
    subtitle: 'Maratón, ultra de 100 km o triatlón: un plan que se ajusta a ti, semana a semana.',
  },
} as const;

type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : DeepString<T[K]> };
export type Messages = DeepString<typeof es>;
