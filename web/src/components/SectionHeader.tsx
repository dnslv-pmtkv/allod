import type { ReactNode } from "react";

import { Icon } from "@/components/Icon";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: ReactNode;
  /** Tasks in the section. */
  count?: number;
  /** Controlled state. Leave it out and the section manages its own. */
  collapsed?: boolean;
  onToggle?: () => void;
  /** One small ghost button on the right, such as "Reschedule". */
  action?: ReactNode;
  /** The section's tasks, hidden while collapsed. */
  children?: ReactNode;
  className?: string;
}

// Design: design/system/components/SectionHeader.md. Leave space-6 (mt-6) above each section.
// The toggle carries aria-expanded and, when there are children, aria-controls.
export function SectionHeader({
  title,
  count,
  collapsed,
  onToggle,
  action,
  children,
  className,
}: SectionHeaderProps) {
  return (
    <Collapsible
      open={collapsed === undefined ? undefined : !collapsed}
      onOpenChange={() => onToggle?.()}
      defaultOpen
      className={className}
    >
      <div className="flex items-center gap-1 border-b border-border pt-2 pb-1.5">
        <CollapsibleTrigger
          className={cn(
            "group/section -ml-1 inline-flex cursor-pointer items-center gap-1.5 rounded-allod-xs py-0.5 pr-1 text-allod-heading text-foreground",
            "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          )}
        >
          <Icon
            name="chevronDown"
            size={16}
            className={cn(
              "-rotate-90 text-muted-foreground group-data-panel-open/section:rotate-0",
              "transition-transform duration-(--allod-duration-base) ease-(--allod-ease-standard) motion-reduce:transition-none",
            )}
          />
          {title}
          {count != null && (
            <span className="text-allod-caption text-muted-foreground">
              {count}
            </span>
          )}
        </CollapsibleTrigger>
        {action && <span className="ml-auto">{action}</span>}
      </div>
      {children && <CollapsibleContent>{children}</CollapsibleContent>}
    </Collapsible>
  );
}
