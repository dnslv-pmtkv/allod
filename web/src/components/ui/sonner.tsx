import { useSyncExternalStore, type CSSProperties } from "react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

import { Icon } from "@/components/Icon";
import { cn } from "@/lib/utils";

// Design: design/system/components/Toast.md. One inverted line at the bottom, usually
// with Undo. Sonner's own aria-live="polite" region announces it without taking focus,
// which is what the design's role="status" asks for.

// The theme is the .dark class on <html> (see Gallery's toggle), not next-themes.
function subscribeToThemeClass(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function useThemeClass(): "light" | "dark" {
  return useSyncExternalStore(
    subscribeToThemeClass,
    () =>
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    () => "light",
  );
}

const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Mount once near the root. Show toasts with showToast() from @/lib/toast. */
function Toaster({ style, ...props }: ToasterProps) {
  const theme = useThemeClass();

  return (
    <Sonner
      theme={theme}
      position="bottom-center"
      duration={5000}
      visibleToasts={1}
      closeButton
      icons={{ close: <Icon name="x" size={16} /> }}
      style={
        {
          "--width": "min(480px, calc(100vw - 32px))",
          ...style,
        } as CSSProperties
      }
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: "Dismiss",
        classNames: {
          // Sonner positions the toast absolutely; w-fit with mx-auto centres it at its own width.
          toast: cn(
            "inset-x-0 mx-auto flex w-fit max-w-full min-h-10 items-center gap-3 py-1 pr-2 pl-4",
            "rounded-allod-md bg-foreground text-allod-small text-background shadow-allod-md",
          ),
          content: "min-w-0",
          actionButton: cn(
            "cursor-pointer rounded-allod-sm px-2 py-1 font-semibold text-background underline underline-offset-2 hover:no-underline",
            focusRing,
          ),
          // Sonner renders the close button first; the design puts it last. Its dark-theme
          // CSS styles the button even when unstyled, hence the ! on fill, border and colour.
          closeButton: cn(
            "order-last inline-grid cursor-pointer rounded-allod-sm border-0! bg-transparent! p-1 text-background! opacity-70 hover:opacity-100",
            focusRing,
          ),
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
