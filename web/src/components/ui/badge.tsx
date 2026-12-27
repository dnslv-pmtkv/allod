import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

// Design: design/system/components/Tag.md. Text stays muted; colour belongs to whatever
// dot or icon sits inside, never to the badge itself.
const badgeVariants = cva(
  'group/badge inline-flex w-fit shrink-0 items-center gap-1.5 text-allod-caption whitespace-nowrap text-muted-foreground [&>svg]:pointer-events-none',
  {
    variants: {
      variant: {
        // A soft 20px pill: composer, filters, task detail.
        default: 'h-5 rounded-full bg-allod-surface-hover px-2',
        // No pill, for dense task metadata.
        plain: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Badge({
  className,
  variant = 'default',
  render,
  ...props
}: useRender.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: 'badge',
      variant,
    },
  });
}

export { Badge };
