import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { Slot } from '@rn-primitives/slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Platform, View } from 'react-native';

// Píldoras de estado de DESIGN.md (igual que apps/web): siempre con ícono además
// del color (Cumplida, Parcial, No hecha, Descanso, Hoy).
const badgeVariants = cva(
  cn(
    'group h-7 shrink-0 flex-row items-center justify-center gap-1.5 self-start overflow-hidden rounded-full border border-transparent px-2.5',
    Platform.select({
      web: 'w-fit whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ring [&>svg]:pointer-events-none',
    }),
  ),
  {
    variants: {
      variant: {
        default: 'bg-primary',
        secondary: 'bg-secondary',
        outline: 'border-border bg-card',
        success: 'bg-success-soft',
        warning: 'bg-warning-soft',
        destructive: 'bg-danger-soft',
        today: 'bg-buoy',
        ghost: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

const badgeTextVariants = cva('font-semibold text-[13px] leading-4', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-muted-foreground',
      success: 'text-success',
      warning: 'text-warning',
      destructive: 'text-danger',
      today: 'text-ink',
      ghost: 'text-muted-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type BadgeProps = React.ComponentProps<typeof View> &
  React.RefAttributes<View> & {
    asChild?: boolean;
  } & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, asChild, ...props }: BadgeProps) {
  const Component = asChild ? Slot : View;
  return (
    <TextClassContext.Provider value={badgeTextVariants({ variant })}>
      <Component className={cn(badgeVariants({ variant }), className)} {...props} />
    </TextClassContext.Provider>
  );
}

export { Badge, badgeTextVariants, badgeVariants };
export type { BadgeProps };
