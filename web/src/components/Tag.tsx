import type { ReactNode } from "react";

import { Icon } from "@/components/Icon";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type LabelColor =
  "slate" | "red" | "amber" | "green" | "teal" | "blue" | "violet" | "pink";

export interface TagProps {
  color?: LabelColor;
  /** Drops the pill, for dense task metadata. */
  plain?: boolean;
  /** Shows a remove button after the name. */
  onRemove?: () => void;
  /** The label name: lowercase, one word by convention. */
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

// Design: design/system/components/Tag.md. Colour lives only in the dot.
export function Tag({
  color = "slate",
  plain,
  onRemove,
  children,
  className,
}: TagProps) {
  return (
    <Badge variant={plain ? "plain" : "default"} className={className}>
      <span
        aria-hidden
        className={cn("size-2 flex-none rounded-full", dotColor[color])}
      />
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label={
            typeof children === "string" ? `Remove ${children}` : "Remove label"
          }
          onClick={onRemove}
          className={cn(
            "-mr-0.5 inline-grid cursor-pointer rounded-full text-allod-ink-subtle hover:text-foreground",
            "outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
          )}
        >
          <Icon name="x" size={12} />
        </button>
      )}
    </Badge>
  );
}
