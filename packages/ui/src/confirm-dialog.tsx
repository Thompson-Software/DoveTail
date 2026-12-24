import type {ReactNode} from 'react';
import {Dialog} from './dialog';
import {Button} from './button';

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  confirmLabel?: ReactNode;
  cancelLabel?: ReactNode;
  /** danger styling on the confirm button — for destructive actions. */
  destructive?: boolean;
  /** Shows the confirm button in a loading state. */
  loading?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

/** Opinionated Dialog for confirm/cancel decisions — destructive actions
 *  get the danger button. */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size="sm"
      footer={
        <>
          <Button
            variant="ghost"
            onClick={() => {
              onCancel?.();
              onOpenChange?.(false);
            }}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? 'danger' : 'primary'}
            loading={loading}
            onClick={() => onConfirm?.()}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}
