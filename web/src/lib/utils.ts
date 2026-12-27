import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Without this, tailwind-merge takes text-allod-body for a color and drops it
// whenever a real color such as text-allod-ink follows it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "allod-display",
        "allod-title",
        "allod-heading",
        "allod-body",
        "allod-body-strong",
        "allod-small",
        "allod-caption",
        "allod-overline",
        "allod-kbd",
      ],
      radius: ["allod-xs", "allod-sm", "allod-md", "allod-lg", "allod-full"],
      shadow: ["allod-sm", "allod-md", "allod-lg"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
