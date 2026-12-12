declare namespace tokens {
  type Tone = { DEFAULT: string; soft: string };

  interface DesignTokens {
    colors: {
      canvas: { DEFAULT: string; line: string };
      ink: { DEFAULT: string; soft: string; muted: string };
      water: { DEFAULT: string; strong: string };
      pool: string;
      buoy: string;
      night: { DEFAULT: string; surface: string; line: string; ink: string; soft: string };
      zone: Record<1 | 2 | 3 | 4 | 5, string>;
      success: Tone;
      warning: Tone;
      danger: Tone;
    };
    fontFamily: {
      sans: string[];
      numeric: string[];
      brand: string[];
      mono: string[];
    };
    borderRadius: {
      control: string;
      card: string;
      pill: string;
    };
  }
}

declare const tokens: tokens.DesignTokens;
export = tokens;
