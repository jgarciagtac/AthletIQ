import * as React from 'react';
import { cn } from '@/lib/utils';

// DESIGN.md: 52px de alto, borde de 1.5px, fondo Azulejo y, al enfocar, borde Carril con halo Boya.
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-13 w-full min-w-0 rounded-lg border-[1.5px] border-input bg-background px-3.5 text-[17px] font-medium text-foreground transition-[border-color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:font-normal placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-ring/55 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-ink-muted aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/15',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
