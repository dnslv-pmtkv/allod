import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import { cn } from '@/lib/utils';

// Design: design/system/components/TextField.md. Hover darkens the border,
// focus turns it green with a 1px glow, an error turns it red.
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        'h-(--allod-size-control) w-full min-w-0 rounded-allod-sm border border-input bg-background px-3 text-allod-body text-foreground outline-none',
        'transition-[border-color,box-shadow] duration-(--allod-duration-fast) ease-(--allod-ease-standard) motion-reduce:transition-none',
        'placeholder:text-allod-ink-subtle hover:border-allod-ink-subtle',
        'focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring',
        'aria-invalid:border-destructive',
        'file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-allod-small file:font-medium file:text-foreground',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
