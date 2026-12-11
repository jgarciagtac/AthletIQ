declare namespace tokens {
  type Tone = { DEFAULT: string; soft: string };

  /** Roles semánticos de shadcn/ui; cada clave se vuelve una variable CSS (--background…). */
  type SemanticRole =
    | 'background'
    | 'foreground'
    | 'card'
    | 'card-foreground'
    | 'popover'
    | 'popover-foreground'
    | 'primary'
    | 'primary-foreground'
    | 'secondary'
    | 'secondary-foreground'
    | 'muted'
    | 'muted-foreground'
    | 'accent'
    | 'accent-foreground'
    | 'destructive'
    | 'border'
    | 'input'
    | 'ring'
    | 'chart-1'
    | 'chart-2'
    | 'chart-3'
    | 'chart-4'
    | 'chart-5'
    | 'sidebar'
    | 'sidebar-foreground'
    | 'sidebar-primary'
    | 'sidebar-primary-foreground'
    | 'sidebar-accent'
    | 'sidebar-accent-foreground'
    | 'sidebar-border'
    | 'sidebar-ring';

  interface DesignTokens {
    colors: {
      canvas: { DEFAULT: string; line: string; field: string };
      ink: { DEFAULT: string; soft: string; muted: string };
      water: { DEFAULT: string; strong: string };
      pool: string;
      buoy: string;
      night: {
        DEFAULT: string;
        surface: string;
        line: string;
        field: string;
        water: string;
        ink: string;
        soft: string;
      };
      zone: Record<1 | 2 | 3 | 4 | 5, string>;
      success: Tone;
      warning: Tone;
      danger: Tone;
    };
    semantic: {
      light: Record<SemanticRole, string>;
      dark: Record<SemanticRole, string>;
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
