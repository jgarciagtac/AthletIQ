import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Slot } from 'radix-ui';

// Ajustado a DESIGN.md: 52px de alto (objetivo táctil grande), radio de control (14px),
// foco con contorno Boya y estado deshabilitado sin transparencia.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform,color] duration-200 ease-[cubic-bezier(.16,1,.3,1)] outline-none select-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:border-transparent disabled:bg-muted disabled:text-ink-muted disabled:shadow-none aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:-translate-y-px hover:bg-primary/92 hover:shadow-[0_10px_20px_-12px_rgba(13,43,69,.6)]',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-water-strong dark:hover:bg-night-line',
        outline:
          'border-[1.5px] border-primary bg-transparent text-foreground hover:bg-muted aria-expanded:bg-muted',
        ghost: 'text-foreground hover:bg-muted aria-expanded:bg-muted',
        destructive:
          'bg-danger-soft text-danger hover:bg-danger-soft/70 dark:bg-destructive/15 dark:text-destructive dark:hover:bg-destructive/25',
        link: 'h-auto px-0 text-foreground underline underline-offset-4 hover:decoration-2',
      },
      size: {
        default:
          'h-13 gap-2.5 px-[22px] text-[17px] has-data-[icon=inline-end]:pr-[18px] has-data-[icon=inline-start]:pl-[18px]',
        sm: "h-10 gap-2 rounded-[12px] px-4 text-[15px] [&_svg:not([class*='size-'])]:size-[18px]",
        lg: 'h-14 gap-2.5 px-7 text-lg',
        icon: 'size-13',
        'icon-sm': 'size-10 rounded-[12px]',
        'icon-lg': 'size-14',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
