import { useState, type ReactNode } from "react";

import { DateChip } from "@/components/DateChip";
import { EmptyState } from "@/components/EmptyState";
import { Icon } from "@/components/Icon";
import { iconNames } from "@/components/icon-paths";
import { PriorityFlag, type Priority } from "@/components/PriorityFlag";
import { SectionHeader } from "@/components/SectionHeader";
import { SidebarGroupLabel, SidebarItem } from "@/components/SidebarItem";
import { Tag } from "@/components/Tag";
import { TaskCheckbox } from "@/components/TaskCheckbox";
import { TaskComposer } from "@/components/TaskComposer";
import { TaskRow } from "@/components/TaskRow";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuItems,
  DropdownMenuTrigger,
  type MenuItem,
} from "@/components/ui/dropdown-menu";
import { Toaster } from "@/components/ui/sonner";
import { showToast } from "@/lib/toast";

// Every component in every state from design/system/components/*.preview.html.
// Served at /gallery in dev only (see main.tsx).

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t border-border pt-4">
      <h2 className="text-allod-heading">{title}</h2>
      {children}
    </section>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.style.colorScheme = next ? "dark" : "light";
    setDark(next);
  }

  return (
    <Button variant="ghost" icon="sun" aria-pressed={dark} onClick={toggle}>
      {dark ? "Dark" : "Light"}
    </Button>
  );
}

function TaskCheckboxDemo() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    done1: true,
    done4: true,
  });
  const toggle = (key: string) => () =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  const priorities: Priority[] = [1, 2, 3, 4];

  return (
    <div className="flex flex-wrap items-center gap-5 p-2">
      {priorities.map((p) => (
        <TaskCheckbox
          key={p}
          priority={p}
          checked={checked[p]}
          onChange={toggle(String(p))}
          label={`Priority ${p}`}
        />
      ))}
      <span className="w-4" />
      <TaskCheckbox
        priority={1}
        checked={checked.done1}
        onChange={toggle("done1")}
        label="Done P1"
      />
      <TaskCheckbox
        priority={4}
        checked={checked.done4}
        onChange={toggle("done4")}
        label="Done P4"
      />
    </div>
  );
}

function TagDemo() {
  const [showRemovable, setShowRemovable] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Tag color="blue">errands</Tag>
      <Tag color="green">home</Tag>
      <Tag color="violet">reading</Tag>
      {showRemovable && (
        <Tag color="amber" onRemove={() => setShowRemovable(false)}>
          waiting
        </Tag>
      )}
      <span className="w-4" />
      <Tag color="red" plain>
        urgent-call
      </Tag>
      <Tag color="teal" plain>
        work
      </Tag>
    </div>
  );
}

function SidebarDemo() {
  const [current, setCurrent] = useState("Today");
  const item = (name: string) => ({
    active: current === name,
    onClick: () => setCurrent(name),
  });

  return (
    <nav
      aria-label="Main"
      className="flex w-(--allod-size-sidebar) flex-col gap-px bg-sidebar p-3"
    >
      <SidebarItem icon="inbox" count={4} {...item("Inbox")}>
        Inbox
      </SidebarItem>
      <SidebarItem icon="today" count={6} {...item("Today")}>
        Today
      </SidebarItem>
      <SidebarItem icon="upcoming" {...item("Upcoming")}>
        Upcoming
      </SidebarItem>
      <SidebarItem icon="tag" {...item("Filters & labels")}>
        Filters &amp; labels
      </SidebarItem>
      <SidebarGroupLabel>My projects</SidebarGroupLabel>
      <SidebarItem color="green" count={12} {...item("Home")}>
        Home
      </SidebarItem>
      <SidebarItem color="blue" count={8} {...item("Work")}>
        Work
      </SidebarItem>
      <SidebarItem color="pink" count={0} {...item("Personal")}>
        Personal
      </SidebarItem>
      <SidebarItem color="amber" count={3} {...item("Garden renovation")}>
        Garden renovation
      </SidebarItem>
    </nav>
  );
}

