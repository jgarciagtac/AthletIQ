import { cn } from '@/lib/utils';
import { Platform, TextInput } from 'react-native';

function Textarea({
  className,
  multiline = true,
  numberOfLines = Platform.select({ web: 2, native: 8 }), // On web, numberOfLines also determines initial height. On native, it determines the maximum height.
  placeholderClassName,
  ...props
}: React.ComponentProps<typeof TextInput> & React.RefAttributes<TextInput>) {
  return (
    <TextInput
      className={cn(
        'min-h-28 w-full flex-row rounded-lg border-[1.5px] border-input bg-background px-4 py-3 font-sans text-[17px] leading-[24px] text-foreground',
        Platform.select({
          web: 'placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-ring/55 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive field-sizing-content resize-y outline-none transition-[color,box-shadow] focus-visible:ring-4 disabled:cursor-not-allowed',
          native: 'focus:border-primary',
        }),
        props.editable === false && 'bg-muted text-ink-muted dark:text-night-soft',
        className,
      )}
      placeholderClassName={cn('text-muted-foreground', placeholderClassName)}
      multiline={multiline}
      numberOfLines={numberOfLines}
      textAlignVertical="top"
      {...props}
    />
  );
}

export { Textarea };
