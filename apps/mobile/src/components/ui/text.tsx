import { cn } from '@/lib/utils';
import { Slot } from '@rn-primitives/slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Platform, Text as RNText, type Role } from 'react-native';

// Jerarquía de DESIGN.md. En React Native el interlineado va en px, no relativo.
// Las cifras usan Barlow Semi Condensed con números tabulares; siempre con su unidad.
const textVariants = cva(
  cn('font-sans text-base leading-[23px] text-foreground', Platform.select({ web: 'select-text' })),
  {
    variants: {
      variant: {
        default: '',
        display: cn(
          'font-semibold text-[46px] leading-[48px]',
          Platform.select({ web: 'text-balance' }),
        ),
        headline: cn(
          'font-semibold text-[34px] leading-[38px]',
          Platform.select({ web: 'text-balance' }),
        ),
        title: 'font-semibold text-[22px] leading-[26px]',
        lead: 'text-lg leading-[26px]',
        label: 'font-semibold text-sm leading-[18px]',
        small: 'font-semibold text-[13px] leading-[16px]',
        muted: 'text-sm leading-5 text-muted-foreground',
        numeric: 'font-numeric text-[34px] leading-[38px] tabular-nums',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

type TextVariantProps = VariantProps<typeof textVariants>;

type TextVariant = NonNullable<TextVariantProps['variant']>;

const ROLE: Partial<Record<TextVariant, Role>> = {
  display: 'heading',
  headline: 'heading',
  title: 'heading',
};

const ARIA_LEVEL: Partial<Record<TextVariant, string>> = {
  display: '1',
  headline: '2',
  title: '3',
};

const TextClassContext = React.createContext<string | undefined>(undefined);

function Text({
  className,
  asChild = false,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof RNText> &
  React.RefAttributes<typeof RNText> &
  TextVariantProps & {
    asChild?: boolean;
  }) {
  const textClass = React.useContext(TextClassContext);
  const Component = asChild ? Slot : RNText;
  return (
    <Component
      className={cn(textVariants({ variant }), textClass, className)}
      role={variant ? ROLE[variant] : undefined}
      aria-level={variant ? ARIA_LEVEL[variant] : undefined}
      {...props}
    />
  );
}

export { Text, TextClassContext };
