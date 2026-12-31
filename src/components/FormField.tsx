import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/context/preferences";

export function FieldError({ id, message }: { id: string; message: string | null }) {
  if (message === null) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-base font-semibold text-destructive">
      <CircleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required: boolean;
  children: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <Label htmlFor={htmlFor} className="text-base leading-snug font-semibold">
      {children}{" "}
      <span className="font-normal text-muted-foreground">
        {required ? t("form.required") : t("form.optional")}
      </span>
    </Label>
  );
}

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error: string | null;
  required: boolean;
  help?: string;
  type?: "text" | "tel" | "email";
  inputMode?: "text" | "numeric" | "decimal" | "tel" | "email";
  autoComplete?: string;
}

/** A labelled text input with inline help and error text wired up through aria-describedby. */
export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  required,
  help,
  type = "text",
  inputMode,
  autoComplete = "off",
}: TextFieldProps) {
  const describedBy = [help ? `${id}-help` : null, error !== null ? `${id}-error` : null]
    .filter((part): part is string => part !== null)
    .join(" ");
  return (
    <div className="grid gap-1.5">
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-required={required}
        aria-invalid={error !== null}
        autoComplete={autoComplete}
        {...(inputMode ? { inputMode } : {})}
        {...(describedBy ? { "aria-describedby": describedBy } : {})}
      />
      {help ? (
        <p id={`${id}-help`} className="text-base text-muted-foreground">
          {help}
        </p>
      ) : null}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
