import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { Icon, type IconName } from "@/components/Icon";
import { cn } from "@/lib/utils";

// Design: design/system/components/Button.md. One primary per view or dialog.
const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-allod-sm border border-transparent whitespace-nowrap select-none",
    "transition-[background-color,border-color,color] duration-(--allod-duration-fast) ease-(--allod-ease-standard) motion-reduce:transition-none",
    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    // Disabled stays visible: a flat fill and dimmed text, whatever the variant.
    "data-disabled:cursor-not-allowed data-disabled:border-transparent data-disabled:bg-allod-surface-active data-disabled:text-allod-ink-disabled data-disabled:filter-none",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-allod-accent-hover",
        secondary:
          "border-border bg-allod-surface-raised text-foreground hover:bg-accent",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground",
        danger: "bg-destructive text-allod-on-accent hover:brightness-94",
      },
      size: {
        md: "h-(--allod-size-control) px-3 text-allod-body-strong",
        sm: "h-(--allod-size-control-sm) px-2.5 text-allod-small font-medium",
      },
      iconOnly: {
        true: "aspect-square px-0",
        false: "",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
      iconOnly: false,
    },
  },
);

type ButtonProps = ButtonPrimitive.Props &
  Omit<VariantProps<typeof buttonVariants>, "iconOnly"> & {
    /** Leading icon. With no children the button is icon-only and needs an aria-label. */
    icon?: IconName;
  };

function Button({
  className,
  variant,
  size,
  icon,
  children,
  ...props
}: ButtonProps) {
  const iconOnly = Boolean(icon) && !children;
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, iconOnly }), className)}
      {...props}
    >
      {icon && <Icon name={icon} size={size === "sm" ? 16 : 18} />}
      {children}
    </ButtonPrimitive>
  );
}

export { Button };
export type { ButtonProps };
