import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';

import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';

// Design: design/system/components/TaskCheckbox.md. A round 18px ring in a 32px hit area;
// the negative margin keeps rows compact while the target stays large.
// Colour comes from two variables a caller can set, both defaulting to a plain ring:
// --check-color (ring, tick, checked fill) and --check-fill (unchecked tint).
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'group/checkbox relative -m-[7px] inline-grid size-(--allod-size-control) flex-none cursor-pointer place-items-center rounded-full',
        'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'box-border grid size-(--allod-size-checkbox) place-items-center rounded-full border-[1.5px]',
          'border-[color:var(--check-color,var(--allod-ink-subtle))] bg-[color:var(--check-fill,transparent)] text-[color:var(--check-color,var(--allod-ink-subtle))]',
          'transition-[background-color] duration-(--allod-duration-fast) ease-(--allod-ease-standard) motion-reduce:transition-none',
          'group-data-checked/checkbox:bg-[color:var(--check-color,var(--allod-ink-subtle))] group-data-checked/checkbox:text-allod-bg',
        )}
      >
        {/* Kept mounted so hover can preview the tick before it is checked. */}
        <CheckboxPrimitive.Indicator
          keepMounted
          data-slot="checkbox-indicator"
          className={cn(
            'grid place-content-center opacity-0',
            'transition-opacity duration-(--allod-duration-fast) ease-(--allod-ease-standard) motion-reduce:transition-none',
            'group-hover/checkbox:opacity-100 group-data-disabled/checkbox:opacity-0 data-checked:opacity-100',
          )}
        >
          <Icon name="check" size={12} strokeWidth={2.5} />
        </CheckboxPrimitive.Indicator>
      </span>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
