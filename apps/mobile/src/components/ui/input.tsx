import { cn } from '@/lib/utils';
import { Platform, TextInput } from 'react-native';

// Ajustado a DESIGN.md: 52px de alto, borde de 1.5px y foco con borde marino
// (en web, además, el halo Boya).
function Input({
  className,
  ...props
}: React.ComponentProps<typeof TextInput> & React.RefAttributes<TextInput>) {
  return (
    <TextInput
      className={cn(
        'h-[52px] w-full min-w-0 flex-row items-center rounded-lg border-[1.5px] border-input bg-background px-4 font-sans text-[17px] leading-[22px] text-foreground',
        props.editable === false &&
          cn(
            'bg-muted text-ink-muted dark:text-night-soft',
            Platform.select({ web: 'disabled:pointer-events-none disabled:cursor-not-allowed' }),
          ),
        Platform.select({
          web: cn(
            'placeholder:text-muted-foreground selection:bg-buoy selection:text-ink outline-none transition-[color,box-shadow]',
            'focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-ring/55',
            'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
          ),
          native: 'focus:border-primary placeholder:text-muted-foreground',
        }),
        className,
      )}
      {...props}
    />
  );
}

export { Input };
