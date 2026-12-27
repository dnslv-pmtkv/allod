import { useId, type InputHTMLAttributes } from "react";

import { Icon, type IconName } from "@/components/Icon";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Shown below the input. Replaced by `error` when there is one. */
  hint?: string;
  error?: string;
  /** Leading icon, such as search or hash. */
  icon?: IconName;
}

// Design: design/system/components/TextField.md. `className` goes on the outer field.
export function TextField({
  label,
  hint,
  error,
  icon,
  id,
  className,
  ...props
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  const message = error || hint;

  return (
    <Field data-invalid={error ? true : undefined} className={className}>
      {label && <FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
      <div className="relative">
        {icon && (
          <Icon
            name={icon}
            size={16}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-allod-ink-subtle"
          />
        )}
        <Input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn(icon && "pl-9")}
          {...props}
        />
      </div>
      {error ? (
        <FieldError id={messageId}>{error}</FieldError>
      ) : (
        hint && <FieldDescription id={messageId}>{hint}</FieldDescription>
      )}
    </Field>
  );
}