function SectionHeaderDemo() {
  const [collapsed, setCollapsed] = useState(false);
  const placeholderRow = (title: string) => (
    <div className="flex min-h-(--allod-size-row-min) items-center border-b border-border text-muted-foreground">
      {title}
    </div>
  );

  return (
    <div className="flex max-w-150 flex-col gap-4">
      <SectionHeader
        title="Overdue"
        count={2}
        action={
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive"
          >
            Reschedule
          </Button>
        }
      />
      <SectionHeader
        title="Next week"
        count={5}
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      >
        {placeholderRow("Task rows go here")}
      </SectionHeader>
    </div>
  );
}

const menuItems: MenuItem[] = [
  { icon: "edit", label: "Edit task", shortcut: "E" },
  { icon: "today", label: "Due today", shortcut: "T" },
  { icon: "sun", label: "Due tomorrow" },
  { icon: "calendar", label: "Pick a date…" },
  "-",
  { heading: "Priority" },
  {
    custom: (
      <div className="flex gap-0.5 px-1 pt-0.5 pb-1">
        {([1, 2, 3, 4] as Priority[]).map((p) => (
          <DropdownMenuItem
            key={p}
            aria-label={`Priority ${p}`}
            className="size-(--allod-size-control-sm) justify-center px-0 data-highlighted:bg-allod-surface-active"
          >
            <PriorityFlag priority={p} showLabel={false} />
          </DropdownMenuItem>
        ))}
      </div>
    ),
  },
  "-",
  { icon: "archive", label: "Move to project…", shortcut: "V" },
  { icon: "trash", label: "Delete task", danger: true, shortcut: "⌫" },
];

function TaskRowDemo() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const toggle = (key: string) => () =>
    setDone((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div role="list" className="max-w-170">
      <TaskRow
        title="Call the landlord about the boiler"
        priority={1}
        checked={done.a}
        onToggle={toggle("a")}
        due={{ label: "Yesterday", status: "overdue" }}
        labels={[{ name: "home", color: "green" }]}
        project={{ name: "Home", color: "green" }}
        moreItems={menuItems}
      />
      <TaskRow
        title="Review pull request for sync service"
        description="Check the conflict resolution and the retry backoff"
        priority={2}
        checked={done.b}
        onToggle={toggle("b")}
        due={{ label: "Today 14:00", status: "today", time: true }}
        subtasks="1/3"
        comments={2}
        project={{ name: "Work", color: "blue" }}
        moreItems={menuItems}
      />
      <TaskRow
        title="Water the plants"
        priority={4}
        checked={done.c}
        onToggle={toggle("c")}
        due={{ label: "Tomorrow", status: "tomorrow", recurring: true }}
        moreItems={menuItems}
      />
      <TaskRow
        title="Read chapter 4"
        priority={3}
        checked={done.d}
        onToggle={toggle("d")}
        due={{ label: "Sat", status: "upcoming" }}
        labels={[{ name: "reading", color: "violet" }]}
        moreItems={menuItems}
      />
      <TaskRow
        title="Book dentist appointment"
        checked={!done.e}
        onToggle={toggle("e")}
        moreItems={menuItems}
      />
    </div>
  );
}

function TaskComposerDemo() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <div className="max-w-150">
        <Button variant="ghost" icon="plus" onClick={() => setOpen(true)}>
          Add task
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-150">
      <TaskComposer
        defaultTitle="Buy birthday card for Sam"
        project={{ name: "Personal", color: "pink" }}
        autoFocus={false}
        onSubmit={(title, details) => {
          const extra = [
            details.due,
            details.priority && `P${details.priority}`,
          ]
            .filter(Boolean)
            .join(", ");
          showToast(`Added “${title}”${extra ? ` (${extra})` : ""}`);
        }}
        onCancel={() => setOpen(false)}
      />
    </div>
  );
}

function MenuDemo() {
  return (
    <div className="flex items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" icon="more" aria-label="Task actions" />
          }
        />
        <DropdownMenuContent>
          <DropdownMenuItems items={menuItems} />
        </DropdownMenuContent>
      </DropdownMenu>
      <span className="text-allod-caption text-muted-foreground">
        Open it to see the menu. Hover or arrow keys show the highlight.
      </span>
    </div>
  );
}

