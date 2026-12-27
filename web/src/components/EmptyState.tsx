import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  /** One line, calm: "All clear for today". */
  title: ReactNode;
  /** At most one, usually a Button. */
  action?: ReactNode;
  /** Hide it for search with no results, which shows the title alone. */
  illustration?: boolean;
  /** One sentence of body text. */
  children?: ReactNode;
  className?: string;
}

// Two finished task rows on an accent-soft disc, drawn from tokens so it follows the theme.
function Illustration() {
  const tick = {
    fill: "none",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  return (
    <svg
      width={120}
      height={88}
      viewBox="0 0 120 88"
      aria-hidden
      className="mb-3"
    >
      <circle className="fill-allod-accent-soft" cx={60} cy={44} r={44} />
      <rect
        className="fill-allod-bg stroke-allod-border-strong"
        x={22}
        y={26}
        width={76}
        height={18}
        rx={6}
      />
      <rect
        className="fill-allod-bg stroke-allod-border-strong"
        x={22}
        y={50}
        width={76}
        height={18}
        rx={6}
      />
      <circle className="fill-primary" cx={33} cy={35} r={5} />
      <path
        className="stroke-allod-on-accent"
        d="M30.8 35.2l1.6 1.6 3-3.2"
        {...tick}
      />
      <rect
        className="fill-allod-border"
        x={43}
        y={33}
        width={40}
        height={4}
        rx={2}
      />
      <circle className="fill-primary" cx={33} cy={59} r={5} />
      <path
        className="stroke-allod-on-accent"
        d="M30.8 59.2l1.6 1.6 3-3.2"
        {...tick}
      />
      <rect
        className="fill-allod-border"
        x={43}
        y={57}
        width={28}
        height={4}
        rx={2}
      />
    </svg>
  );
}

// Design: design/system/components/EmptyState.md. Same illustration everywhere.
export function EmptyState({
  title,
  action,
  illustration = true,
  children,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 px-6 py-12 text-center",
        className,
      )}
    >
      {illustration && <Illustration />}
      <p className="m-0 text-allod-heading text-foreground">{title}</p>
      {children && (
        <p className="m-0 max-w-[300px] text-allod-small text-muted-foreground">
          {children}
        </p>
      )}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
