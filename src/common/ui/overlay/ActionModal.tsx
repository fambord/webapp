import { Button } from "@/common/ui/actions/button";
import { buttonVariants } from "@/common/ui/actions/button-variants";
import { Spinner } from "@/common/ui/feedback/spinner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/common/ui/overlay/alert-dialog";
import { ScrollArea } from "@/common/ui/surfaces/scroll-area";
import { type VariantProps } from "class-variance-authority";
import React, { useState } from "react";

interface ActionModalProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  trigger?: React.ReactNode;
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onCancel?: () => void;
  onConfirm: () => unknown;
  confirmLabel?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  confirmVariant?: VariantProps<typeof buttonVariants>["variant"];
  confirmDisabled?: boolean;
  isPending?: boolean;
  className?: string;
  secondaryAction?: React.ReactNode;
}
export const ActionModal = ({
  className,
  secondaryAction,
  trigger,
  title,
  description,
  children,
  open,
  onOpenChange,
  onCancel,
  onConfirm,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmVariant = "primary",
  confirmDisabled = false,
  isPending = false,
}: ActionModalProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const isOpen = open ?? uncontrolledOpen;
  const isBusy = isPending || isConfirming;

  const setOpen = (nextOpen: boolean) => {
    if (open === undefined) setUncontrolledOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) return setOpen(true);
    if (isBusy) return;
    onCancel?.();
    setOpen(false);
  };

  const handleConfirm = async () => {
    setIsConfirming(true);
    try {
      if ((await onConfirm()) !== false) setOpen(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
      <AlertDialogContent className={className} aria-busy={isBusy}>
        <ScrollArea className="max-h-[80vh]">
          <div className="pr-4">
            <AlertDialogHeader>
              <AlertDialogTitle>{title}</AlertDialogTitle>
              <AlertDialogDescription>{description}</AlertDialogDescription>
            </AlertDialogHeader>
            <div className="pt-4">{children}</div>
          </div>
        </ScrollArea>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isBusy}>{cancelLabel}</AlertDialogCancel>
          {secondaryAction}
          <Button
            type="button"
            variant={confirmVariant}
            disabled={isBusy || confirmDisabled}
            onClick={handleConfirm}
          >
            {isBusy && <Spinner size="sm" className="text-current" />}
            {confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
