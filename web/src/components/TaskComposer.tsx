import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";

import { Icon } from "@/components/Icon";
import { PriorityFlag, type Priority } from "@/components/PriorityFlag";
import { Tag, type LabelColor } from "@/components/Tag";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export type DueOption = "today" | "tomorrow" | "next-week";

/** What the chips and the description add to the title. Unset chips are left out. */
export interface TaskDetails {
  description: string;
  due?: DueOption;
  priority?: Priority;
}

export interface TaskComposerProps {
  placeholder?: string;
  defaultTitle?: string;
  /** Shown as a Tag in the footer. Defaults to Inbox. */
  project?: { name: string; color?: LabelColor };
  /** Called on Enter or "Add task". The form then clears for the next task. */
  onSubmit?: (title: string, details: TaskDetails) => void;
  /** Called on Escape or "Cancel". */
  onCancel?: () => void;
  /** Focuses the task name on mount. Default true, since the composer opens on request. */
  autoFocus?: boolean;
  /** For the quick-add dialog pass "rounded-allod-lg shadow-allod-lg". */
  className?: string;
}

const dueLabels: Record<DueOption, string> = {
  today: "Today",
  tomorrow: "Tomorrow",
  "next-week": "Next week",
};

const chipClasses = cn(
  "inline-flex h-6.5 cursor-pointer items-center gap-1 rounded-allod-sm border border-border bg-transparent px-2 text-allod-caption text-muted-foreground",
  "transition-colors duration-(--allod-duration-fast) ease-(--allod-ease-standard) motion-reduce:transition-none",
  "hover:bg-accent hover:text-accent-foreground data-popup-open:bg-accent data-popup-open:text-accent-foreground",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
);

const fieldClasses =
  "w-full border-0 bg-transparent p-0 outline-none placeholder:text-allod-ink-subtle";

// Design: design/system/components/TaskComposer.md. Opens in place of the "+ Add task" row.
export function TaskComposer({
  placeholder = "Task name",
  defaultTitle = "",
  project,
  onSubmit,
  onCancel,
  autoFocus = true,
  className,
}: TaskComposerProps) {
  const [title, setTitle] = useState(defaultTitle);
  const [description, setDescription] = useState("");
  const [due, setDue] = useState<DueOption | "none">("none");
  const [priority, setPriority] = useState<Priority>(4);
  const titleRef = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = title.trim();
    if (!name) return;
    onSubmit?.(name, {
      description: description.trim(),
      due: due === "none" ? undefined : due,
      priority: priority === 4 ? undefined : priority,
    });
    setTitle("");
    setDescription("");
    setDue("none");
    setPriority(4);
    titleRef.current?.focus();
  }

  // Only Escape pressed in the form itself: an open chip menu lives in a portal and
  // closes on its own Escape without cancelling the composer.
  function keyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (
      event.key === "Escape" &&
      event.currentTarget.contains(event.target as Node)
    ) {
      event.preventDefault();
      onCancel?.();
    }
  }

  return (
    <form
      onSubmit={submit}
      onKeyDown={keyDown}
      className={cn(
        "rounded-allod-md border border-allod-border-strong bg-allod-surface-raised text-foreground shadow-allod-sm",
        "transition-colors duration-(--allod-duration-fast) ease-(--allod-ease-standard) focus-within:border-allod-ink-subtle motion-reduce:transition-none",
        className,
      )}
    >
      <div className="flex flex-col gap-0.5 px-3 pt-3 pb-2">
        <input
          ref={titleRef}
          aria-label="Task name"
          placeholder={placeholder}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus={autoFocus}
          className={cn(fieldClasses, "text-allod-body-strong text-foreground")}
        />
        <input
          aria-label="Description"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={cn(fieldClasses, "text-allod-small text-muted-foreground")}
        />
      </div>

      <div className="flex flex-wrap gap-1.5 px-3 pt-2 pb-3">
        <DropdownMenu>
          <DropdownMenuTrigger
            type="button"
            className={chipClasses}
            aria-label={
              due === "none" ? undefined : `Due ${dueLabels[due].toLowerCase()}`
            }
          >
            <Icon name="calendar" size={14} />
            {due === "none" ? "Date" : dueLabels[due]}
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            <DropdownMenuRadioGroup
              value={due}
              onValueChange={(value: DueOption | "none") => setDue(value)}
            >
              {(Object.keys(dueLabels) as DueOption[]).map((option) => (
                <DropdownMenuRadioItem key={option} value={option} closeOnClick>
                  {dueLabels[option]}
                </DropdownMenuRadioItem>
              ))}
              <DropdownMenuRadioItem value="none" closeOnClick>
                No date
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            type="button"
            className={chipClasses}
            aria-label={priority === 4 ? undefined : `Priority ${priority}`}
          >
            {priority === 4 ? (
              <>
                <Icon name="flag" size={14} />
                Priority
              </>
            ) : (
              <PriorityFlag priority={priority} size={14} />
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            <DropdownMenuRadioGroup
              value={priority}
              onValueChange={(value: Priority) => setPriority(value)}
            >
              {([1, 2, 3, 4] as Priority[]).map((p) => (
                <DropdownMenuRadioItem key={p} value={p} closeOnClick>
                  <PriorityFlag priority={p} showLabel={false} />
                  Priority {p}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <button type="button" className={chipClasses}>
          <Icon name="tag" size={14} />
          Labels
        </button>
        <button type="button" className={chipClasses} aria-label="More options">
          <Icon name="more" size={14} />
        </button>
      </div>

      <div className="flex items-center gap-2 border-t border-border px-3 py-2">
        <Tag color={project?.color ?? "slate"} className="mr-auto">
          {project?.name ?? "Inbox"}
        </Tag>
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="sm"
          disabled={!title.trim()}
        >
          Add task
        </Button>
      </div>
    </form>
  );
}
