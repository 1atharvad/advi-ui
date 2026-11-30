import { forwardRef, useState, useId, type ChangeEvent, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PasswordInputProps extends Omit<ComponentProps<"input">, "type"> {
  label?: string;
  description?: string;
  validate?: (value: string) => string | null;
  onValueChange?: (value: string) => void;
  /** Shows the value in plain text on initial render instead of masked. Default: false. */
  defaultVisible?: boolean;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      className,
      label,
      description,
      validate,
      onValueChange,
      defaultVisible = false,
      id: externalId,
      autoComplete = "new-password",
      autoCorrect = "off",
      autoCapitalize = "off",
      spellCheck = false,
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = useState(defaultVisible);
    const [error, setError] = useState<string | null>(null);
    const generatedId = useId();
    const id = externalId ?? generatedId;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      onValueChange?.(e.target.value);
      if (validate) setError(validate(e.target.value));
      props.onChange?.(e);
    };

    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label htmlFor={id} className="text-sm font-medium">
            {label}
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            id={id}
            type={visible ? "text" : "password"}
            autoComplete={autoComplete}
            autoCorrect={autoCorrect}
            autoCapitalize={autoCapitalize}
            spellCheck={spellCheck}
            className={cn(
              "vi-password-input",
              "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-2 pr-11 text-base shadow-sm transition-colors",
              "placeholder:text-muted-foreground",
              "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              "disabled:cursor-not-allowed disabled:opacity-50",
              "md:text-sm",
              error && "border-destructive focus-visible:ring-destructive",
              className
            )}
            onChange={handleChange}
            {...props}
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide value" : "Show value"}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground/50 hover:text-muted-foreground transition-colors"
          >
            {visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </button>
        </div>

        {description && !error && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}

        {error && (
          <p className="text-xs text-destructive-text font-medium">{error}</p>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";
