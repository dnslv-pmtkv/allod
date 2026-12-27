import type { ReactNode } from "react";

import { Icon } from "@/components/Icon";
import { cn } from "@/lib/utils";

export type DueStatus = "overdue" | "today" | "tomorrow" | "upcoming";

export interface DateChipProps {
  status?: DueStatus;
  /** Appends the repeat icon. */
  recurring?: boolean;
  /** The date has a time: shows a clock instead of the calendar. */
  time?: boolean;
  /** A bordered 24px chip for pickers and task detail. Task rows use the plain form. */
  filled?: boolean;
  /** The human label: "Today 14:00", "Tomorrow", "Mon", "12 Jan". */
  children?: ReactNode;
  className?: string;
}

const statusColor: Record<DueStatus, string> = {
  overdue: "text-destructive",
  today: "text-primary",
  tomorrow: "text-allod-warning",
  upcoming: "text-muted-foreground",
};

// Filled chips are outlined, except today and overdue, which get a soft fill instead.
const filledStyle: Record<DueStatus, string> = {
  overdue: "border-transparent bg-allod-danger-soft",
  today: "border-transparent bg-allod-accent-soft",
  tomorrow: "",
  upcoming: "",
};

// Design: design/system/components/DateChip.md.
export function DateChip({
  status = "upcoming",
  recurring,
  time,
  filled,
  children,
  className,
}: DateChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-allod-caption whitespace-nowrap",
        statusColor[status],
        filled && [
          "h-6 rounded-allod-sm border border-border px-2",
          filledStyle[status],
        ],
        className,
      )}
    >
      <Icon name={time ? "clock" : "calendar"} size={14} />
      <span>{children}</span>
      {recurring && <Icon name="repeat" size={14} title="Repeats" />}
    </span>
  );
}
