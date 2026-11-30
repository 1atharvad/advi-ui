import { useState, type ReactNode } from "react";
import { Modal } from "./modal";
import { Button } from "./button";
import { cn } from "@/lib/utils";

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  message?: ReactNode;
  itemLabel?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "destructive" | "default";
  icon?: ReactNode;
  onCancel?: () => void;
  onConfirm: () => void | Promise<void>;
  className?: string;
}

export const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  message,
  itemLabel,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "destructive",
  icon,
  onCancel,
  onConfirm,
  className,
}: ConfirmDialogProps) => {
  const [pending, setPending] = useState(false);

  const handleCancel = () => {
    onOpenChange(false);
    onCancel?.();
  };

  const handleConfirm = async () => {
    setPending(true);
    try {
      await onConfirm();
      onOpenChange(false);
    } finally {
      setPending(false);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      className={cn("vi-modal-content", "vi-confirm-dialog", className)}
      footer={
        <>
          <Button size="sm" variant="ghost" onClick={handleCancel} disabled={pending}>
            {cancelText}
          </Button>
          <Button size="sm" variant={variant} onClick={() => void handleConfirm()} disabled={pending}>
            {icon}
            {pending ? "Working…" : confirmText}
          </Button>
        </>
      }
    >
      {message && <p className="vi-confirm-dialog-message">{message}</p>}
      {itemLabel && <p className="vi-confirm-dialog-item">{itemLabel}</p>}
    </Modal>
  );
};

ConfirmDialog.displayName = "ConfirmDialog";
