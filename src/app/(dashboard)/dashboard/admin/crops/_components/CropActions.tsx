"use client";

import { PiPencilSimpleBold, PiTrashBold } from "react-icons/pi";
import ConfirmButton from "@/components/ui/common/ConfirmButton";
import { deleteCropAction, updateCropAction } from "@/lib/adminActions";
import type { TCrop } from "@/types";
import CropFormButton from "./CropFormButton";

function CropActions({ crop }: { crop: TCrop }) {
  const toggleLabel = crop.isActive ? "Deactivate" : "Activate";

  return (
    <div className="flex items-center gap-2">
      <ConfirmButton
        onConfirm={() =>
          updateCropAction(crop._id, { isActive: !crop.isActive })
        }
        title={`${toggleLabel} this crop?`}
        description={
          crop.isActive
            ? `Operators can't create new batches of ${crop.name}.`
            : `Operators can create batches of ${crop.name} again.`
        }
        triggerLabel={toggleLabel}
        confirmLabel={toggleLabel}
        successMessage={crop.isActive ? "Crop deactivated!" : "Crop activated!"}
        triggerClassName="btn btn-outline btn-xs w-24"
        confirmClassName="btn btn-primary"
      />

      <CropFormButton
        crop={crop}
        title="Edit crop"
        triggerLabel={<PiPencilSimpleBold className="text-lg" />}
        triggerClassName="btn btn-ghost btn-square btn-sm"
      />

      <ConfirmButton
        onConfirm={() => deleteCropAction(crop._id)}
        title="Delete this crop?"
        description={`${crop.name} will be removed for good.`}
        triggerLabel={
          <>
            <PiTrashBold className="text-lg" />
            <span className="sr-only">Delete crop</span>
          </>
        }
        confirmLabel="Delete crop"
        loadingLabel="Deleting..."
        successMessage="Crop deleted!"
        triggerClassName="btn btn-ghost btn-square btn-sm text-error"
      />
    </div>
  );
}

export default CropActions;
