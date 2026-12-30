"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Modal from "@/components/ui/common/Modal";

type ActionResult = {
  isSuccess: boolean;
  error?: { message: string } | null;
};

type ConfirmButtonProps = {
  onConfirm: () => Promise<ActionResult>;
  title: string;
  description?: ReactNode;
  triggerLabel: ReactNode;
  confirmLabel: string;
  loadingLabel?: string;
  successMessage: string;
  triggerClassName?: string;
  confirmClassName?: string;
};

function ConfirmButton({
  onConfirm,
  title,
  description,
  triggerLabel,
  confirmLabel,
  loadingLabel = "Please wait...",
  successMessage,
  triggerClassName = "btn btn-error btn-outline btn-xs",
  confirmClassName = "btn btn-error",
}: ConfirmButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleConfirm() {
    setIsLoading(true);
    try {
      const res = await onConfirm();
      if (res.isSuccess) toast.success(successMessage);
      else toast.error(res.error?.message ?? "Something went wrong.");
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setIsLoading(false);
      setIsOpen(false);
      router.refresh();
    }
  }

  return (
    <>
      <button
        type="button"
        className={triggerClassName}
        onClick={() => setIsOpen(true)}
      >
        {triggerLabel}
      </button>

      {isOpen && (
        <Modal onClose={() => !isLoading && setIsOpen(false)}>
          <h3 className="heading-3">{title}</h3>
          {description && <p className="text-muted">{description}</p>}
          <div className="modal-action">
            <button
              type="button"
              className={confirmClassName}
              onClick={handleConfirm}
              disabled={isLoading}
            >
              {isLoading ? loadingLabel : confirmLabel}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

export default ConfirmButton;
