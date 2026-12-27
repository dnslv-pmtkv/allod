import type { ReactNode } from "react";
import { toast, type ExternalToast } from "sonner";

/**
 * Shows a toast, replacing any that is open: the design stacks at most one
 * (design/system/components/Toast.md). Write it in the past tense, with a single verb as
 * the action: showToast("1 task completed", { action: { label: "Undo", onClick: undo } }).
 * Needs the <Toaster /> from components/ui/sonner.tsx mounted.
 */
export function showToast(message: ReactNode, options?: ExternalToast) {
  toast.dismiss();
  return toast(message, options);
}
