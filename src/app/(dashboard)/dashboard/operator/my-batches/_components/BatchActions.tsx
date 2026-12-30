"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PiPencilSimpleBold,
  PiProhibitBold,
  PiTrashBold,
  PiUsersBold,
} from "react-icons/pi";
import BatchForm from "@/components/layout/batch/BatchForm";
import ConfirmButton from "@/components/ui/common/ConfirmButton";
import Modal from "@/components/ui/common/Modal";
import {
  deleteBatchAction,
  updateBatchStatusAction,
  type TOperatorBatch,
} from "@/lib/batchActions";

function BatchActions({ batch }: { batch: TOperatorBatch }) {
  const [isEditing, setIsEditing] = useState(false);
  const isOpen = batch.status === "open";
  const nextStatus = isOpen
    ? "dispatched"
    : batch.status === "dispatched"
      ? "delivered"
      : null;
  const nextLabel = isOpen ? "Mark Dispatched" : "Mark Delivered";

  return (
    <div className="flex items-center gap-1">
      <div className="w-32">
        {nextStatus ? (
          <ConfirmButton
            onConfirm={() => updateBatchStatusAction(batch._id, nextStatus)}
            title={`${nextLabel}?`}
            description={`All orders of this batch will be marked ${nextStatus}. This cannot be undone.`}
            triggerLabel={nextLabel}
            confirmLabel={nextLabel}
            successMessage={`Batch marked ${nextStatus}!`}
            triggerClassName="btn btn-outline btn-xs"
            confirmClassName="btn btn-primary"
          />
        ) : (
          <span className="text-sm text-muted">Final</span>
        )}
      </div>

      <Link
        href={`/dashboard/operator/my-batches/${batch._id}`}
        title="View orders"
        aria-label="View orders"
        className="btn btn-ghost btn-square btn-sm"
      >
        <PiUsersBold className="text-lg" />
      </Link>

      <button
        type="button"
        title="Edit batch"
        aria-label="Edit batch"
        className="btn btn-ghost btn-square btn-sm"
        onClick={() => setIsEditing(true)}
        disabled={!isOpen}
      >
        <PiPencilSimpleBold className="text-lg" />
      </button>
      {isEditing && (
        <Modal onClose={() => setIsEditing(false)}>
          <h2 className="heading-3 mb-6">Edit batch</h2>
          <BatchForm batch={batch} onSaved={() => setIsEditing(false)} />
        </Modal>
      )}

      {isOpen && (
        <ConfirmButton
          onConfirm={() => updateBatchStatusAction(batch._id, "cancelled")}
          title="Cancel this batch?"
          description="Use this when the harvest fails. All paid orders will become Refund Pending. This cannot be undone."
          triggerLabel={
            <>
              <PiProhibitBold className="text-lg" />
              <span className="sr-only">Cancel batch</span>
            </>
          }
          confirmLabel="Cancel batch"
          loadingLabel="Cancelling..."
          successMessage="Batch cancelled!"
          triggerClassName="btn btn-ghost btn-square btn-sm text-warning"
        />
      )}

      <ConfirmButton
        onConfirm={() => deleteBatchAction(batch._id)}
        title="Delete this batch?"
        description="The batch will be removed for good. A batch with paid orders cannot be deleted."
        triggerLabel={
          <>
            <PiTrashBold className="text-lg" />
            <span className="sr-only">Delete batch</span>
          </>
        }
        confirmLabel="Delete batch"
        loadingLabel="Deleting..."
        successMessage="Batch deleted!"
        triggerClassName="btn btn-ghost btn-square btn-sm text-error"
      />
    </div>
  );
}

export default BatchActions;
