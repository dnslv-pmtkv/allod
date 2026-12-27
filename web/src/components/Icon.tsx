import { cn } from "@/lib/utils";

import { iconPaths, type IconName } from "./icon-paths";

export type { IconName };

export interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  /** Makes the icon meaningful to screen readers. Without it the icon is hidden from them. */
  title?: string;
  className?: string;
}

export function Icon({
  name,
  size = 20,
  strokeWidth = 1.75,
  title,
  className,
}: IconProps) {
  return (
    <svg
      className={cn("inline-block flex-none align-middle", className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {iconPaths[name]}
    </svg>
  );
}
