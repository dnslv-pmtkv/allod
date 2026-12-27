import type { ReactNode } from "react";

import { DateChip, type DueStatus } from "@/components/DateChip";
import { Icon } from "@/components/Icon";
import type { Priority } from "@/components/PriorityFlag";
import { Tag, type LabelColor } from "@/components/Tag";
import { TaskCheckbox } from "@/components/TaskCheckbox";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItems,
  DropdownMenuTrigger,
  type MenuItem,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface TaskRowProps {
  title: ReactNode;
  /** Clipped to one line. */
  description?: ReactNode;
  priority?: Priority;
  checked?: boolean;
  onToggle?: () => void;
  due?: {
    label: string;
    status: DueStatus;
    recurring?: boolean;
    time?: boolean;
  };
  /** Done out of total, such as "1/3". */
  subtasks?: string;
  comments?: number;
  labels?: { name: string; color?: LabelColor }[];
  /** Pushed to the right end of the metadata line. */
  project?: { name: string; color?: LabelColor };
  /** Set to false to drop the hover actions. */
  actions?: boolean;
  onEdit?: () => void;
  onSchedule?: () => void;
  /** Items for the More button's menu. */
  moreItems?: MenuItem[];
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

// The row is already surface-hover when these show, so they hover one step darker.
const actionClasses = "hover:bg-allod-surface-active";

// Design: design/system/components/TaskRow.md. Render inside an element with role="list".
// Flat, hairline below; actions fade in on hover or focus within, and stay while their menu is open.
export function TaskRow({
  title,
  description,
  priority = 4,
  checked = false,
  onToggle,
  due,
  subtasks,
  comments,
  labels = [],
  project,
  actions = true,
  onEdit,
  onSchedule,
  moreItems,
  className,
}: TaskRowProps) {
  const hasMeta = Boolean(
    due || subtasks || comments || labels.length || project,
  );

  return (
    <div
      role="listitem"
      className={cn(
        "group/task relative box-border flex min-h-(--allod-size-row-min) items-start gap-2 border-b border-border bg-background px-2 py-2.5",
        "transition-colors duration-(--allod-duration-fast) ease-(--allod-ease-standard) motion-reduce:transition-none hover:bg-accent",
        className,
      )}
    >
      <div className="flex flex-none pt-px">
        <TaskCheckbox
          checked={checked}
          priority={priority}
          label={typeof title === "string" ? title : undefined}
          onChange={onToggle}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div
          className={cn(
            "text-allod-body wrap-anywhere",
            checked
              ? "text-allod-ink-disabled line-through"
              : "text-foreground",
          )}
        >
          {title}
        </div>
        {description ? (
          <div
            className={cn(
              "truncate text-allod-small text-muted-foreground",
              checked && "opacity-60",
            )}
          >
            {description}
          </div>
        ) : null}
        {hasMeta && (
          <div
            className={cn(
              "mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-allod-caption text-muted-foreground",
              checked && "opacity-60",
            )}
          >
            {due && (
              <DateChip
                status={due.status}
                recurring={due.recurring}
                time={due.time}
              >
                {due.label}
              </DateChip>
            )}
            {subtasks && (
              <span className="inline-flex items-center gap-1">
                <Icon name="subtasks" size={14} title="Subtasks" />
                {subtasks}
              </span>
            )}
            {comments ? (
              <span className="inline-flex items-center gap-1">
                <Icon name="comment" size={14} title="Comments" />
                {comments}
              </span>
            ) : null}
            {labels.map((label) => (
              <Tag key={label.name} color={label.color} plain>
                {label.name}
              </Tag>
            ))}
            {project && (
              <span className="ml-auto inline-flex items-center gap-1">
                {project.name}
                <span
                  aria-hidden
                  className={cn(
                    "size-2 flex-none rounded-full",
                    dotColor[project.color ?? "slate"],
                  )}
                />
              </span>
            )}
          </div>
        )}
      </div>

      {actions && (
        <div
          className={cn(
            "-my-1 flex gap-0.5 opacity-0",
            "transition-opacity duration-(--allod-duration-fast) ease-(--allod-ease-standard) motion-reduce:transition-none",
            "group-focus-within/task:opacity-100 group-hover/task:opacity-100 has-data-popup-open:opacity-100",
          )}
        >
          <Button
            variant="ghost"
            size="sm"
            icon="edit"
            aria-label="Edit task"
            onClick={onEdit}
            className={actionClasses}
          />
          <Button
            variant="ghost"
            size="sm"
            icon="calendar"
            aria-label="Set due date"
            onClick={onSchedule}
            className={actionClasses}
          />
          {moreItems ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    icon="more"
                    aria-label="More actions"
                    className={cn(
                      actionClasses,
                      "data-popup-open:bg-allod-surface-active",
                    )}
                  />
                }
              />
              <DropdownMenuContent align="end">
                <DropdownMenuItems items={moreItems} />
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              icon="more"
              aria-label="More actions"
              className={actionClasses}
            />
          )}
        </div>
      )}
    </div>
  );
}
