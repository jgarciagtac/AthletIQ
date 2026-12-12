import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Platform, Pressable } from 'react-native';

// Ajustado a DESIGN.md (igual que apps/web): 52px de alto (objetivo táctil grande),
// radio de control (14px), foco con contorno Boya y estado deshabilitado sin transparencia.
const buttonVariants = cva(
  cn(
    'group shrink-0 flex-row items-center justify-center gap-2.5 rounded-lg border border-transparent',
    Platform.select({
      web: "whitespace-nowrap outline-none transition-all focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ring disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-5 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    }),
  ),
  {
    variants: {
      variant: {
        default: cn(
          'bg-primary active:bg-primary/90',
          Platform.select({ web: 'hover:bg-primary/90' }),
        ),
        secondary: cn(
          'bg-secondary active:bg-water-strong dark:active:bg-night-line',
          Platform.select({ web: 'hover:bg-water-strong dark:hover:bg-night-line' }),
        ),
        outline: cn(
          'border-[1.5px] border-primary bg-transparent active:bg-muted',
          Platform.select({ web: 'hover:bg-muted' }),
        ),
        ghost: cn('active:bg-muted', Platform.select({ web: 'hover:bg-muted' })),
        destructive: cn(
          'bg-danger-soft active:bg-danger-soft/70 dark:bg-destructive/15 dark:active:bg-destructive/25',
          Platform.select({ web: 'hover:bg-danger-soft/70 dark:hover:bg-destructive/25' }),
        ),
        link: 'h-auto px-0',
      },
      size: {
        default: 'h-[52px] px-[22px]',
        sm: 'h-10 gap-2 rounded-[12px] px-4',
        lg: 'h-14 px-7',
        icon: 'h-[52px] w-[52px]',
        'icon-sm': 'h-10 w-10 rounded-[12px]',
        'icon-lg': 'h-14 w-14',
      },
      disabled: {
        true: 'border-transparent bg-muted active:bg-muted',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      disabled: false,
    },
  },
);

const buttonTextVariants = cva(
  cn(
    'font-semibold text-foreground',
    Platform.select({ web: 'pointer-events-none transition-colors' }),
  ),
  {
    variants: {
      variant: {
        default: 'text-primary-foreground',
        secondary: 'text-secondary-foreground',
        outline: 'text-foreground',
        ghost: 'text-foreground',
        destructive: 'text-danger dark:text-destructive',
        link: cn('text-foreground underline', Platform.select({ web: 'underline-offset-4' })),
      },
      size: {
        default: 'text-[17px]',
        sm: 'text-[15px]',
        lg: 'text-lg',
        icon: '',
        'icon-sm': '',
        'icon-lg': '',
      },
      disabled: {
        true: 'text-ink-muted dark:text-night-soft',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      disabled: false,
    },
  },
);

type ButtonProps = React.ComponentProps<typeof Pressable> &
  React.RefAttributes<typeof Pressable> &
  Omit<VariantProps<typeof buttonVariants>, 'disabled'>;

function Button({ className, variant, size, ...props }: ButtonProps) {
  const disabled = Boolean(props.disabled);
  return (
    <TextClassContext.Provider value={buttonTextVariants({ variant, size, disabled })}>
      <Pressable
        className={cn(buttonVariants({ variant, size, disabled }), className)}
        role="button"
        {...props}
      />
    </TextClassContext.Provider>
  );
}

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
