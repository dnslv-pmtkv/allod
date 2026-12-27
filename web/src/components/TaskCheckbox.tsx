import type { Priority } from '@/components/PriorityFlag';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

export interface TaskCheckboxProps {
  checked?: boolean;
  priority?: Priority;
  /** The task's title. Goes into the accessible name with the priority. */
  label?: string;
  onChange?: () => void;
  className?: string;
}

// Sets the variables components/ui/checkbox.tsx reads. P4 keeps its plain ring.
const priorityColor: Record<Priority, string> = {
  1: '[--check-color:var(--allod-priority-1)] [--check-fill:var(--allod-priority-1-soft)]',
  2: '[--check-color:var(--allod-priority-2)] [--check-fill:var(--allod-priority-2-soft)]',
  3: '[--check-color:var(--allod-priority-3)] [--check-fill:var(--allod-priority-3-soft)]',
  4: '',
};

// Design: design/system/components/TaskCheckbox.md. The accessible name carries the
// priority, so it is never conveyed by colour alone.
export function TaskCheckbox({
  checked = false,
  priority = 4,
  label = 'task',
  onChange,
  className,
}: TaskCheckboxProps) {
  const name = `${checked ? 'Mark incomplete' : 'Complete'}: ${label}${priority < 4 ? ` (priority ${priority})` : ''}`;

  return (
    <Checkbox
      checked={checked}
      onCheckedChange={() => onChange?.()}
      aria-label={name}
      className={cn(priorityColor[priority], className)}
    />
  );
}
