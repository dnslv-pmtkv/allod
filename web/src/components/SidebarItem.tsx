import type { MouseEventHandler, ReactNode } from "react";

import { Icon, type IconName } from "@/components/Icon";
import type { LabelColor } from "@/components/Tag";
import { cn } from "@/lib/utils";

export interface SidebarItemProps {
  /** For built-in views. Ignored when color is set. */
  icon?: IconName;
  /** For projects: shows a colour dot instead of an icon. */
  color?: LabelColor;
  /** Open tasks. Hidden when zero. */
  count?: number;
  /** The current page. */
  active?: boolean;
  /** Renders a link. Without it the item is a button. */
  href?: string;
  onClick?: MouseEventHandler;
  children?: ReactNode;
  className?: string;
}

const dotColor: Record<LabelColor, string> = {
  slate: "bg-allod-label-slate",
  red: "bg-allod-label-red",
  amber: "bg-allod-label-amber",
  green: "bg-allod-label-green",
  teal: "bg-allod-label-teal",
  blue: "bg-allod-label-blue",
  violet: "bg-allod-label-violet",
  pink: "bg-allod-label-pink",
};

// Design: design/system/components/SidebarItem.md. Sits in a bg-sidebar column,
// --allod-size-sidebar wide with p-3 and gap-px between items.
export function SidebarItem({
  icon = "hash",
  color,
  count,
  active,
  href,
  onClick,
  children,
  className,
}: SidebarItemProps) {
  const classes = cn(
    "box-border flex h-(--allod-size-control) w-full cursor-pointer items-center gap-2.5 rounded-allod-sm pr-2 pl-2.5 text-left text-allod-small no-underline",
    "transition-colors duration-(--allod-duration-fast) ease-(--allod-ease-standard) motion-reduce:transition-none",
    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    active
      ? "bg-allod-accent-soft font-medium text-primary [&>svg]:text-primary"
      : "text-foreground hover:bg-accent [&>svg]:text-muted-foreground",
    className,
  );

  const content = (
    <>
      {color ? (
        <span
          aria-hidden
          className={cn(
            "mx-1.5 size-2 flex-none rounded-full",
            dotColor[color],
          )}
        />
      ) : (
        <Icon name={icon} size={18} />
      )}
      <span className="flex-1 truncate">{children}</span>
      {count ? (
        <span
          className={cn(
            "text-allod-caption tabular-nums",
            active ? "text-primary" : "text-muted-foreground",
          )}
        >
          {count}
        </span>
      ) : null}
    </>
  );

  const current = active ? "page" : undefined;
  return href ? (
    <a href={href} aria-current={current} onClick={onClick} className={classes}>
      {content}
    </a>
  ) : (
    <button
      type="button"
      aria-current={current}
      onClick={onClick}
      className={classes}
    >
      {content}
    </button>
  );
}

/** A group heading in the sidebar, such as "My projects". */
export function SidebarGroupLabel({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "px-2.5 pt-4 pb-1 text-allod-overline text-muted-foreground uppercase",
        className,
      )}
    >
      {children}
    </div>
  );
}