function ToastDemo() {
  function complete() {
    showToast("1 task completed", {
      action: { label: "Undo", onClick: () => showToast("Task restored") },
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={complete}>Complete a task</Button>
      <Button onClick={() => showToast("Moved to Work")}>Move a task</Button>
      <span className="text-allod-caption text-muted-foreground">
        Shows at the bottom of the page.
      </span>
    </div>
  );
}

export default function Gallery() {
  return (
    <main className="mx-auto flex max-w-(--allod-size-content-max) flex-col gap-6 px-8 py-8">
      <header className="flex items-center justify-between">
        <h1 className="text-allod-display">Gallery</h1>
        <ThemeToggle />
      </header>

      <Section title="Icon">
        <div className="flex flex-wrap gap-1 text-muted-foreground">
          {iconNames.map((name) => (
            <span
              key={name}
              title={name}
              className="inline-grid size-9 place-items-center"
            >
              <Icon name={name} />
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 text-muted-foreground">
          <Icon name="calendar" size={20} title="20px" />
          <Icon name="calendar" size={16} title="16px" />
          <Icon name="calendar" size={14} title="14px" />
          <span className="text-allod-caption">20, 16 and 14px</span>
        </div>
      </Section>

      <Section title="Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Add task</Button>
          <Button>Cancel</Button>
          <Button variant="ghost" icon="plus">
            Add section
          </Button>
          <Button variant="danger">Delete</Button>
          <Button variant="primary" disabled>
            Add task
          </Button>
          <Button variant="ghost" icon="more" aria-label="More" />
          <Button variant="primary" size="sm">
            Save
          </Button>
        </div>
      </Section>

      <Section title="TextField">
        <div className="grid max-w-140 grid-cols-2 gap-4">
          <TextField
            label="Project name"
            placeholder="e.g. Groceries"
            hint="Shown in the sidebar."
          />
          <TextField
            icon="search"
            placeholder="Search tasks"
            aria-label="Search tasks"
          />
          <TextField
            label="Server URL"
            defaultValue="todo.local"
            error="Couldn’t reach this server."
          />
          <TextField label="Label name" defaultValue="errands" />
        </div>
      </Section>

      <Section title="TaskCheckbox">
        <TaskCheckboxDemo />
      </Section>

      <Section title="PriorityFlag">
        <div className="flex flex-wrap items-center gap-6">
          <PriorityFlag priority={1} />
          <PriorityFlag priority={2} />
          <PriorityFlag priority={3} />
          <PriorityFlag priority={4} />
        </div>
      </Section>

      <Section title="DateChip">
        <div className="flex flex-wrap items-center gap-4">
          <DateChip status="overdue">Yesterday</DateChip>
          <DateChip status="today" time>
            Today 14:00
          </DateChip>
          <DateChip status="tomorrow">Tomorrow</DateChip>
          <DateChip status="upcoming" recurring>
            Mon
          </DateChip>
          <DateChip status="upcoming">12 Jan</DateChip>
          <span className="w-4" />
          <DateChip status="today" filled>
            Today
          </DateChip>
          <DateChip status="overdue" filled>
            3 Dec
          </DateChip>
        </div>
      </Section>

      <Section title="Tag">
        <TagDemo />
      </Section>

      <Section title="SidebarItem">
        <SidebarDemo />
      </Section>

      <Section title="SectionHeader">
        <SectionHeaderDemo />
      </Section>

      <Section title="EmptyState">
        <div className="grid grid-cols-2 gap-4">
          <EmptyState
            title="All clear for today"
            action={
              <Button variant="primary" icon="plus">
                Add task
              </Button>
            }
          >
            Nothing due. Enjoy the quiet, or plan something for later.
          </EmptyState>
          <EmptyState title="No tasks match “boiler”" illustration={false} />
        </div>
      </Section>

      <Section title="Menu">
        <MenuDemo />
      </Section>

      <Section title="TaskRow">
        <TaskRowDemo />
      </Section>

      <Section title="TaskComposer">
        <TaskComposerDemo />
      </Section>

      <Section title="Toast">
        <ToastDemo />
      </Section>

      <Toaster />
    </main>
  );
}
