import { useState, type HTMLAttributes, type ReactNode } from "react";
import { Info, CheckCircle2, AlertTriangle, XCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type AlertVariant = "default" | "success" | "error" | "warning" | "info";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant;
  title?: ReactNode;
  icon?: ReactNode | null;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const defaultIcon: Record<AlertVariant, ReactNode> = {
  default: <Info />,
  success: <CheckCircle2 />,
  error: <XCircle />,
  warning: <AlertTriangle />,
  info: <Info />,
};

export const Alert = ({
  variant = "default",
  title,
  icon,
  dismissible = false,
  onDismiss,
  className,
  children,
  ...props
}: AlertProps) => {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const resolvedIcon = icon === null ? null : (icon ?? defaultIcon[variant]);

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div
      role="alert"
      className={cn("vi-alert", `vi-alert-variant-${variant}`, className)}
      {...props}
    >
      {resolvedIcon && <span className="vi-alert-icon">{resolvedIcon}</span>}
      <div className="vi-alert-content">
        {title && <div className="vi-alert-title">{title}</div>}
        {children && <div className="vi-alert-description">{children}</div>}
      </div>
      {dismissible && (
        <button
          type="button"
          className="vi-alert-dismiss"
          onClick={handleDismiss}
          aria-label="Dismiss"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

Alert.displayName = "Alert";
