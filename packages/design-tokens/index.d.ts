declare namespace tokens {
  type Scale = Record<50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900, string>;

  interface DesignTokens {
    colors: {
      brand: Scale;
      ink: Scale;
      success: string;
      warning: string;
      danger: string;
    };
    fontFamily: {
      sans: string[];
      mono: string[];
    };
    borderRadius: {
      card: string;
      pill: string;
    };
  }
}

declare const tokens: tokens.DesignTokens;
export = tokens;
