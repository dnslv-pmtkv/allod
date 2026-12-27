import { Icon } from "@/components/Icon";
import { cn } from "@/lib/utils";

/** 1 urgent, 2 high, 3 medium, 4 none. */
export type Priority = 1 | 2 | 3 | 4;

export interface PriorityFlagProps {
  priority?: Priority;
  /** The "P1" text. Keep it wherever there is room: the colours alone are too close to tell apart. */
  showLabel?: boolean;
  size?: number;
  className?: string;
}

const flagColor: Record<Priority, string> = {
  1: "text-allod-priority-1",
  2: "text-allod-priority-2",
  3: "text-allod-priority-3",
  4: "text-allod-ink-subtle",
};

// Design: design/system/components/PriorityFlag.md. Not for task rows: there the checkbox shows priority.
export function PriorityFlag({
  priority = 4,
  showLabel = true,
  size = 16,
  className,
}: PriorityFlagProps) {
  return (
    <span
      title={`Priority ${priority}`}
      className={cn(
        "inline-flex items-center gap-1 text-allod-caption text-muted-foreground",
        className,
      )}
    >
      <Icon name="flag" size={size} className={flagColor[priority]} />
      {showLabel && <span>P{priority}</span>}
    </span>
  );
}
